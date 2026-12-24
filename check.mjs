#!/usr/bin/env node
// check.mjs - harness kiểm tra flashcards.html bằng Chrome headless (CDP, không cần dependency).
// Dùng: node check.mjs [--root <dir>] [--shots <dir>] [--quiet]
// Exit 0 = tất cả pass; 1 = có check fail hoặc lỗi khởi động.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp, rm, stat, mkdir } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, extname, resolve, dirname } from 'node:path';
import { tmpdir, homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
function arg(name, def) {
  const i = argv.indexOf('--' + name);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : def;
}
const ROOT = resolve(arg('root', HERE));
const SHOTS = resolve(arg('shots', join(ROOT, '.scratch', 'check')));
const QUIET = argv.includes('--quiet');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => { if (!QUIET) console.log(...a); };

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

// ---------- static server ----------
const server = createServer(async (req, res) => {
  try {
    const u = new URL(req.url, 'http://localhost');
    let p = decodeURIComponent(u.pathname);
    if (p === '/') p = '/flashcards.html';
    const file = resolve(join(ROOT, p));
    if (!file.startsWith(ROOT)) throw new Error('outside root');
    const st = await stat(file);
    if (!st.isFile()) throw new Error('not a file');
    res.writeHead(200, { 'content-type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const ORIGIN = 'http://127.0.0.1:' + PORT;
log('server ' + ORIGIN + ' -> ' + ROOT);

// ---------- chrome ----------
function findChrome() {
  const home = homedir();
  const cands = [
    process.env.CHROME_PATH,
    // Windows
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe') : null,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    // macOS
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    // Linux
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ].filter(Boolean);
  for (const c of cands) if (existsSync(c)) return c;
  const pwRoots = [
    process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, 'ms-playwright') : null,
    join(home, '.cache', 'ms-playwright'),
    join(home, 'Library', 'Caches', 'ms-playwright'),
  ].filter(Boolean);
  for (const root of pwRoots) {
    if (!existsSync(root)) continue;
    for (const d of readdirSync(root)) {
      if (!d.startsWith('chromium-')) continue;
      for (const rel of ['chrome-win/chrome.exe', 'chrome-win64/chrome.exe', 'chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-mac-arm64/Chromium.app/Contents/MacOS/Chromium']) {
        const p = join(root, d, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  throw new Error('Không tìm thấy Chrome/Edge. Đặt CHROME_PATH hoặc cài Chrome.');
}

const chromePath = findChrome();
const profile = await mkdtemp(join(tmpdir(), 'fc-check-'));
const child = spawn(chromePath, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', '--disable-background-networking',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { stdio: 'ignore', windowsHide: true });

let devtools = null;
for (let i = 0; i < 150; i++) {
  try {
    const txt = await readFile(join(profile, 'DevToolsActivePort'), 'utf8');
    if (txt.includes('\n')) { devtools = txt.trim().split(/\r?\n/); break; }
  } catch {}
  await sleep(100);
}
if (!devtools) {
  child.kill();
  server.close();
  throw new Error('Chrome không mở DevToolsActivePort (khởi động thất bại)');
}
const DEBUG_PORT = devtools[0];

// ---------- tiny CDP client ----------
class Cdp {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.next = 0;
    this.pending = new Map();
    this.listeners = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', () => resolve());
      this.ws.addEventListener('error', () => reject(new Error('WebSocket lỗi')));
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message)); else p.resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners.get(msg.method) || []) fn(msg.params);
      }
    });
  }
  async send(method, params) {
    await this.ready;
    const id = ++this.next;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  async waitEvent(method, timeout) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('timeout chờ ' + method)), timeout || 15000);
      this.on(method, (params) => { clearTimeout(t); resolve(params); });
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

const target = await (await fetch('http://127.0.0.1:' + DEBUG_PORT + '/json/new?' + encodeURIComponent('about:blank'), { method: 'PUT' })).json();
const cdp = new Cdp(target.webSocketDebuggerUrl);
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');

async function evalExpr(expression) {
  const res = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.text || 'exception in page');
  return res.result.value;
}

const loaded = cdp.waitEvent('Page.loadEventFired', 25000);
await cdp.send('Page.navigate', { url: ORIGIN + '/flashcards.html' });
await loaded;
await sleep(1200);

// ---------- suite chạy trong trang ----------
async function pageSuite() {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const results = [];
  const ok = (name, pass, detail) => results.push({ name, pass: !!pass, detail: detail === undefined ? '' : String(detail) });
  const pe = (el, type, x, y) => el.dispatchEvent(new PointerEvent(type, {
    bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'touch', isPrimary: true,
  }));

  try {
    for (let i = 0; i < 60 && !(typeof state !== 'undefined' && state.deck.length); i++) await wait(100);
    ok('subject loaded', typeof state !== 'undefined' && !!state.id && state.deck.length > 0, typeof state === 'undefined' ? 'không có state' : state.id);
    if (typeof state === 'undefined' || !state.deck.length) return { results };

    const fit = { sh: document.documentElement.scrollHeight, ih: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth };
    ok('no page vertical scroll', fit.sh <= fit.ih + 1 && fit.sw <= fit.iw, fit.sh + 'x' + fit.sw + ' in ' + fit.ih + 'x' + fit.iw);
    const fcBg = getComputedStyle(document.body).backgroundImage;
    ok('flashcards solid paper background', fcBg === 'none', fcBg);

    const meta = (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []).filter((s) => s.id === state.id)[0];
    ok('subject name shown', !!meta && document.getElementById('subjectName').textContent === meta.name);
    const subjectNames = (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []).map(function(s){ return s.name; });
    ok('subject registry has single option Luật Chứng khoán & TTCK',
      Array.isArray(SUBJECTS) && SUBJECTS.length === 1 && subjectNames[0] === 'Luật Chứng khoán & TTCK' &&
      !!SUBJECTS[0].short && SUBJECTS[0].short.id === 'luat-ck-rut-gon' && SUBJECTS[0].short.src === 'LUT/cards-rut-gon.js',
      'subjects=' + JSON.stringify(subjectNames));
    const modeBtnInit = document.getElementById('modeToggle');
    const modeWrapInit = document.getElementById('modeWrap');
    const modeLabelInit = document.getElementById('modeLabel');
    ok('mode toggle always visible and defaults to Dài',
      !!modeBtnInit && !!modeWrapInit && modeWrapInit.hidden === false &&
      modeBtnInit.getAttribute('aria-pressed') === 'false' &&
      !!modeLabelInit && modeLabelInit.textContent.trim() === 'Dài' &&
      state.id === 'luat-ck' && state.short === false &&
      document.getElementById('flipWrap').hidden === false,
      'visible=' + (modeWrapInit ? !modeWrapInit.hidden : 'missing') + ' pressed=' + (modeBtnInit ? modeBtnInit.getAttribute('aria-pressed') : 'missing') + ' label=' + (modeLabelInit ? modeLabelInit.textContent.trim() : 'missing') + ' id=' + state.id + ' short=' + state.short);

    const card = document.getElementById('card');
    document.getElementById('flip').click();
    await wait(80);
    ok('flip shows back', card.classList.contains('flipped'));
    document.getElementById('flip').click();
    await wait(80);
    ok('flip returns front', !card.classList.contains('flipped'));

    // lật thật: animation 3D + bóng gấp bám nếp giữa (chế độ 1 page của StPageFlip)
    const shadeFront = card.querySelector('.sh-front');
    const shadeBack = card.querySelector('.sh-back');
    const foldEl = shadeFront && shadeFront.querySelector('.fold');
    ok('flip has fold shade layers', !!shadeFront && !!shadeBack && !!foldEl && !!shadeBack.querySelector('.fold'),
      'front=' + !!shadeFront + ' back=' + !!shadeBack);
    resetFlipInstant();
    document.getElementById('flip').click();
    await wait(200);
    const midFlip = (function(){
      var tr = getComputedStyle(card).transform;
      var angle = 0;
      try { var m = new DOMMatrixReadOnly(tr); angle = Math.abs(Math.atan2(m.m13, m.m11) * 180 / Math.PI); } catch(e){ angle = -1; }
      var oF = shadeFront ? parseFloat(getComputedStyle(shadeFront).opacity) || 0 : 0;
      var oB = shadeBack ? parseFloat(getComputedStyle(shadeBack).opacity) || 0 : 0;
      var fw = foldEl ? foldEl.getBoundingClientRect().width : 0;
      var cw = card.getBoundingClientRect().width || 1;
      return { angle: Math.round(angle), oF: +oF.toFixed(2), oB: +oB.toFixed(2), foldRatio: +(fw / (cw * 0.5)).toFixed(2),
        anims: document.getAnimations ? document.getAnimations().length : 0 };
    })();
    ok('flip animates 3D with fold shade following the turn',
      midFlip.anims > 0 && midFlip.angle > 5 && midFlip.angle < 179 && Math.max(midFlip.oF, midFlip.oB) > 0.05 && midFlip.foldRatio > 0.05,
      JSON.stringify(midFlip));
    await wait(650);
    const endFlip = (function(){
      var oF = shadeFront ? parseFloat(getComputedStyle(shadeFront).opacity) || 0 : 0;
      var oB = shadeBack ? parseFloat(getComputedStyle(shadeBack).opacity) || 0 : 0;
      return { flipped: card.classList.contains('flipped'), oF: oF, oB: oB };
    })();
    ok('flip shade fades out at rest', endFlip.flipped && endFlip.oF < 0.01 && endFlip.oB < 0.01, JSON.stringify(endFlip));
    document.getElementById('flip').click();
    await wait(650);
    const backAngle = (function(){
      var tr = getComputedStyle(card).transform;
      try { var m = new DOMMatrixReadOnly(tr); return Math.abs(Math.atan2(m.m13, m.m11) * 180 / Math.PI); } catch(e){ return 0; }
    })();
    ok('flip back settles to front', !card.classList.contains('flipped') && backAngle < 1, 'angle=' + Math.round(backAngle));

    const key = 'fc:' + state.id + ':progress:v1';
    const c0 = state.deck[state.idx];
    document.getElementById('mark').click();
    await wait(80);
    ok('mark stores progress', (localStorage.getItem(key) || '').includes(c0.id));
    document.getElementById('mark').click();
    await wait(80);
    ok('unmark clears progress', !(localStorage.getItem(key) || '').includes(c0.id));

    const swipe = document.getElementById('swipe');
    const r = swipe.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    setDragVisual(260);
    ok('drag no horizontal overflow', document.documentElement.scrollWidth <= window.innerWidth,
      document.documentElement.scrollWidth + ' vs ' + window.innerWidth);
    ok('drag applies transform', /translateX/.test(swipe.style.transform), swipe.style.transform);
    settle();
    resetUnder();
    const dragCleanOk = els.swipe.style.transform === '' && els.swipe.style.transformOrigin === '' &&
      els.edgeShadow.style.opacity === '0' && !els.edgeShadow.classList.contains('left') && !els.edgeShadow.classList.contains('right') &&
      (els.under.textContent || '').trim() === '' && els.under.style.transform === '';
    ok('drag cleanup clears transform origin and hinge shadow', dragCleanOk,
      'transformOrigin=' + els.swipe.style.transformOrigin + ' shadowOpacity=' + els.edgeShadow.style.opacity +
      ' shadowClass=' + els.edgeShadow.className + ' under=' + (els.under.textContent || '').trim().slice(0, 20));

    state.deck.push({ id: '__check__', front: '<p class="q">check</p>', back: '<p>check</p>' });
    state.idx = 0;
    state.flipped = false;
    render(true);
    pe(swipe, 'pointerdown', cx, cy);
    for (let i = 1; i <= 6; i++) { pe(swipe, 'pointermove', cx + i * 30, cy); await wait(16); }
    pe(swipe, 'pointerup', cx + 180, cy);
    let moved = false;
    for (let i = 0; i < 40; i++) { if (state.idx === 1) { moved = true; break; } await wait(100); }
    ok('swipe right advances', moved, 'idx=' + state.idx);
    state.deck.pop();
    state.idx = 0;
    state.flipped = false;
    render(true);

    // regression: lật thẻ rồi vẫn phải vuốt được
    state.deck.push({ id: '__check2__', front: '<p class="q">f</p>', back: '<p>b</p>' });
    state.idx = 0;
    render(true);
    for (let i = 0; i < 30 && state.busy; i++) await wait(100);
    document.getElementById('flip').click();
    await wait(700);
    ok('flip before swipe shows back', card.classList.contains('flipped'));
    pe(swipe, 'pointerdown', cx, cy);
    for (let i = 1; i <= 6; i++) { pe(swipe, 'pointermove', cx + i * 30, cy); await wait(16); }
    pe(swipe, 'pointerup', cx + 180, cy);
    let movedAfterFlip = false;
    for (let i = 0; i < 40; i++) { if (state.idx === 1) { movedAfterFlip = true; break; } await wait(100); }
    ok('swipe works after flip', movedAfterFlip, 'idx=' + state.idx);
    state.deck.pop();
    state.idx = 0;
    state.flipped = false;
    render(true);

    const wrap = document.getElementById('subjectWrap');
    const btn = document.getElementById('subjectBtn');
    btn.click();
    await wait(250);
    ok('dropdown opens', wrap.classList.contains('open') && btn.getAttribute('aria-expanded') === 'true');
    ok('subject dropdown renders only one option',
      document.querySelectorAll('.subject-option').length === 1 &&
      document.querySelector('.subject-option').textContent === 'Luật Chứng khoán & TTCK',
      'opts=' + Array.prototype.slice.call(document.querySelectorAll('.subject-option')).map(function(o){ return o.textContent; }).join('|'));
    const focused = document.activeElement;
    ok('dropdown focuses option', !!focused && focused.classList.contains('subject-option'));
    if (focused && focused.classList.contains('subject-option')) focused.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await wait(250);
    ok('Esc closes and restores focus', !wrap.classList.contains('open') && document.activeElement === btn);

    btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await wait(250);
    ok('ArrowDown opens dropdown', wrap.classList.contains('open'));
    document.body.click();
    await wait(250);
    ok('outside click closes dropdown', !wrap.classList.contains('open'));

    // card picker (dropdown chọn thẻ ở phần đếm thẻ)
    const posWrap = document.getElementById('posWrap');
    const posBtn = document.getElementById('posBtn');
    const posEl = document.getElementById('pos');
    ok('card picker button exists',
      !!posWrap && !!posBtn && posBtn.tagName === 'BUTTON' && posBtn.parentElement === posWrap &&
      posBtn.getAttribute('aria-haspopup') === 'listbox' && posBtn.getAttribute('aria-controls') === 'posList' &&
      posBtn.getAttribute('aria-expanded') === 'false' && !!posEl && posBtn.contains(posEl) &&
      posEl.textContent === 'Thẻ 1/205',
      posBtn ? ('tag=' + posBtn.tagName + ' expanded=' + posBtn.getAttribute('aria-expanded') + ' pos=' + (posEl ? posEl.textContent : 'null')) : 'no #posBtn');
    if (posBtn) {
      posBtn.click();
      await wait(250);
      const posOpts = document.querySelectorAll('.pos-option');
      const posFirst = document.querySelector('.pos-option[data-idx="0"]');
      const groups = Array.prototype.slice.call(document.querySelectorAll('.pos-group')).map(function(g){ return g.textContent.trim(); });
      const expectGroups = ['CD1', 'CD2', 'CD3', 'CD4', 'CD5', 'CD6', 'CD7', 'CD8', 'CD9', 'CD10'];
      ok('card picker opens with all cards grouped by chapter',
        !!posWrap && posWrap.classList.contains('open') && posBtn.getAttribute('aria-expanded') === 'true' &&
        posOpts.length === 205 && !!posFirst && posFirst.getAttribute('aria-selected') === 'true' &&
        posFirst.textContent.includes('#1') && groups.length === 10 && groups.join(',') === expectGroups.join(','),
        'opts=' + posOpts.length + ' groups=' + groups.join(',') + ' firstSel=' + (posFirst ? posFirst.getAttribute('aria-selected') : 'null'));
      const focusOpt = document.activeElement;
      if (focusOpt && focusOpt.classList.contains('pos-option')) focusOpt.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await wait(120);
      ok('card picker Esc closes and restores focus',
        !!posWrap && !posWrap.classList.contains('open') && posBtn.getAttribute('aria-expanded') === 'false' && document.activeElement === posBtn,
        'open=' + (posWrap ? posWrap.classList.contains('open') : 'null') + ' active=' + (document.activeElement ? (document.activeElement.id || document.activeElement.className) : 'null'));

      posBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
      await wait(120);
      const activeAfterDown = document.activeElement;
      const openedByDown = !!posWrap && posWrap.classList.contains('open');
      const startOk = !!activeAfterDown && activeAfterDown.classList.contains('pos-option') && activeAfterDown.dataset.idx === String(state.idx);
      const fireKey = function(key){ const el = document.activeElement; if (el) el.dispatchEvent(new KeyboardEvent('keydown', { key: key, bubbles: true })); };
      const activeIdx = function(){ return document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.idx : null; };
      fireKey('ArrowDown');
      const idxDown = activeIdx();
      fireKey('ArrowUp');
      const idxUp = activeIdx();
      fireKey('End');
      const idxEnd = activeIdx();
      fireKey('Home');
      const idxHome = activeIdx();
      fireKey('ArrowUp');
      const idxWrap = activeIdx();
      ok('card picker ArrowDown opens and navigates options',
        openedByDown && startOk && idxDown === String(state.idx + 1) && idxUp === String(state.idx) &&
        idxEnd === '204' && idxHome === '0' && idxWrap === '204',
        'open=' + openedByDown + ' start=' + startOk + ' seq=' + [idxDown, idxUp, idxEnd, idxHome, idxWrap].join(','));
      if (posWrap && posWrap.classList.contains('open')) posBtn.click();
      await wait(120);
      if (posWrap && !posWrap.classList.contains('open')) posBtn.click();
      await wait(120);
      document.body.click();
      await wait(120);
      ok('card picker outside click closes', !!posWrap && !posWrap.classList.contains('open') && posBtn.getAttribute('aria-expanded') === 'false',
        'open=' + (posWrap ? posWrap.classList.contains('open') : 'null'));
    } else {
      ok('card picker opens with all cards grouped by chapter', false, 'no #posBtn');
      ok('card picker Esc closes and restores focus', false, 'no #posBtn');
      ok('card picker ArrowDown opens and navigates options', false, 'no #posBtn');
      ok('card picker outside click closes', false, 'no #posBtn');
    }

    const openPicker = function(){ const b = document.getElementById('posBtn'); const w = document.getElementById('posWrap'); if (b && w && !w.classList.contains('open')) b.click(); };
    const closePicker = function(){ const b = document.getElementById('posBtn'); const w = document.getElementById('posWrap'); if (b && w && w.classList.contains('open')) b.click(); };
    const waitIdle = async function(){ for (let i = 0; i < 60 && state.busy; i++) await wait(100); await wait(100); };
    const toggleModeAndWait = async function(){
      const b = document.getElementById('modeToggle'); if (!b) return;
      b.click();
      for (let i = 0; i < 60 && state.loading; i++) await wait(50);
      await wait(150);
      await waitIdle();
    };
    const fireKeyOn = function(el, key){ if (el) el.dispatchEvent(new KeyboardEvent('keydown', { key: key, bubbles: true, cancelable: true })); };
    const pickOpt = function(idx){ const o = document.querySelector('.pos-option[data-idx="' + idx + '"]'); if (o) o.click(); return o; };

    // click option chọn thẻ + cập nhật đếm + next tiếp theo
    openPicker();
    await wait(150);
    pickOpt(168);
    await wait(150);
    const clickIdx = state.idx;
    const clickPos = document.getElementById('pos').textContent;
    const clickCur = current() ? current().id : null;
    const clickFlip = !card.classList.contains('flipped') && !state.flipped;
    const clickClosed = !document.getElementById('posWrap').classList.contains('open') && document.getElementById('posBtn').getAttribute('aria-expanded') === 'false';
    closePicker();
    document.getElementById('next').click();
    await waitIdle();
    const nextIdx = state.idx;
    const nextPos = document.getElementById('pos').textContent;
    ok('card picker click selects card and updates counter',
      clickIdx === 168 && clickPos === 'Thẻ 169/205' && clickCur === state.deck[168].id && clickFlip && clickClosed &&
      nextIdx === 169 && nextPos === 'Thẻ 170/205',
      'idx=' + clickIdx + ' pos=' + clickPos + ' cur=' + clickCur + ' flip=' + clickFlip + ' closed=' + clickClosed + ' next=' + nextIdx + '/' + nextPos);
    state.idx = 0; state.flipped = false; closePicker(); render(true); await waitIdle();

    // Enter trên option đang focus chọn thẻ
    openPicker();
    await wait(150);
    const enterOpt = document.querySelector('.pos-option[data-idx="168"]');
    if (enterOpt) enterOpt.focus();
    fireKeyOn(enterOpt, 'Enter');
    await waitIdle();
    ok('card picker Enter selects focused option',
      state.idx === 168 && state.flipped === false && !document.getElementById('posWrap').classList.contains('open') &&
      document.activeElement === document.getElementById('posBtn'),
      'idx=' + state.idx + ' flipped=' + state.flipped + ' open=' + document.getElementById('posWrap').classList.contains('open') + ' active=' + (document.activeElement ? (document.activeElement.id || document.activeElement.className) : 'null'));
    state.idx = 0; state.flipped = false; closePicker(); render(true); await waitIdle();

    // giữ tiến độ + knownCount khi nhảy thẻ
    const progKeyC = 'fc:' + state.id + ':progress:v1';
    document.getElementById('mark').click();
    await wait(100);
    const progBeforeJump = localStorage.getItem(progKeyC);
    const lastSubjBeforeJump = localStorage.getItem('fc:last-subject');
    const knownTextBeforeJump = document.getElementById('knownCount').textContent;
    const markOnBeforeJump = document.getElementById('mark').classList.contains('on');
    openPicker();
    await wait(150);
    pickOpt(168);
    await wait(150);
    const progAfterJump = localStorage.getItem(progKeyC);
    const lastSubjAfterJump = localStorage.getItem('fc:last-subject');
    const knownTextAfterJump = document.getElementById('knownCount').textContent;
    const markOnAfterJump = document.getElementById('mark').classList.contains('on');
    const jumpedIdx = state.idx;
    closePicker();
    openPicker();
    await wait(150);
    pickOpt(0);
    await wait(150);
    const backIdx = state.idx;
    const markBackOn = document.getElementById('mark').classList.contains('on');
    ok('card picker preserves progress and known count',
      markOnBeforeJump === true && jumpedIdx === 168 && progAfterJump === progBeforeJump && lastSubjAfterJump === lastSubjBeforeJump &&
      knownTextAfterJump === knownTextBeforeJump && markOnAfterJump === false && backIdx === 0 && markBackOn === true,
      'before=' + markOnBeforeJump + ' jumped=' + jumpedIdx + ' progSame=' + (progAfterJump === progBeforeJump) + ' knownSame=' + (knownTextAfterJump === knownTextBeforeJump) + ' markNew=' + markOnAfterJump + ' back=' + backIdx + ' markBack=' + markBackOn);
    closePicker();
    document.getElementById('mark').click();
    await wait(100);
    state.idx = 0; state.flipped = false; render(true); await waitIdle();

    // chặn phím tắt toàn cục khi option đang focus
    const savedProgD = localStorage.getItem(progKeyC);
    const savedLastD = localStorage.getItem('fc:last-subject');
    openPicker();
    await wait(150);
    const blockOpt = document.querySelector('.pos-option[data-idx="5"]');
    if (blockOpt) blockOpt.focus();
    const idxBeforeBlock = state.idx;
    const progBeforeBlock = localStorage.getItem(progKeyC);
    const markBeforeBlock = document.getElementById('mark').classList.contains('on');
    fireKeyOn(blockOpt, 'ArrowRight');
    fireKeyOn(blockOpt, 'ArrowLeft');
    fireKeyOn(blockOpt, 'm');
    await waitIdle();
    const shortcutsBlocked = state.idx === idxBeforeBlock && localStorage.getItem(progKeyC) === progBeforeBlock &&
      document.getElementById('mark').classList.contains('on') === markBeforeBlock && !state.flipped && !card.classList.contains('flipped');
    fireKeyOn(document.activeElement, ' ');
    await waitIdle();
    const spaceSelected = state.idx === 5 && !state.flipped && !card.classList.contains('flipped') && !document.getElementById('posWrap').classList.contains('open');
    openPicker();
    await wait(150);
    const enterOpt2 = document.querySelector('.pos-option[data-idx="170"]');
    if (enterOpt2) enterOpt2.focus();
    fireKeyOn(enterOpt2, 'Enter');
    await waitIdle();
    const enterSelected = state.idx === 170 && !state.flipped && !card.classList.contains('flipped') && !document.getElementById('posWrap').classList.contains('open');
    ok('card picker blocks global shortcuts while option focused',
      shortcutsBlocked && spaceSelected && enterSelected,
      'blocked=' + shortcutsBlocked + ' idxAfterBlock=' + state.idx + ' space=' + spaceSelected + ' enter=' + enterSelected);
    closePicker();
    if (savedProgD === null) localStorage.removeItem(progKeyC); else localStorage.setItem(progKeyC, savedProgD);
    if (savedLastD === null) localStorage.removeItem('fc:last-subject'); else localStorage.setItem('fc:last-subject', savedLastD);
    state.known = loadKnown(state.id);
    state.idx = 0; state.flipped = false; render(true); await waitIdle();

    // đổi Dài/Ngắn: picker giữ mode; đổi mode đổi deck + giữ nguyên số thẻ
    const modeStorageBefore = localStorage.getItem('fc:luat-ck:shortmode:v1');
    await toggleModeAndWait();
    const modeBtnEl = document.getElementById('modeToggle');
    const shortOnNow = modeBtnEl.getAttribute('aria-pressed') === 'true' && state.short === true && state.id === 'luat-ck-rut-gon';
    state.idx = 0; state.flipped = false; render(true); await wait(80);
    openPicker(); await wait(150); pickOpt(10); await wait(150);
    const shortFront = document.getElementById('front');
    const shortAns = shortFront.querySelector('.short-a');
    const ansTxt = document.createElement('div'); ansTxt.innerHTML = state.deck[10].back;
    const shortJumpOk = state.idx === 10 && document.getElementById('pos').textContent === 'Thẻ 11/205' && !!shortAns &&
      shortAns.textContent.includes(ansTxt.textContent.trim().slice(0, 30)) && document.getElementById('flipWrap').hidden === true && state.short === true;
    closePicker();
    await toggleModeAndWait();
    const front10 = document.getElementById('front');
    const back10 = document.getElementById('back');
    const f10 = document.createElement('div'); f10.innerHTML = state.deck[10].front;
    const b10 = document.createElement('div'); b10.innerHTML = state.deck[10].back;
    const idxPreserved = state.idx === 10 && state.id === 'luat-ck' && document.getElementById('pos').textContent === 'Thẻ 11/205';
    const normalOk = document.getElementById('flipWrap').hidden === false && state.short === false &&
      !front10.querySelector('.short-a') && front10.textContent.includes(f10.textContent.trim().slice(0, 30)) &&
      back10.textContent.includes(b10.textContent.trim().slice(0, 30));
    document.getElementById('flip').click(); await wait(150);
    const canFlipAgain = card.classList.contains('flipped') && state.flipped === true;
    document.getElementById('flip').click(); await wait(150);
    if (modeStorageBefore === null) localStorage.removeItem('fc:luat-ck:shortmode:v1'); else localStorage.setItem('fc:luat-ck:shortmode:v1', modeStorageBefore);
    state.idx = 0; state.flipped = false; render(true); await waitIdle();
    ok('card picker works in short mode',
      shortOnNow && shortJumpOk && idxPreserved && normalOk && canFlipAgain,
      'shortOn=' + shortOnNow + ' shortJump=' + shortJumpOk + ' idx=' + state.idx + ' idxPreserved=' + idxPreserved + ' normalOk=' + normalOk + ' flipAgain=' + canFlipAgain);

    // deck rỗng thì disable nút; đổi môn thì đóng picker
    const savedDeckF = state.deck;
    state.deck = [];
    state.idx = 0;
    render(true);
    await wait(120);
    const emptyDisabled = document.getElementById('posBtn').disabled === true && document.getElementById('pos').textContent === 'Thẻ 0/0';
    openPicker();
    await wait(150);
    const emptyStaysClosed = !document.getElementById('posWrap').classList.contains('open');
    state.deck = savedDeckF;
    state.idx = 0;
    state.flipped = false;
    render(true);
    await wait(120);
    openPicker();
    await wait(150);
    const openedBeforeSwitch = document.getElementById('posWrap').classList.contains('open');
    activate(state.id);
    for (let i = 0; i < 60 && state.loading; i++) await wait(50);
    await waitIdle();
    const closedAfterSwitch = !document.getElementById('posWrap').classList.contains('open') && document.getElementById('posBtn').getAttribute('aria-expanded') === 'false';
    ok('card picker disabled when deck empty and closes on subject switch',
      emptyDisabled && emptyStaysClosed && openedBeforeSwitch && closedAfterSwitch,
      'disabled=' + emptyDisabled + ' emptyClosed=' + emptyStaysClosed + ' opened=' + openedBeforeSwitch + ' closedAfterSwitch=' + closedAfterSwitch);
    closePicker();
    state.idx = 0; state.flipped = false; render(true); await waitIdle();

    // listbox đóng phải ẩn khỏi focus/AT và activate dọn list cũ
    openPicker();
    await wait(150);
    const escOpt2 = document.activeElement;
    if (escOpt2 && escOpt2.classList.contains('pos-option')) escOpt2.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await wait(150);
    const closedList = document.getElementById('posList');
    const closedCs = getComputedStyle(closedList);
    const closedTabZero = closedList.querySelectorAll('[tabindex="0"]').length;
    ok('card picker closed hides list from focus and AT',
      !document.getElementById('posWrap').classList.contains('open') &&
      closedList.getAttribute('aria-hidden') === 'true' &&
      (closedCs.visibility === 'hidden' || closedList.hidden === true) &&
      closedTabZero === 0,
      'open=' + document.getElementById('posWrap').classList.contains('open') + ' ariaHidden=' + closedList.getAttribute('aria-hidden') + ' visibility=' + closedCs.visibility + ' hidden=' + closedList.hidden + ' tab0=' + closedTabZero);

    openPicker();
    await wait(150);
    const oldOptCount = document.querySelectorAll('#posList .pos-option').length;
    activate(state.id);
    for (let i = 0; i < 60 && state.loading; i++) await wait(50);
    await waitIdle();
    const listAfterActivate = document.getElementById('posList');
    const clearedOptCount = listAfterActivate.querySelectorAll('.pos-option').length;
    const clearedGroupCount = listAfterActivate.querySelectorAll('.pos-group').length;
    ok('card picker activate clears old list',
      oldOptCount === 205 && clearedOptCount === 0 && clearedGroupCount === 0 &&
      !document.getElementById('posWrap').classList.contains('open') && listAfterActivate.getAttribute('aria-hidden') === 'true',
      'old=' + oldOptCount + ' after=' + clearedOptCount + ' groups=' + clearedGroupCount + ' open=' + document.getElementById('posWrap').classList.contains('open') + ' ariaHidden=' + listAfterActivate.getAttribute('aria-hidden'));
    closePicker();
    state.idx = 0; state.flipped = false; render(true); await waitIdle();

    // mode Dài/Ngắn: nút luôn hiện; mặc định Dài, Ngắn load deck rút gọn + đáp án trên mặt trước, không lật
    const modeBtn = document.getElementById('modeToggle');
    const modeWrap = document.getElementById('modeWrap');
    ok('short mode toggle exists', !!modeBtn && !!modeWrap);
    if (modeBtn) {
      const modeLabel = document.getElementById('modeLabel');
      const icoOn = modeBtn.querySelector('.mode-ico-on');
      const icoOff = modeBtn.querySelector('.mode-ico-off');
      const originalShort = state.short;
      const storageBefore = localStorage.getItem('fc:luat-ck:shortmode:v1');
      const progressDaiBefore = localStorage.getItem('fc:luat-ck:progress:v1');
      const progressNganBefore = localStorage.getItem('fc:luat-ck-rut-gon:progress:v1');
      if (state.short) await toggleModeAndWait();
      state.idx = 0; state.flipped = false; render(true); await wait(80);
      const modeStyleDai = getComputedStyle(modeBtn);
      const labelStyleDai = modeLabel ? getComputedStyle(modeLabel) : null;
      const modeBgDai = modeStyleDai.backgroundColor;
      const modeColorDai = modeStyleDai.color;
      const labelColorDai = labelStyleDai ? labelStyleDai.color : '';
      const labelWeightDai = labelStyleDai ? labelStyleDai.fontWeight : '';
      const modeTextDai = modeLabel ? modeLabel.textContent.trim() : '';
      const modeAriaDai = modeBtn.getAttribute('aria-label');
      const modeTitleDai = modeBtn.title;
      ok('mode toggle always shown on main subject (Dài state)',
        !modeWrap.hidden && modeBtn.getAttribute('aria-pressed') === 'false' && modeTextDai === 'Dài' &&
        state.id === 'luat-ck' && state.short === false &&
        !!icoOn && !!icoOff && getComputedStyle(icoOn).display === 'none' && getComputedStyle(icoOff).display !== 'none' &&
        document.getElementById('flipWrap').hidden === false && document.getElementById('front').querySelector('.short-a') === null,
        'hidden=' + modeWrap.hidden + ' pressed=' + modeBtn.getAttribute('aria-pressed') + ' label=' + modeTextDai + ' id=' + state.id + ' short=' + state.short);
      ok('mode toggle is a 2-state button, not a dropdown',
        modeBtn.tagName === 'BUTTON' && !modeBtn.hasAttribute('aria-haspopup') && !modeBtn.hasAttribute('aria-controls') && modeBtn.getAttribute('role') === null,
        'tag=' + modeBtn.tagName + ' haspopup=' + modeBtn.hasAttribute('aria-haspopup') + ' controls=' + modeBtn.hasAttribute('aria-controls'));
      const firstDaiId = state.deck[0] ? state.deck[0].id : null;
      localStorage.setItem('fc:luat-ck:progress:v1', JSON.stringify(firstDaiId ? { [firstDaiId]: true } : {}));
      localStorage.setItem('fc:luat-ck-rut-gon:progress:v1', '{}');
      state.known = loadKnown('luat-ck'); render(true); await wait(80);
      await toggleModeAndWait();
      const modeStyleNgan = getComputedStyle(modeBtn);
      const labelStyleNgan = modeLabel ? getComputedStyle(modeLabel) : null;
      const modeBgNgan = modeStyleNgan.backgroundColor;
      const modeColorNgan = modeStyleNgan.color;
      const labelColorNgan = labelStyleNgan ? labelStyleNgan.color : '';
      const labelWeightNgan = labelStyleNgan ? labelStyleNgan.fontWeight : '';
      const modeTextNgan = modeLabel ? modeLabel.textContent.trim() : '';
      const modeAriaNgan = modeBtn.getAttribute('aria-label');
      const modeTitleNgan = modeBtn.title;
      ok('mode toggle on state: Ngắn label, compact icon, solid accent',
        modeTextNgan === 'Ngắn' && !!icoOn && !!icoOff &&
        getComputedStyle(icoOn).display !== 'none' && getComputedStyle(icoOff).display === 'none' &&
        modeBgNgan === 'rgb(31, 93, 80)' && modeColorNgan === 'rgb(255, 253, 247)' &&
        labelColorNgan === 'rgb(23, 70, 60)' && parseInt(labelWeightNgan, 10) >= 700,
        'label=' + modeTextNgan + ' iconOn=' + (icoOn ? getComputedStyle(icoOn).display : 'missing') + ' iconOff=' + (icoOff ? getComputedStyle(icoOff).display : 'missing') + ' bg=' + modeBgNgan + ' color=' + modeColorNgan + ' labelColor=' + labelColorNgan + ' weight=' + labelWeightNgan);
      ok('mode toggle Ngắn loads rút gọn deck and keeps progress separate',
        modeBtn.getAttribute('aria-pressed') === 'true' && state.id === 'luat-ck-rut-gon' && state.short === true &&
        document.getElementById('flipWrap').hidden === true &&
        localStorage.getItem('fc:luat-ck:shortmode:v1') === '1' &&
        document.getElementById('knownCount').textContent === 'Đã thuộc 0/205' &&
        !!state.deck[0] && String(state.deck[0].id).startsWith('rg-'),
        'pressed=' + modeBtn.getAttribute('aria-pressed') + ' id=' + state.id + ' short=' + state.short + ' known=' + document.getElementById('knownCount').textContent + ' firstId=' + (state.deck[0] ? state.deck[0].id : null));
      const cShort = current();
      const aTxt = document.createElement('div'); aTxt.innerHTML = cShort.back;
      const frontEl = document.getElementById('front');
      const shortA = frontEl.querySelector('.short-a');
      ok('short mode shows answer on front', !!shortA && shortA.textContent.trim().length > 0 && frontEl.textContent.includes(aTxt.textContent.trim().slice(0, 40)));
      ok('short mode hides flip button', document.getElementById('flipWrap').hidden === true);
      document.getElementById('flip').click(); await wait(80);
      ok('short mode: flip button does not flip', !card.classList.contains('flipped') && !state.flipped);
      pe(swipe, 'pointerdown', cx, cy); pe(swipe, 'pointerup', cx, cy);
      await wait(80);
      ok('short mode: tap does not flip', !card.classList.contains('flipped'));
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
      await wait(80);
      ok('short mode: Space does not flip', !card.classList.contains('flipped'));
      const idxBefore = state.idx;
      document.getElementById('next').click();
      for (let i = 0; i < 40 && state.busy; i++) await wait(100);
      await wait(100);
      ok('short mode persists across cards', state.idx !== idxBefore && !!frontEl.querySelector('.short-a') && modeBtn.getAttribute('aria-pressed') === 'true' && state.id === 'luat-ck-rut-gon', 'idx=' + state.idx);
      const idxKeep = state.idx;
      await toggleModeAndWait();
      await wait(220);
      const modeStyleDai2 = getComputedStyle(modeBtn);
      const labelStyleDai2 = modeLabel ? getComputedStyle(modeLabel) : null;
      const modeBgDai2 = modeStyleDai2.backgroundColor;
      const modeColorDai2 = modeStyleDai2.color;
      const labelColorDai2 = labelStyleDai2 ? labelStyleDai2.color : '';
      const labelWeightDai2 = labelStyleDai2 ? labelStyleDai2.fontWeight : '';
      const modeTextDai2 = modeLabel ? modeLabel.textContent.trim() : '';
      ok('toggle to Dài loads full deck and keeps index',
        modeBtn.getAttribute('aria-pressed') === 'false' && modeTextDai2 === 'Dài' &&
        state.id === 'luat-ck' && state.short === false && state.idx === idxKeep &&
        document.getElementById('flipWrap').hidden === false && !frontEl.querySelector('.short-a') &&
        localStorage.getItem('fc:luat-ck:shortmode:v1') === '0' &&
        String(state.deck[0].id).indexOf('cd1-') === 0 &&
        document.getElementById('knownCount').textContent === 'Đã thuộc 1/205',
        'pressed=' + modeBtn.getAttribute('aria-pressed') + ' label=' + modeTextDai2 + ' id=' + state.id + ' idx=' + state.idx + ' keep=' + idxKeep + ' known=' + document.getElementById('knownCount').textContent);
      ok('mode toggle off state differs: Dài label, full icon, light button',
        modeTextDai2 === 'Dài' && modeTextDai2 !== modeTextNgan &&
        modeBgDai2 !== modeBgNgan && modeColorDai2 !== modeColorNgan &&
        !!icoOn && !!icoOff && getComputedStyle(icoOn).display === 'none' && getComputedStyle(icoOff).display !== 'none' &&
        modeBtn.getAttribute('aria-label') !== modeAriaNgan && modeTitleNgan !== modeTitleDai && modeBtn.title === modeTitleDai &&
        (labelColorDai2 !== labelColorNgan || labelWeightDai2 !== labelWeightNgan),
        'label=' + modeTextDai2 + ' bg=' + modeBgDai2 + ' vs ' + modeBgNgan + ' color=' + modeColorDai2 + ' vs ' + modeColorNgan + ' labelColor=' + labelColorDai2 + ' vs ' + labelColorNgan + ' weight=' + labelWeightDai2 + ' vs ' + labelWeightNgan + ' iconOn=' + (icoOn ? getComputedStyle(icoOn).display : 'missing') + ' iconOff=' + (icoOff ? getComputedStyle(icoOff).display : 'missing'));
      document.getElementById('flip').click(); await wait(80);
      ok('normal mode flips again', card.classList.contains('flipped'));
      document.getElementById('flip').click(); await wait(80);
      await toggleModeAndWait();
      await wait(220);
      const modeLabelAgain = document.getElementById('modeLabel');
      ok('toggle Ngắn stores pref and returns to active state',
        localStorage.getItem('fc:luat-ck:shortmode:v1') === '1' && modeBtn.getAttribute('aria-pressed') === 'true' &&
        !!modeLabelAgain && modeLabelAgain.textContent.trim() === 'Ngắn' && getComputedStyle(modeBtn).backgroundColor === modeBgNgan,
        'pressed=' + modeBtn.getAttribute('aria-pressed') + ' label=' + (modeLabelAgain ? modeLabelAgain.textContent.trim() : 'missing') + ' bg=' + getComputedStyle(modeBtn).backgroundColor + ' vs ' + modeBgNgan);
      state.deck.push({ id: '__shortlong__', front: '<p class="q">Câu hỏi kiểm tra dài</p>', back: '<ul>' + '<li>Ý kiểm tra dài được lặp lại nhiều lần để tạo tràn nội dung trong mặt trước thẻ ở chế độ ngắn</li>'.repeat(30) + '</ul><p class="src">Nguồn kiểm tra cuối thẻ</p>' });
      state.idx = state.deck.length - 1;
      render(true);
      await wait(80);
      frontEl.scrollTop = 0;
      const fq = frontEl.querySelector('.q').getBoundingClientRect();
      const ff = frontEl.getBoundingClientRect();
      ok('short mode long card: top not clipped', fq.top >= ff.top - 1 && fq.bottom <= ff.bottom + 1, Math.round(fq.top) + '..' + Math.round(fq.bottom) + ' in ' + Math.round(ff.top) + '..' + Math.round(ff.bottom));
      frontEl.scrollTop = frontEl.scrollHeight;
      await wait(80);
      const fsrc = frontEl.querySelector('.src').getBoundingClientRect();
      ok('short mode long card: bottom reachable by scroll', fsrc.bottom <= ff.bottom + 1 && fsrc.top >= ff.top - 1, Math.round(fsrc.top) + '..' + Math.round(fsrc.bottom));
      state.deck.pop();
      state.idx = 0; state.flipped = false; render(true); await wait(80);
      if (state.short !== originalShort) await toggleModeAndWait();
      if (storageBefore === null) localStorage.removeItem('fc:luat-ck:shortmode:v1'); else localStorage.setItem('fc:luat-ck:shortmode:v1', storageBefore);
      if (progressDaiBefore === null) localStorage.removeItem('fc:luat-ck:progress:v1'); else localStorage.setItem('fc:luat-ck:progress:v1', progressDaiBefore);
      if (progressNganBefore === null) localStorage.removeItem('fc:luat-ck-rut-gon:progress:v1'); else localStorage.setItem('fc:luat-ck-rut-gon:progress:v1', progressNganBefore);
      state.idx = 0; state.flipped = false; state.known = loadKnown(state.id); render(true);
      await wait(80);
      ok('restore: original mode back to Dài normal flip', document.getElementById('flipWrap').hidden === false && !card.classList.contains('flipped') && state.short === false && state.id === 'luat-ck');
    }

    // ===== Task 2: page-turn gesture, navigation and reduced motion =====
    const plainText = function(html){
      const d = document.createElement('div');
      d.innerHTML = html || '';
      return (d.textContent || '').replace(/\s+/g, ' ').trim();
    };
    const turnDeg = function(el){
      const tr = getComputedStyle(el).transform;
      if (!tr || tr === 'none') return 0;
      try {
        const m = new DOMMatrixReadOnly(tr);
        return Math.abs(Math.atan2(m.m13, m.m11) * 180 / Math.PI);
      } catch (e) { return NaN; }
    };
    const turnSignedDeg = function(el){
      const tr = getComputedStyle(el).transform;
      if (!tr || tr === 'none') return 0;
      try {
        const m = new DOMMatrixReadOnly(tr);
        return -Math.atan2(m.m13, m.m11) * 180 / Math.PI;
      } catch (e) { return NaN; }
    };
    const turnOriginX = function(el){ return parseFloat(getComputedStyle(el).transformOrigin) || 0; };
    const r2 = swipe.getBoundingClientRect();
    const cx2 = r2.left + r2.width / 2;
    const cy2 = r2.top + r2.height / 2;
    const resetNav = async function(){
      for (let i = 0; i < 60 && state.busy; i++) await wait(100);
      state.idx = 0;
      state.flipped = false;
      render(true);
      settle();
      resetUnder();
      await wait(60);
    };

    await resetNav();
    const nextCard = state.deck[1 % state.deck.length];
    const nextSnippet = plainText(nextCard.front).slice(0, 40);
    const dragAngles = [];
    let underShowsTarget = false;
    pe(swipe, 'pointerdown', cx2, cy2);
    for (const step of [35, 75, 115, 150]) {
      pe(swipe, 'pointermove', cx2 + step, cy2);
      await wait(20);
      dragAngles.push(turnDeg(swipe));
      if (step === 150) {
        const csU = getComputedStyle(els.under);
        const ur = els.under.getBoundingClientRect();
        const ut = (els.under.textContent || '').replace(/\s+/g, ' ').trim();
        underShowsTarget = !els.under.hidden && csU.display !== 'none' && csU.visibility !== 'hidden' &&
          parseFloat(csU.opacity) > 0 && ur.width > 0 && ur.height > 0 && ut.includes(nextSnippet);
      }
    }
    const dragProgressOk = dragAngles.length === 4 && dragAngles.every(function(a){ return Number.isFinite(a); }) &&
      dragAngles[0] > 1 && dragAngles[0] < dragAngles[1] && dragAngles[1] < dragAngles[2] && dragAngles[2] < dragAngles[3];
    ok('page turn follows drag progress', dragProgressOk && underShowsTarget,
      'angles=' + dragAngles.map(function(a){ return Math.round(a * 10) / 10; }).join(',') + ' under=' + underShowsTarget + ' target=' + nextSnippet.slice(0, 20));
    pe(swipe, 'pointercancel', cx2 + 150, cy2);
    await wait(80);

    await resetNav();
    const frontBeforeShort = els.front.textContent;
    pe(swipe, 'pointerdown', cx2, cy2);
    pe(swipe, 'pointermove', cx2 + 45, cy2);
    await wait(35);
    pe(swipe, 'pointerup', cx2 + 45, cy2);
    await wait(380);
    const swipeAfterShort = getComputedStyle(swipe).transform;
    const shortOk = state.idx === 0 && state.flipped === false && !card.classList.contains('flipped') &&
      swipe.style.transform === '' && (swipeAfterShort === 'none' || swipeAfterShort === 'matrix(1, 0, 0, 1, 0, 0)') &&
      (els.under.textContent || '').trim() === '' && els.under.style.transform === '' &&
      els.front.textContent === frontBeforeShort;
    ok('short drag returns without navigation', shortOk,
      'idx=' + state.idx + ' swipe=' + swipe.style.transform + ' computed=' + swipeAfterShort + ' under=' + (els.under.textContent || '').trim().slice(0, 20) + ' sameFront=' + (els.front.textContent === frontBeforeShort));

    await resetNav();
    pe(swipe, 'pointerdown', cx2, cy2);
    for (const step of [35, 75, 115, 150]) { pe(swipe, 'pointermove', cx2 + step, cy2); await wait(20); }
    const dragRightSigned = turnSignedDeg(swipe);
    const dragRightOrigin = turnOriginX(swipe);
    pe(swipe, 'pointercancel', cx2 + 150, cy2);
    await wait(80);
    await resetNav();
    pe(swipe, 'pointerdown', cx2, cy2);
    for (const step of [35, 75, 115, 150]) { pe(swipe, 'pointermove', cx2 - step, cy2); await wait(20); }
    const dragLeftSigned = turnSignedDeg(swipe);
    const dragLeftOrigin = turnOriginX(swipe);
    pe(swipe, 'pointercancel', cx2 - 150, cy2);
    await wait(80);
    const dragWidth = swipe.offsetWidth;
    ok('page turn swings with drag direction',
      dragRightSigned > 5 && dragRightOrigin > dragWidth * 0.75 &&
      dragLeftSigned < -5 && dragLeftOrigin < dragWidth * 0.25,
      'rightAngle=' + Math.round(dragRightSigned) + ' rightOrigin=' + Math.round(dragRightOrigin) + '/' + dragWidth +
      ' leftAngle=' + Math.round(dragLeftSigned) + ' leftOrigin=' + Math.round(dragLeftOrigin));

    await resetNav();
    const edgeEl = document.getElementById('edgeShadow');
    pe(swipe, 'pointerdown', cx2, cy2);
    pe(swipe, 'pointermove', cx2 + 35, cy2);
    await wait(20);
    const shadowSmall = edgeEl ? parseFloat(getComputedStyle(edgeEl).opacity) : 0;
    for (const step of [75, 115, 150]) { pe(swipe, 'pointermove', cx2 + step, cy2); await wait(20); }
    const shadowFar = edgeEl ? parseFloat(getComputedStyle(edgeEl).opacity) : 0;
    const shadowEdge = edgeEl ? (edgeEl.classList.contains('right') ? 'right' : edgeEl.classList.contains('left') ? 'left' : '') : '';
    pe(swipe, 'pointercancel', cx2 + 150, cy2);
    await wait(80);
    const shadowAfter = edgeEl ? parseFloat(getComputedStyle(edgeEl).opacity) : 0;
    ok('page turn hinge edge shadow follows drag progress',
      !!edgeEl && shadowSmall > 0 && shadowFar > shadowSmall && shadowFar <= 1 &&
      shadowEdge === 'right' && shadowAfter === 0,
      'small=' + shadowSmall + ' far=' + shadowFar + ' edge=' + shadowEdge + ' after=' + shadowAfter);

    const navProbes = [];
    const swipeDriver = function(dir){
      let active = false;
      return async function(phase){
        if (phase) {
          pe(swipe, 'pointerdown', cx2, cy2);
          for (let i = 1; i <= 6; i++) { pe(swipe, 'pointermove', cx2 + dir * i * 30, cy2); await wait(16); }
          active = true;
        } else if (active) {
          pe(swipe, 'pointerup', cx2 + dir * 180, cy2);
          active = false;
        }
      };
    };
    const clickDriver = function(id){
      return async function(phase){ if (phase) document.getElementById(id).click(); };
    };
    const keyDriver = function(key){
      return async function(phase){
        if (phase) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: key, bubbles: true, cancelable: true }));
      };
    };
    const runNavProbe = async function(name, dir, driver){
      await resetNav();
      const expIdx = (0 + dir + state.deck.length) % state.deck.length;
      const target = state.deck[expIdx];
      const targetTxt = plainText(target.front).slice(0, 40);
      await driver(true);
      await wait(90);
      const duringAngle = turnDeg(swipe);
      const duringSigned = turnSignedDeg(swipe);
      const duringOrigin = turnOriginX(swipe);
      const duringShadeEl = document.getElementById('edgeShadow');
      const duringShadow = duringShadeEl ? parseFloat(getComputedStyle(duringShadeEl).opacity) : 0;
      const duringShadowEdge = duringShadeEl ? (duringShadeEl.classList.contains('right') ? 'right' : duringShadeEl.classList.contains('left') ? 'left' : '') : '';
      const duringUnder = (els.under.textContent || '').replace(/\s+/g, ' ').trim().includes(targetTxt);
      await driver(false);
      await waitIdle();
      await wait(120);
      const cardAngle = turnDeg(card);
      const frontTxt = (els.front.textContent || '').replace(/\s+/g, ' ').trim();
      const pass = duringAngle > 3 && duringUnder && state.idx === expIdx && state.flipped === false &&
        !card.classList.contains('flipped') && cardAngle < 1 && frontTxt.includes(targetTxt) &&
        (els.under.textContent || '').trim() === '';
      navProbes.push({ name: name, dir: dir, pass: pass, duringSigned: duringSigned, duringOrigin: duringOrigin,
        duringShadow: duringShadow, duringShadowEdge: duringShadowEdge,
        detail: name + ': angle=' + Math.round(duringAngle) + ' signed=' + Math.round(duringSigned) + ' origin=' + Math.round(duringOrigin) +
          ' under=' + duringUnder + ' idx=' + state.idx + '/' + expIdx +
          ' flipped=' + card.classList.contains('flipped') + ' cardAngle=' + Math.round(cardAngle) + ' front=' + frontTxt.includes(targetTxt) });
    };
    await runNavProbe('swipe-next', 1, swipeDriver(1));
    await runNavProbe('swipe-prev', -1, swipeDriver(-1));
    await runNavProbe('button-next', 1, clickDriver('next'));
    await runNavProbe('button-prev', -1, clickDriver('prev'));
    await runNavProbe('key-right', 1, keyDriver('ArrowRight'));
    await runNavProbe('key-left', -1, keyDriver('ArrowLeft'));
    ok('swipe, buttons and arrow keys use page turn',
      navProbes.length === 6 && navProbes.every(function(p){ return p.pass; }),
      navProbes.map(function(p){ return p.detail; }).join(' | '));
    ok('page turn navigation swings with direction',
      navProbes.length === 6 && navProbes.every(function(p){
        const w = swipe.offsetWidth;
        return p.dir > 0 ? p.duringSigned > 5 && p.duringOrigin > w * 0.75 : p.duringSigned < -5 && p.duringOrigin < w * 0.25;
      }),
      navProbes.map(function(p){ return p.name + ':' + Math.round(p.duringSigned) + '/' + Math.round(p.duringOrigin); }).join(' | '));
    ok('page turn hinge edge shadow follows navigation direction',
      navProbes.length === 6 && navProbes.every(function(p){
        return p.duringShadow > 0 && p.duringShadow <= 1 && p.duringShadowEdge === (p.dir > 0 ? 'right' : 'left');
      }),
      navProbes.map(function(p){ return p.name + ':' + p.duringShadow + '/' + p.duringShadowEdge; }).join(' | '));

    await resetNav();
    const progressKeyNav = 'fc:' + state.id + ':progress:v1';
    const savedProgressNav = localStorage.getItem(progressKeyNav);
    localStorage.setItem(progressKeyNav, '{}');
    state.known = loadKnown(state.id);
    state.idx = 0;
    state.flipped = false;
    render(true);
    await wait(80);
    document.getElementById('mark').click();
    await wait(80);
    const markedCardId = state.deck[0].id;
    const savedAfterMark = localStorage.getItem(progressKeyNav) || '';
    const knownTextAfterMark = document.getElementById('knownCount').textContent;
    document.getElementById('next').click();
    await waitIdle();
    const savedAfterNext = localStorage.getItem(progressKeyNav) || '';
    const nextKeepsKnown = state.idx === 1 && savedAfterNext === savedAfterMark && savedAfterNext.includes(markedCardId) &&
      document.getElementById('knownCount').textContent === knownTextAfterMark &&
      !document.getElementById('mark').classList.contains('on');
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
    await waitIdle();
    const savedAfterKeyBack = localStorage.getItem(progressKeyNav) || '';
    const keyBackKeepsKnown = state.idx === 0 && savedAfterKeyBack === savedAfterMark &&
      savedAfterKeyBack.includes(markedCardId) &&
      document.getElementById('knownCount').textContent === knownTextAfterMark &&
      document.getElementById('mark').classList.contains('on');
    ok('navigation preserves known progress', nextKeepsKnown && keyBackKeepsKnown,
      'idx=' + state.idx + ' nextSame=' + (savedAfterNext === savedAfterMark) + ' backSame=' + (savedAfterKeyBack === savedAfterMark) +
      ' hasCard=' + savedAfterKeyBack.includes(markedCardId) + ' count=' + document.getElementById('knownCount').textContent +
      ' markOn=' + document.getElementById('mark').classList.contains('on'));
    if (savedProgressNav === null) localStorage.removeItem(progressKeyNav); else localStorage.setItem(progressKeyNav, savedProgressNav);
    state.known = loadKnown(state.id);
    state.idx = 0;
    state.flipped = false;
    render(true);
    await waitIdle();
  } catch (err) {
    results.push({ name: 'suite crashed', pass: false, detail: String((err && err.stack) || err) });
  }
  return { results: results, deck: (typeof state !== 'undefined' ? state.deck.length : -1) };
}

