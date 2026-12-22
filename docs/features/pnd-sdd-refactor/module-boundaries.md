# T-04 module-boundaries assessment — flashcards.html

Ticket: GitHub issue #5 ([pnd-sdd-refactor] T-04). Method: `pnd-sdd-module-design`
(decide, do not refactor). Skill canonical artifact location is
`.pnd-sdd/plans/pnd-sdd-refactor-module.md`; this copy lives in the repo at
the task-specified path so it lands on `main` with the branch.
Assessment only — no code changed this turn.

Job of the module, one sentence: hiển thị bộ thẻ học tập tương tác
(lật/vuông/đánh dấu thuộc) cho mọi môn nạp động từ `subjects.js` + `<môn>/cards.js`.

## Module boundary — flashcards.html

- Current state: một file 620 dòng, ba lớp dính nhau.
  - CSS (dòng 11–195): `:root` design tokens, khối ANIMATION KIT
    (giao ước bằng comment dòng 12–19: `.card.flipped`, `Anim.out/enter/back/pulse`),
    style ứng dụng (header, dropdown, stage, nút, print).
  - HTML (197–260): khung tĩnh `#subjectWrap/#subjectList`, `#stage > #under + #swipe > #card > #front/#back`, cụm nút `#prev/#flip/#next/#mark`.
  - JS (262–618, một `<script>` sau `subjects.js`):
    1. Animation kit: `REDUCED`, đối tượng `Anim` (flip/out/enter/back/pulse) — call site thật: `Anim.flip` ở `doFlip`, `Anim.pulse` ở `toggleKnown`, `Anim.out/enter` ở `animateNav`, `Anim.back` ở `endDrag`, `Anim.enter` lúc khởi động.
    2. Data seam: `window.SUBJECT_DATA`/`window.SUBJECTS` (296–298), cache `loaders`, `loadSubjectScript()` (551–563) nạp động `<script src>` theo `meta.src`.
    3. State + persistence: `state` (301), `progressKey/loadKnown/saveKnown` (312–315), key `fc:<id>:progress:v1`, `fc:last-subject`.
    4. Render: `updateMeta/render/resetFlipInstant` (317–345).
    5. Tương tác: flip/known (346–361), `settle/animateNav` (362–385), kéo thả pointer (386–469, ngưỡng `far`/`fast` ở 446–447), dropdown a11y (470–550), nút + phím tắt (594–610), `activate()` + khởi động (564–618).
  - Interface thật với bên ngoài: `window.SUBJECTS` = `[{id, name, src}]` (`subjects.js`, 6 dòng), mỗi `cards.js` gán `window.SUBJECT_DATA[id]` = mảng thẻ `{id, front, back}` trong đó `front/back` là HTML string; localStorage hai key như trên; các `id` DOM là interface của `check.mjs`.
- Leaks:
  - Một scope dùng chung: mọi section JS đọc/ghi trực tiếp `state` (54 tham chiếu `state.`) và `els` (63 tham chiếu `els.`) — sửa dropdown vẫn chạm được biến của drag/render; không có locality theo section dù code đã chia comment rõ.
  - Animation kit là giao ước ngầm: CSS `.card.flipped` và JS `Anim.flip` phải khớp nhau tay, chỉ có comment đầu file làm hợp đồng; `REDUCED` nằm phía JS còn xử lý reduced-motion phía CSS nằm chỗ khác.
  - Data biết presentation: `front/back` trong `cards.js` chứa sẵn markup (`<p class="q">`…), người viết thẻ phải biết HTML; nhánh lỗi của `activate()` ghi thẳng `els.front.innerHTML`, bỏ qua `render()`.
  - Thứ tự nạp là kiến thức bắt buộc của caller: `subjects.js` trước inline script (262), `populateMenu → activate → Anim.enter` lúc `load`; đổi thứ tự là vỡ âm thầm.
  - Vật lý kéo thả (ngưỡng quãng đường/vận tốc) chôn trong handler pointer (446–447) — muốn chỉnh độ nhạy phải đọc hiểu toàn bộ gesture code.
  - Key persistence rải ba nơi: `progressKey()` dùng hàm, còn `fc:last-subject` là literal hai chỗ (575, 611) — đổi scheme phải nhớ cả ba.
