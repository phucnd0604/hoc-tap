# Hoc-tap

## Flashcards app

- `flashcards.html` — app chính (UI + ANIMATION KIT); `hoc-meo.html` — trang Mẹo học (render thuần, nạp `subjects.js` + `<môn>/tips.js`). `subjects.js` — registry dropdown. `<môn>/cards.js` — dữ liệu thẻ, `id` phải trùng `subjects.js`.
- Nội dung thẻ (`front`/`back`): viết đầy đủ thuật ngữ, **không viết tắt** trong câu hỏi/giải thích (trừ số hiệu văn bản như NĐ-CP, TT-BTC); mỗi thẻ kèm căn cứ (slide + điều/khoản).
- Tiến độ theo môn: `fc:<id>:progress:v1`; môn đang chọn: `fc:last-subject`.
- Thêm môn: copy `LUT/cards.js`, đổi key, thêm một dòng vào `subjects.js`; môn có mẹo thì thêm `<môn>/tips.js` (khuôn `LUT/tips.js`) và trường `tips: { src }`.
- Kiểm tra: `node check.mjs` (Chrome headless, exit 1 khi fail).
- Đổi UI: `docs/agents/ui.md` · nguồn luật: `docs/agents/legal-sources.md` · quirk tool: `docs/agents/tooling.md`.

## Scratch

- File tạm của SDD (log, dump, script dùng một lần, output test) → `.tmp/` ở root repo (đã gitignore; không commit). Khi không có bước nào chỉ định đích, `.tmp/` là đích mặc định.
- `.scratch/` giữ cho output của `check.mjs` (`.scratch/check/`) và ghi chú legacy; không commit, không deploy.
- Không để file rác ở root; `check.mjs` ghi ảnh vào `.scratch/check/`.

## Agent skills

### SDD pipeline

Repo này theo quy trình SDD qua `pnd-sdd`. Đọc `docs/agents/config.md` trước khi làm bất cứ việc gì, rồi dùng router `pnd-sdd` để xác định phase hiện tại. Phase skill chỉ chạy khi người dùng gọi.

### Issue tracker

SDD specs/tickets are GitHub Issues on `phucnd0604/hoc-tap` per `docs/agents/config.md` (labels `pnd-sdd:spec`/`pnd-sdd:ticket`); plans are drafted in `.pnd-sdd/plans/` and posted as ticket comments. The legacy local-markdown convention under `.scratch/<feature>/` is retired (its tracker doc was removed); `.scratch/` now holds only `check.mjs` output and legacy notes.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.