// ---------- suite chạy trong trang Mẹo học ----------
async function hocMeoSuite() {
  const results = [];
  const ok = (name, pass, detail) => results.push({ name, pass: !!pass, detail: detail === undefined ? '' : String(detail) });

  try {
    const data = (typeof TIPS_DATA !== 'undefined' && TIPS_DATA && TIPS_DATA['luat-ck']) || null;
    ok('hoc-meo loads directly with tips data', !!data && Array.isArray(data.chapters),
      data ? 'chapters=' + data.chapters.length : 'no window.TIPS_DATA["luat-ck"]');
    const subject = (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []).filter(function(s){ return s.id === 'luat-ck'; })[0] || null;
    ok('tips page resolves subject from registry', !!subject, subject ? subject.name : 'no luat-ck in SUBJECTS');
    const nameEl = document.getElementById('subjectName');
    ok('tips page shows subject name', !!nameEl && !!subject && nameEl.textContent === subject.name, nameEl ? nameEl.textContent : 'no #subjectName');
    const tipsBg = getComputedStyle(document.body).backgroundImage;
    ok('tips page solid paper background', tipsBg === 'none', tipsBg);
    ok('registry declares tips src for luat-ck', !!subject && !!subject.tips && subject.tips.src === 'LUT/tips.js',
      subject && subject.tips ? 'tips.src=' + subject.tips.src : 'no tips field in registry');

    const chapters = document.querySelectorAll('.chapter');
    ok('tips page renders all 10 chapters CD1-CD10', chapters.length === 10, 'rendered=' + chapters.length + ' expected=10');
    const firstTitle = chapters.length ? chapters[0].querySelector('.ch-title') : null;
    ok('chapter titles carry CD labels', !!firstTitle && /^CD1\b/.test(firstTitle.textContent.replace(/\s+/g, ' ')),
      firstTitle ? firstTitle.textContent.trim().slice(0, 44) : 'no .ch-title');

    const items = data && Array.isArray(data.chapters) ? data.chapters.reduce(function(n, ch){ return n + (ch.items || []).length; }, 0) : 0;
    const domItems = document.querySelectorAll('.tip').length;
    const dataOk = !!(data && data.chapters.every(function(ch){
      return Array.isArray(ch.items) && ch.items.length >= 3 && ch.items.length <= 6 && ch.items.every(function(it){
        return it && typeof it.keyword === 'string' && it.keyword.trim() && typeof it.tip === 'string' && it.tip.trim() && typeof it.ref === 'string' && it.ref.trim();
      });
    }));
    ok('every tip item has keyword, tip and non-empty ref', dataOk && domItems === items && items > 0,
      'domItems=' + domItems + ' dataItems=' + items + ' valid=' + dataOk);
    const domRefs = Array.prototype.slice.call(document.querySelectorAll('.tip .ref')).filter(function(r){ return r.textContent.trim().length > 3; }).length;
    ok('rendered tips show their references', domItems > 0 && domRefs === domItems, 'refs=' + domRefs + '/' + domItems);

    const back = document.getElementById('backBtn');
    ok('back button returns to flashcards',
      !!back && back.tagName === 'A' && back.getAttribute('href') === 'flashcards.html' && /Quay lại học thẻ/.test(back.textContent),
      back ? ('href=' + back.getAttribute('href') + ' text=' + back.textContent.trim().slice(0, 30)) : 'no #backBtn');

    const numData = data && Array.isArray(data.numbers) ? data.numbers : [];
    const numOk = numData.length >= 1 && numData.every(function(n){
      return n && typeof n.value === 'string' && n.value.trim() && typeof n.label === 'string' && n.label.trim() && typeof n.ref === 'string' && n.ref.trim();
    });
    const numSection = document.getElementById('numbers');
    const numRows = document.querySelectorAll('.num-row').length;
    const afterChapters = !!numSection && chapters.length > 0 && !!(numSection.compareDocumentPosition(chapters[chapters.length - 1]) & Node.DOCUMENT_POSITION_PRECEDING);
    ok('numbers table has at least 1 full row and renders after chapters',
      numOk && numRows === numData.length && numRows >= 1 && afterChapters,
      'rows=' + numRows + ' dataRows=' + numData.length + ' valid=' + numOk + ' afterChapters=' + afterChapters);
  } catch (err) {
    results.push({ name: 'hoc-meo suite crashed', pass: false, detail: String((err && err.stack) || err) });
  }
  return { results: results };
}