- Option A: giữ một file, đóng băng kit tại chỗ. Animation kit giữ nguyên CSS+JS trong
  `flashcards.html` theo luật sẵn có trong `docs/agents/ui.md` ("Không sửa khối
  ANIMATION KIT khi chỉ thêm thẻ/môn"); phần còn lại không tách file. Độ sâu giữ nguyên
  ở `Anim` (5 entry point phục vụ 6 call site), locality không tăng nhưng rủi ro bằng 0.
- Option B: tách module thật. Tách animation kit (CSS + JS) và ứng dụng
  (state/render/drag/menu) thành file riêng nạp trước script ứng dụng; giữ nguyên
  contract `subjects.js`/`SUBJECT_DATA`. Tăng locality (sửa menu không chạm drag),
  đổi lại mất tính một-file-khi-deploy, phải giữ đúng thứ tự nạp và cặp CSS/JS của kit,
  và mọi lợi ích chỉ hiện khi có caller thứ hai hoặc nhịp sửa tách rời.
- Decision: A — B thua ở trục locality/đổi-lại-rủi-ro trong bối cảnh hiện tại: file 620 dòng,
  một ngữ cảnh đọc hết được, `node check.mjs` đã phủ end-to-end 20 check (kể cả vuốt sau
  khi lật, touch scroll mặt sau, print). Việc tách hôm nay mua được rất ít locality trong
  khi phá giao ước một-file và thứ tự nạp. Deletion test: xoá `Anim` thì độ phức tạp
  (hướng vuốt, reduced-motion, nhịp vào/ra) lan ra 6 call site — kit đang earning keep,
  giữ nguyên dạng module dù nằm trong file nào.
- Trade-off: giữ nguyên nghĩa là `state`/`els` dùng chung vẫn là điểm rò lớn nhất; chấp
  nhận vì mọi sửa tương lai phải qua `check.mjs` và file còn nhỏ. Phần mất nếu sau này
  chọn B: một lần chuyển một commit (theo đúng Option B), không phải làm lại từ đầu.
- Next step: không refactor trong T-04. Chỉ mở Option B khi có trigger thật: (1) xuất hiện
  trang/caller thứ hai cần animation kit, (2) dropdown hoặc drag cần nhịp sửa độc lập dài
  hạn, hoặc (3) file vượt xa 620 dòng kèm sửa chéo section lặp lại. Khi đó đi qua
  `/pnd-sdd-plan` rồi `/pnd-sdd-execute` cho riêng quyết định đó.

## Đề xuất ưu tiên (lợi ích / rủi ro / công sức)

1. Không tách file bây giờ (lợi ích tránh: rủi ro vỡ thứ tự nạp + kit CSS/JS; công sức: 0).
   Đây là quyết định mặc định an toàn cho T-04.
2. Nếu trigger (1) xảy ra: tách animation kit thành `animation-kit.css` + phần JS
   tương ứng, giữ entry point `Anim.*` và `.card.flipped` nguyên văn (lợi ích: kit dùng
   lại được; rủi ro: thấp-trung bình vì là seam sẵn có; công sức: thấp).
3. Nếu trigger (2) xảy ra: tách dropdown thành module riêng với interface mở/đóng/chọn
   (lợi ích locality cho a11y; rủi ro: trung bình — focus/keyboard đã phủ bởi check;
   công sức: trung bình).
4. Không đề xuất tách render/state hay data loader: loader đã là seam đúng
   (adapter nạp động theo `src`), và trục thay đổi chính của repo (thêm môn/thẻ) đã
   nằm ngoài `flashcards.html` từ đầu.

## Không nên động

- Contract dữ liệu `window.SUBJECTS` / `window.SUBJECT_DATA[id]` và định dạng thẻ
  `{id, front, back}` — 205 thẻ hiện tại và quy trình thêm môn dựa vào nó.
- Hành vi ANIMATION KIT khi chỉ thêm thẻ/môn (luật repo trong `docs/agents/ui.md`).
- Scheme localStorage `fc:<id>:progress:v1` và `fc:last-subject` — tiến độ người dùng đã lưu.
- Thứ tự nạp `subjects.js` trước inline script và các `id` DOM (`#card`, `#swipe`,
  `#front`, `#back`, `#subjectList`…) — đây là interface của `check.mjs`.
- Print CSS và `prefers-reduced-motion` — đã có trong file, tách file dễ làm rơi
  khi chuyển khối.

## Risks

- Rủi ro của việc tách ở thời điểm này lớn hơn lợi ích: lỗi thứ tự nạp và lệch cặp
  CSS/JS của kit chỉ lộ ở runtime trình duyệt.
- `check.mjs` phủ tốt tương tác chính nhưng chưa thấy check riêng cho
  reduced-motion; nếu sau này tách kit, thêm check đó trước khi chuyển.

ADR: không warranted — quyết định này dễ đảo ngược (Option B làm được sau bằng một
commit chuyển), không có quyết định khó đảo nào được tạo ra ở đây.
