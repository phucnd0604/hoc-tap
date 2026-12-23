# Học-tap — Flashcards Luật Chứng khoán & TTCK

Bộ thẻ ghi nhớ (vuốt/lật) để ôn môn Luật Chứng khoán và thị trường chứng khoán.

**Live:** https://hoc-tap-five.vercel.app/

## Tính năng

- Vuốt phải/sang trái để chuyển thẻ, chạm để lật 3D; có nút bấm và phím mũi tên cho bàn phím.
- Dropdown chọn môn; thêm môn mới bằng cách thêm folder dữ liệu.
- Đánh dấu “đã thuộc”; tiến độ lưu trong localStorage của từng trình duyệt (không đồng bộ giữa thiết bị).

## Cấu trúc

- `flashcards.html` — app chính (UI + animation kit dùng chung); `hoc-meo.html` — trang Mẹo học (nạp `subjects.js` + `<môn>/tips.js`).
- `subjects.js` — danh sách môn cho dropdown.
- `<môn>/cards.js` — dữ liệu thẻ của môn (ví dụ `LUT/cards.js`).
- `check.mjs` — harness kiểm tra bằng Chrome headless.

## Thêm môn mới

1. Copy `LUT/cards.js` sang folder mới, đổi key `window.SUBJECT_DATA["luat-ck"]` thành id mới.
2. Thêm một dòng vào `subjects.js`:

   ```js
   { id: "id-moi", name: "Tên môn", src: "folder-moi/cards.js" }
   ```

   Môn có mẹo học thì thêm `<môn>/tips.js` (khuôn `LUT/tips.js`) và trường `tips: { src: "folder-moi/tips.js" }`.

3. Mở `flashcards.html` và chọn môn trong dropdown.

## Chạy và kiểm tra

- Mở trực tiếp `flashcards.html` bằng trình duyệt, hoặc serve tĩnh bằng `python -m http.server`.
- Kiểm tra tự động: `node check.mjs` (cần Chrome/Edge; exit 1 khi có check fail).

## Phát triển theo SDD (pnd-sdd)

Repo theo quy trình SDD qua `pnd-sdd`; cấu hình ở `docs/agents/config.md` (tracker GitHub `phucnd0604/hoc-tap`, lệnh kiểm tra `node check.mjs`).

- Spec/Tickets: GitHub Issues trên repo (label `pnd-sdd:spec`/`pnd-sdd:ticket`, tiêu đề `[<slug>] SPC-<yyyy-mm-dd>: ...` / `[<slug>] T-<nn>: ...`); không copy spec vào `docs/features/`.
- Plan: soạn local ở `.pnd-sdd/plans/` (gitignore hoàn toàn, không commit) rồi đăng thành comment trên ticket; verify/review cũng chỉ lưu local, bằng chứng close trích inline trên issue.
- File tạm dùng một lần → `.tmp/` (gitignore); output của `check.mjs` vẫn ở `.scratch/check/`.

## Deploy

Vercel import repo này, framework **Other**, không build; mỗi lần push lên `main` là deploy lại. `vercel.json` rewrite `/` về `/flashcards.html`; `.vercelignore` loại tài liệu và PPT khỏi bản deploy.