await mkdir(SHOTS, { recursive: true });
async function shot(name) {
  const res = await cdp.send('Page.captureScreenshot', { format: 'png' });
  await writeFile(join(SHOTS, name), Buffer.from(res.data, 'base64'));
  log('  [shot] ' + name);
}

let failed = 0;
try {
  const suite = await evalExpr('(' + pageSuite.toString() + ')()');
  for (const r of suite.results) {
    log((r.pass ? '  [PASS] ' : '  [FAIL] ') + r.name + (r.detail ? ' - ' + r.detail : ''));
    if (!r.pass) failed++;
  }

  // layout picker chọn thẻ ở các viewport
  try {
    const sizes = [[390, 844], [764, 485], [1280, 800]];
    for (const [w, h] of sizes) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      await sleep(250);
      const opened = await evalExpr('(function(){ var b = document.getElementById("posBtn"); var wrap = document.getElementById("posWrap"); if (!b || !wrap) return false; if (!wrap.classList.contains("open")) b.click(); return wrap.classList.contains("open"); })()');
      await sleep(250);
      const m = await evalExpr('(function(){ var list = document.getElementById("posList"); var pos = document.getElementById("pos"); if (!list || !pos) return null; var r = list.getBoundingClientRect(); return { sh: document.documentElement.scrollHeight, ih: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth, top: r.top, bottom: r.bottom, left: r.left, right: r.right, listSH: list.scrollHeight, listCH: list.clientHeight, posSW: pos.scrollWidth, posCW: pos.clientWidth }; })()');
      const fitOk = !!opened && !!m && m.sh <= m.ih + 1 && m.sw <= m.iw && m.top >= -1 && m.bottom <= m.ih + 1 && m.left >= -1 && m.right <= m.iw + 1 && m.posSW <= m.posCW;
      log((fitOk ? '  [PASS] ' : '  [FAIL] ') + 'no page scroll and picker fits at ' + w + 'x' + h + (m ? ' - ' + m.sh + 'x' + m.sw + ' in ' + m.ih + 'x' + m.iw + ', list ' + Math.round(m.left) + ',' + Math.round(m.top) + '..' + Math.round(m.right) + ',' + Math.round(m.bottom) : ' - no #posList'));
      if (!fitOk) failed++;
      const scrollOk = !!opened && !!m && m.listSH > m.listCH;
      log((scrollOk ? '  [PASS] ' : '  [FAIL] ') + 'card picker menu scrolls internally at ' + w + 'x' + h + (m ? ' - ' + m.listSH + ' > ' + m.listCH : ' - no #posList'));
      if (!scrollOk) failed++;
      const drag = await evalExpr('(function(){ var d = document.documentElement; if (typeof setDragVisual !== "function") return null; setDragVisual(260); var r = { sw: d.scrollWidth, iw: window.innerWidth }; settle(); resetUnder(); return r; })()');
      const dragOk = !!opened && !!drag && drag.sw <= drag.iw;
      log((dragOk ? '  [PASS] ' : '  [FAIL] ') + 'drag 260px with picker open: no horizontal overflow' + (drag ? ' - ' + drag.sw + ' vs ' + drag.iw : ''));
      if (!dragOk) failed++;
      const noHOverflow = !!m && m.sw <= m.iw + 1;
      const noVScroll = (w === 390 && h === 844) || (w === 764 && h === 485) ? !!m && m.sh <= m.ih + 1 : true;
      const responsiveOk = noHOverflow && noVScroll;
      log((responsiveOk ? '  [PASS] ' : '  [FAIL] ') + 'flashcards responsive layout at target sizes at ' + w + 'x' + h + (m ? ' - ' + m.sh + 'x' + m.sw + ' in ' + m.ih + 'x' + m.iw : ' - no metrics'));
      if (!responsiveOk) failed++;
      await evalExpr('(function(){ var wrap = document.getElementById("posWrap"); if (wrap && wrap.classList.contains("open")) document.getElementById("posBtn").click(); return true; })()');
      await sleep(150);
      await shot('10-flashcards-' + w + 'x' + h + '.png');
      const turnShotName = '11-page-turn-' + w + 'x' + h + '.png';
      const turnReady = await evalExpr('(function(){ if (typeof setDragVisual !== "function" || typeof settle !== "function") return null; setDragVisual(180); var swipe = document.getElementById("swipe"); var edge = document.getElementById("edgeShadow"); var tr = getComputedStyle(swipe).transform; var angle = 0; try { var m = new DOMMatrixReadOnly(tr); angle = Math.abs(Math.atan2(m.m13, m.m11) * 180 / Math.PI); } catch(e) { angle = 0; } return { angle: angle, shadow: edge ? parseFloat(getComputedStyle(edge).opacity) : 0, under: (document.getElementById("under").textContent || "").trim().length > 0 }; })()');
      const turnOk = !!turnReady && turnReady.angle > 5 && turnReady.shadow > 0 && turnReady.under;
      if (turnOk) { await sleep(100); await shot(turnShotName); }
      log((turnOk ? '  [PASS] ' : '  [FAIL] ') + 'page-turn QA frame at ' + w + 'x' + h + (turnReady ? ' - ' + JSON.stringify(turnReady) + ' -> ' + turnShotName : ' - no state'));
      if (!turnOk) failed++;
      await evalExpr('(function(){ if (typeof settle === "function") settle(); resetUnder(); return true; })()');
      await sleep(80);
      // QA lật thẻ: chụp giữa chừng lúc mặt trước gập và lúc mặt sau vừa hiện
      const flipAnims = await evalExpr('(function(){ document.getElementById("flip").click(); var a = document.getAnimations(); a.forEach(function(x){ x.pause(); x.currentTime = 170; }); return a.length; })()');
      await sleep(60);
      await shot('12-flip-turn-' + w + 'x' + h + '.png');
      await evalExpr('(function(){ document.getAnimations().forEach(function(x){ x.currentTime = 420; }); return true; })()');
      await sleep(60);
      await shot('13-flip-back-' + w + 'x' + h + '.png');
      await evalExpr('(function(){ document.getAnimations().forEach(function(x){ x.finish(); }); return true; })()');
      await sleep(120);
      await evalExpr('(function(){ document.getElementById("flip").click(); return true; })()');
      await sleep(750);
      log((flipAnims > 0 ? '  [PASS] ' : '  [FAIL] ') + 'flip QA frames at ' + w + 'x' + h + ' - anims=' + flipAnims);
      if (!(flipAnims > 0)) failed++;
    }
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await sleep(200);
    const rm = await evalExpr('(function(){ var b = document.getElementById("posBtn"); var wrap = document.getElementById("posWrap"); if (b && wrap && !wrap.classList.contains("open")) b.click(); var l = document.getElementById("posList"); return l ? getComputedStyle(l).transitionDuration : null; })()');
    const rmOk = rm === '0s';
    log((rmOk ? '  [PASS] ' : '  [FAIL] ') + 'card picker reduced motion disables transition - ' + rm);
    if (!rmOk) failed++;
    await evalExpr('(function(){ var wrap = document.getElementById("posWrap"); if (wrap && wrap.classList.contains("open")) document.getElementById("posBtn").click(); return true; })()');
    await cdp.send('Emulation.setEmulatedMedia', { media: '', features: [] });
    await cdp.send('Emulation.clearDeviceMetricsOverride');
    await sleep(250);
  } catch (err) {
    failed++;
    console.error('  [FAIL] picker layout: ' + (err && err.message ? err.message : err));
  }

  // focus ring + Tab sau Esc trên picker chọn thẻ (phím thật qua CDP)
  try {
    async function pressKey(key, code, vk) {
      await cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
      await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
    }
    await evalExpr('(function(){ var b = document.getElementById("posBtn"); if (b) b.focus(); return true; })()');
    await pressKey('ArrowDown', 'ArrowDown', 40);
    await sleep(250);
    await pressKey('ArrowDown', 'ArrowDown', 40);
    await sleep(150);
    const ring = await evalExpr('(function(){ var a = document.activeElement; var list = document.getElementById("posList"); if (!a || !a.classList || !a.classList.contains("pos-option")) return { isOpt: false, active: a ? (a.id || a.className || a.tagName) : null }; var cs = getComputedStyle(a); var sel = list.querySelector(".pos-option[aria-selected=\\"true\\"]"); var scs = sel ? getComputedStyle(sel) : null; return { isOpt: true, idx: a.dataset.idx, outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth, outlineColor: cs.outlineColor, focusBg: cs.backgroundColor, selBg: scs ? scs.backgroundColor : null, selIsFocused: sel === a }; })()');
    const ringOk = !!ring && ring.isOpt === true && ring.outlineStyle !== 'none' && parseFloat(ring.outlineWidth) >= 2 && ring.focusBg !== ring.selBg;
    log((ringOk ? '  [PASS] ' : '  [FAIL] ') + 'card picker focus ring is visible and distinct from selected - ' + JSON.stringify(ring));
    if (!ringOk) failed++;

    await pressKey('Escape', 'Escape', 27);
    await sleep(200);
    const afterEsc = await evalExpr('(function(){ var wrap = document.getElementById("posWrap"); var btn = document.getElementById("posBtn"); var list = document.getElementById("posList"); var cs = getComputedStyle(list); return { open: wrap.classList.contains("open"), activeIsBtn: document.activeElement === btn, ariaHidden: list.getAttribute("aria-hidden"), visibility: cs.visibility, hidden: list.hidden, tabZero: list.querySelectorAll("[tabindex=\\"0\\"]").length }; })()');
    await pressKey('Tab', 'Tab', 9);
    await sleep(200);
    const afterTab = await evalExpr('(function(){ var a = document.activeElement; var list = document.getElementById("posList"); return { tag: a ? a.tagName : null, id: a ? a.id : null, cls: a ? a.className : null, inList: !!(a && list && list.contains(a)), isOpt: !!(a && a.classList && a.classList.contains("pos-option")) }; })()');
    const tabOk = !!afterEsc && afterEsc.open === false && afterEsc.activeIsBtn === true && afterEsc.ariaHidden === 'true' && (afterEsc.visibility === 'hidden' || afterEsc.hidden === true) && afterEsc.tabZero === 0 && !!afterTab && afterTab.inList === false && afterTab.isOpt === false;
    log((tabOk ? '  [PASS] ' : '  [FAIL] ') + 'card picker Tab after Esc skips hidden options - ' + JSON.stringify({ afterEsc, afterTab }));
    if (!tabOk) failed++;
    await evalExpr('(function(){ var wrap = document.getElementById("posWrap"); if (wrap && wrap.classList.contains("open")) document.getElementById("posBtn").click(); return true; })()');
    await sleep(150);
  } catch (err) {
    failed++;
    console.error('  [FAIL] picker focus/tab: ' + (err && err.message ? err.message : err));
  }

  // real mouse input: flip trước, rồi kéo bằng chuột thật (hit-test như user)
  try {
    await evalExpr('(function(){ state.deck.push({id:"__mouse__",front:"<p>m</p>",back:"<p>m</p>"}); state.idx = 0; state.flipped = false; render(true); document.getElementById("flip").click(); return true; })()');
    await sleep(700);
    const rect = await evalExpr('(function(){ var r = document.getElementById("swipe").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, flipped: document.getElementById("card").classList.contains("flipped") }; })()');
    async function mouse(type, x, y, buttons) {
      await cdp.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: 1 });
    }
    await mouse('mousePressed', rect.x, rect.y, 1);
    for (let i = 1; i <= 6; i++) { await mouse('mouseMoved', rect.x + i * 30, rect.y, 1); await sleep(20); }
    await mouse('mouseReleased', rect.x + 180, rect.y, 0);
    await sleep(900);
    const idx = await evalExpr('state.idx');
    const pass = !!rect.flipped && idx === 1;
    log((pass ? '  [PASS] ' : '  [FAIL] ') + 'mouse swipe after flip - flipped=' + rect.flipped + ' idx=' + idx);
    if (!pass) failed++;
    await evalExpr('(function(){ state.deck.pop(); state.idx = 0; state.flipped = false; render(true); return true; })()');
  } catch (err) {
    failed++;
    console.error('  [FAIL] mouse check: ' + (err && err.message ? err.message : err));
  }

  // touch input: flip rồi vuốt bằng touch thật
  try {
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
    await evalExpr('(function(){ window.__ev = []; ["pointerdown","pointermove","pointercancel","pointerup"].forEach(function(t){ document.getElementById("swipe").addEventListener(t, function(e){ window.__ev.push(t + ":" + e.pointerType + ":" + (e.target.tagName || "")); }, true); }); state.deck.push({id:"__touch__",front:"<p>t</p>",back:"<p>t</p>"}); state.idx = 0; state.flipped = false; render(true); document.getElementById("flip").click(); return true; })()');
    await sleep(700);
    const trect = await evalExpr('(function(){ var r = document.getElementById("swipe").getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, flipped: document.getElementById("card").classList.contains("flipped") }; })()');
    async function touch(type, x, y) {
      await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1, radiusX: 2, radiusY: 2, force: 1 }] });
    }
    await touch('touchStart', trect.x, trect.y);
    for (let i = 1; i <= 6; i++) { await touch('touchMove', trect.x + i * 30, trect.y); await sleep(20); }
    await touch('touchEnd', trect.x + 180, trect.y);
    await sleep(900);
    const tidx = await evalExpr('state.idx');
    const ev = await evalExpr('window.__ev');
    const pass = !!trect.flipped && tidx === 1;
    log((pass ? '  [PASS] ' : '  [FAIL] ') + 'touch swipe after flip - flipped=' + trect.flipped + ' idx=' + tidx);
    log('    events: ' + JSON.stringify(ev));
    if (!pass) failed++;
    await evalExpr('(function(){ state.deck.pop(); state.idx = 0; state.flipped = false; render(true); return true; })()');
  } catch (err) {
    failed++;
    console.error('  [FAIL] touch check: ' + (err && err.message ? err.message : err));
  }

  // scroll dọc trên mặt sau vẫn phải hoạt động sau khi thêm touch-action: pan-y
  try {
    await evalExpr('(function(){ state.flipped = false; render(true); document.getElementById("flip").click(); return true; })()');
    await sleep(750);
    const srect = await evalExpr('(function(){ var r = document.getElementById("swipe").getBoundingClientRect(); var f = document.getElementById("back"); return { x: r.left + r.width / 2, y: r.top + r.height / 2, overflow: f.scrollHeight > f.clientHeight + 4 }; })()');
    async function ts(type, x, y) {
      await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1, radiusX: 2, radiusY: 2, force: 1 }] });
    }
    await ts('touchStart', srect.x, srect.y);
    for (let i = 1; i <= 8; i++) { await ts('touchMove', srect.x, srect.y - i * 25); await sleep(20); }
    await ts('touchEnd', srect.x, srect.y - 200);
    await sleep(600);
    const scrolled = await evalExpr('document.getElementById("back").scrollTop');
    const pass = !!srect.overflow && scrolled > 0;
    log((pass ? '  [PASS] ' : '  [FAIL] ') + 'touch scrolls back face - overflow=' + srect.overflow + ' scrollTop=' + scrolled);
    if (!pass) failed++;
    await evalExpr('(function(){ state.flipped = false; render(true); return true; })()');
  } catch (err) {
    failed++;
    console.error('  [FAIL] scroll check: ' + (err && err.message ? err.message : err));
  }

  await shot('01-front.png');
  await evalExpr('(function(){ document.getElementById("flip").click(); return true; })()');
  await sleep(700);
  await evalExpr('(function(){ document.getElementById("back").scrollTop = 0; return true; })()');
  await shot('02-back.png');
  await evalExpr('(function(){ document.getElementById("flip").click(); document.getElementById("subjectBtn").click(); return true; })()');
  await sleep(400);
  await shot('03-subjects.png');
  await evalExpr('(function(){ document.getElementById("subjectBtn").click(); return true; })()');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(350);
  const mfit = await evalExpr('(function(){ return { sh: document.documentElement.scrollHeight, ih: window.innerHeight, sw: document.documentElement.scrollWidth, iw: window.innerWidth }; })()');
  const mpass = mfit.sh <= mfit.ih + 1 && mfit.sw <= mfit.iw;
  log((mpass ? '  [PASS] ' : '  [FAIL] ') + 'no page scroll at 390x844 - ' + mfit.sh + 'x' + mfit.sw + ' in ' + mfit.ih + 'x' + mfit.iw);
  if (!mpass) failed++;
  await shot('04-mobile.png');
  try {
    await evalExpr('(function(){ var b = document.getElementById("modeToggle"); if (!b) return "missing"; if (b.getAttribute("aria-pressed") !== "true") b.click(); return "ok"; })()');
    await sleep(700);
    const sfit = await evalExpr('(function(){ var f = document.getElementById("front"); f.scrollTop = 0; var q = f.querySelector(".q"); var fr = f.getBoundingClientRect(); var qr = q ? q.getBoundingClientRect() : null; return { fitOk: document.documentElement.scrollHeight <= window.innerHeight + 1 && document.documentElement.scrollWidth <= window.innerWidth, topOk: !!qr && qr.top >= fr.top - 1 && qr.bottom <= fr.bottom + 1, hasA: !!f.querySelector(".short-a") }; })()');
    const spass = sfit.fitOk && sfit.topOk && sfit.hasA;
    log((spass ? '  [PASS] ' : '  [FAIL] ') + 'short mode at 390x844 front fits - fitOk=' + sfit.fitOk + ' topOk=' + sfit.topOk + ' hasAnswer=' + sfit.hasA);
    if (!spass) failed++;
    await shot('06-short-mobile.png');
  } catch (err) {
    failed++;
    console.error('  [FAIL] short mobile check: ' + (err && err.message ? err.message : err));
  }
  await cdp.send('Emulation.clearDeviceMetricsOverride');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 764, height: 1600, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Emulation.setEmulatedMedia', { media: 'print' });
  await sleep(350);
  const printState = await evalExpr('(function(){ var shown = function(el){ if (!el) return false; var cs = getComputedStyle(el); var r = el.getBoundingClientRect(); return cs.display !== "none" && cs.visibility !== "hidden" && r.width > 0 && r.height > 0; }; var hidden = function(el){ if (!el) return true; var cs = getComputedStyle(el); return cs.display === "none" || cs.visibility === "hidden"; }; return { front: shown(document.getElementById("front")), back: shown(document.getElementById("back")), headerHidden: hidden(document.querySelector("header")), navHidden: hidden(document.querySelector("nav")), hintHidden: hidden(document.getElementById("hint")) }; })()');
  const printOk = !!printState && printState.front && printState.back && printState.headerHidden && printState.navHidden && printState.hintHidden;
  log((printOk ? '  [PASS] ' : '  [FAIL] ') + 'print shows both faces without controls' + (printState ? ' - ' + JSON.stringify(printState) : ''));
  if (!printOk) failed++;
  await shot('05-print.png');
  await cdp.send('Emulation.setEmulatedMedia', { media: '' });
  await cdp.send('Emulation.clearDeviceMetricsOverride');

  // ===== Trang Mẹo học (hoc-meo.html) — mở trực tiếp URL, không qua trang thẻ =====
  try {
    const lsBefore = await evalExpr('(function(){ try { var o = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); o.push(k + "=" + localStorage.getItem(k)); } return o.join("|"); } catch (e) { return "err"; } })()');
    const loadedTips = cdp.waitEvent('Page.loadEventFired', 25000);
    const navByBtn = await evalExpr('(function(){ var b = document.getElementById("tipsBtn"); if (!b) return false; b.click(); return true; })()');
    if (!navByBtn) await cdp.send('Page.navigate', { url: ORIGIN + '/hoc-meo.html' });
    await loadedTips;
    await sleep(900);
    const landedByBtn = navByBtn && await evalExpr('(function(){ return location.pathname.indexOf("/hoc-meo.html") >= 0; })()');
    log((landedByBtn ? '  [PASS] ' : '  [FAIL] ') + 'flashcards tips button navigates to hoc-meo' + (navByBtn ? '' : ' - no #tipsBtn on flashcards.html'));
    if (!landedByBtn) failed++;
    const tips = await evalExpr('(' + hocMeoSuite.toString() + ')()');
    for (const r of tips.results) {
      log((r.pass ? '  [PASS] ' : '  [FAIL] ') + r.name + (r.detail ? ' - ' + r.detail : ''));
      if (!r.pass) failed++;
    }
    const lsAfter = await evalExpr('(function(){ try { var o = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); o.push(k + "=" + localStorage.getItem(k)); } return o.join("|"); } catch (e) { return "err"; } })()');
    const lsOk = lsBefore === lsAfter;
    log((lsOk ? '  [PASS] ' : '  [FAIL] ') + 'tips page writes no localStorage, tracks no progress' + (lsOk ? '' : ' - localStorage changed'));
    if (!lsOk) failed++;
    await shot('07-tips.png');
    await evalExpr('(function(){ var n = document.getElementById("numbers"); if (n) n.scrollIntoView({ block: "start" }); return !!n; })()');
    await sleep(250);
    await shot('09-tips-numbers.png');
    for (const [w, h] of [[390, 844], [764, 485], [1280, 800]]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
      await sleep(300);
      const tfit = await evalExpr('(function(){ return { sw: document.documentElement.scrollWidth, iw: window.innerWidth }; })()');
      const tpass = !!tfit && tfit.sw <= tfit.iw + 1;
      log((tpass ? '  [PASS] ' : '  [FAIL] ') + 'tips page no horizontal overflow at ' + w + 'x' + h + ' - ' + (tfit ? tfit.sw + ' vs ' + tfit.iw : 'no metrics'));
      if (!tpass) failed++;
      if (w === 390) await shot('08-tips-mobile.png');
      await evalExpr('(function(){ window.scrollTo(0, 0); return true; })()');
      await sleep(100);
      const tipShot = { '390x844': '13', '764x485': '14', '1280x800': '15' }[w + 'x' + h];
      await shot(tipShot + '-tips-' + w + 'x' + h + '.png');
    }
    await cdp.send('Emulation.clearDeviceMetricsOverride');
    await sleep(250);
    const loadedBack = cdp.waitEvent('Page.loadEventFired', 25000);
    const backNav = await evalExpr('(function(){ var a = document.getElementById("backBtn"); if (!a) return false; a.click(); return true; })()');
    if (backNav) {
      await loadedBack;
      await sleep(500);
      const backOk = await evalExpr('(function(){ return location.pathname === "/flashcards.html"; })()');
      log((backOk ? '  [PASS] ' : '  [FAIL] ') + 'tips back button returns to flashcards');
      if (!backOk) failed++;
    } else {
      log('  [FAIL] tips back button returns to flashcards - no #backBtn');
      failed++;
    }
    // mở trực tiếp URL (không qua trang thẻ) vẫn phải đủ nội dung
    const loadedDirect = cdp.waitEvent('Page.loadEventFired', 25000);
    await cdp.send('Page.navigate', { url: ORIGIN + '/hoc-meo.html' });
    await loadedDirect;
    await sleep(600);
    const directOk = await evalExpr('(function(){ return document.querySelectorAll(".chapter").length === 10 && document.querySelectorAll(".tip").length >= 30 && document.querySelectorAll(".num-row").length >= 1 && !!document.getElementById("backBtn"); })()');
    log((directOk ? '  [PASS] ' : '  [FAIL] ') + 'hoc-meo direct URL has full content without flashcards page');
    if (!directOk) failed++;
  } catch (err) {
    failed++;
    console.error('  [FAIL] hoc-meo suite: ' + (err && err.message ? err.message : err));
  }

  // ===== Task 2: reduced motion captured at load still navigates =====
  try {
    await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    const rmLoaded = cdp.waitEvent('Page.loadEventFired', 25000);
    await cdp.send('Page.navigate', { url: ORIGIN + '/flashcards.html' });
    await rmLoaded;
    await sleep(500);
    let rmReady = false;
    for (let i = 0; i < 60 && !rmReady; i++) {
      rmReady = await evalExpr('(function(){ return typeof state !== "undefined" && !!state.id && state.deck.length > 1; })()');
      if (!rmReady) await sleep(100);
    }
    const rmStart = await evalExpr(`(function(){
      var card = document.getElementById('card');
      var swipe = document.getElementById('swipe');
      var before = state.idx;
      var len = state.deck.length;
      var target = state.deck[(before + 1) % len];
      var tmp = document.createElement('div');
      tmp.innerHTML = target.front;
      var snippet = (tmp.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40);
      window.__rmCalls = [];
      window.__rmOrigAnimate = Element.prototype.animate;
      Element.prototype.animate = function(kf, opts){
        window.__rmCalls.push(opts && typeof opts.duration === 'number' ? opts.duration : 0);
        return window.__rmOrigAnimate.apply(this, arguments);
      };
      window.__rmProbe = { before: before, len: len, targetIdx: (before + 1) % len, snippet: snippet };
      return { reduced: REDUCED === true, before: before, len: len, targetIdx: (before + 1) % len, targetSnippet: snippet,
        cardTransition: getComputedStyle(card).transitionDuration,
        swipeTransition: getComputedStyle(swipe).transitionDuration };
    })()`);
    await evalExpr('(function(){ document.getElementById("next").click(); return true; })()');
    await sleep(160);
    const rmAfter = await evalExpr(`(function(){
      var card = document.getElementById('card');
      var swipe = document.getElementById('swipe');
      var front = document.getElementById('front');
      var under = document.getElementById('under');
      var p = window.__rmProbe;
      var tr = getComputedStyle(card).transform;
      var cardAngle = 0;
      if (tr && tr !== 'none') {
        try { var m = new DOMMatrixReadOnly(tr); cardAngle = Math.abs(Math.atan2(m.m13, m.m11) * 180 / Math.PI); }
        catch (e) { cardAngle = NaN; }
      }
      var st = getComputedStyle(swipe).transform;
      return { idx: state.idx, busy: state.busy, flipped: state.flipped,
        cardFlipped: card.classList.contains('flipped'), cardAngle: cardAngle,
        swipeInline: swipe.style.transform, swipeComputed: st, transformOrigin: swipe.style.transformOrigin,
        underEmpty: (under.textContent || '').trim() === '' && under.style.transform === '',
        frontHasTarget: (front.textContent || '').replace(/\\s+/g, ' ').trim().includes(p.snippet),
        animCalls: window.__rmCalls.slice(),
        activeAnimations: (document.getAnimations ? document.getAnimations().length : 0),
        swipeAnims: (swipe.getAnimations ? swipe.getAnimations().length : 0) };
    })()`);
    const zeroAll = function(v){ return String(v).split(',').every(function(s){ return parseFloat(s) === 0; }); };
    const rmOk = !!rmStart && rmStart.reduced === true && zeroAll(rmStart.cardTransition) && zeroAll(rmStart.swipeTransition) &&
      !!rmAfter && rmAfter.idx === rmStart.targetIdx && rmAfter.busy === false && rmAfter.flipped === false &&
      !rmAfter.cardFlipped && Math.abs(rmAfter.cardAngle) < 1 &&
      rmAfter.swipeInline === '' && (rmAfter.swipeComputed === 'none' || rmAfter.swipeComputed === 'matrix(1, 0, 0, 1, 0, 0)') &&
      rmAfter.transformOrigin === '' && rmAfter.underEmpty && rmAfter.frontHasTarget &&
      rmAfter.animCalls.every(function(d){ return d <= 50; }) &&
      rmAfter.activeAnimations === 0 && rmAfter.swipeAnims === 0;
    log((rmOk ? '  [PASS] ' : '  [FAIL] ') + 'reduced motion still navigates' +
      (rmOk ? ' - ' + JSON.stringify({ reduced: rmStart && rmStart.reduced, idx: rmAfter && rmAfter.idx, cardTransition: rmStart && rmStart.cardTransition, calls: rmAfter && rmAfter.animCalls }) :
        ' - start=' + JSON.stringify(rmStart) + ' after=' + JSON.stringify(rmAfter)));
    if (!rmOk) failed++;
    await cdp.send('Emulation.setEmulatedMedia', { media: '', features: [] });
  } catch (err) {
    failed++;
    console.error('  [FAIL] reduced motion still navigates: ' + (err && err.message ? err.message : err));
    try { await cdp.send('Emulation.setEmulatedMedia', { media: '', features: [] }); } catch {}
  }
} catch (err) {
  failed++;
  console.error('  [FAIL] harness: ' + (err && err.message ? err.message : err));
}

cdp.close();
child.kill();
server.close();
await sleep(300);
await rm(profile, { recursive: true, force: true }).catch(() => {});
log(failed ? 'KẾT QUẢ: ' + failed + ' check fail' : 'KẾT QUẢ: tất cả pass');
process.exit(failed ? 1 : 0);
