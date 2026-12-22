# Review — pnd-sdd-refactor

---
Run: 2026-12-22, branch phucnd0604/pnd-sdd-refactor
Point: f1fb328 (task-named fixed point; review scope is the pnd-sdd scaffolding diff f1fb328..HEAD excluding commit 56473eb cards. Verified: git diff f1fb328..HEAD -- LUT/cards.js is byte-identical to git diff 56473eb^..56473eb -- LUT/cards.js, so scaffolding commits touch zero card content)
Spec: GitHub issue #1 [pnd-sdd-refactor] SPC-2026-12-22 (status: approved per pnd-sdd:approved label + approval comment; working draft at docs/features/pnd-sdd-refactor/spec.md)
Standards sources: AGENTS.md, README.md, docs/agents/ui.md, docs/agents/config.md, pnd-sdd-init config-template (github backend)
Reviewers: self-review, weaker than a fresh reviewer

## Standards
- Minor — docs/features/pnd-sdd-refactor/spec.md: việc giữ draft trong repo trong khi backend github quy định spec không bao giờ copy vào docs/features/ tạo rủi ro hai nguồn sự thật; đã giảm thiểu vì file tự khai là working draft và chỉ thẳng issue #1 là spec of record.
- Minor — .pnd-sdd/plans/pnd-sdd-refactor-plan.md: plan được commit nhờ ngoại lệ .gitignore thay vì gitignored như template local/github mặc định; đã ghi rõ trong config Notes và chú thích .gitignore.
- Minor — docs/features/pnd-sdd-refactor/module-boundaries.md: vị trí artifact theo chỉ đạo task thay vì đường dẫn canonical của pnd-sdd-module-design (.pnd-sdd/plans/<slug>-module.md); header của artifact ghi rõ việc này.
- Đã kiểm và không thành finding: các field config khớp template github (tracker/tracker_ref/default_branch/branch_pattern/title_format/labels/test_commands/artifact_language, spec_dir và ticket_dir rỗng, plan_dir .pnd-sdd/plans); sáu label pnd-sdd:* tồn tại trên GitHub; commit message theo conventional; luật nội dung thẻ trong AGENTS.md không bị động; .tmp/ đã gitignore từ trước.

## Spec
- Không có finding Critical hay Important. Đối chiếu từng mục: acceptance "node check.mjs exits 0" — đạt, chạy thật trên tree sạch tại HEAD (xem verify artifact); acceptance "git diff touches no card content (LUT/cards.js unchanged)" — đạt cho phạm vi scaffolding theo phép kiểm diff đồng nhất ở trên; mục gates "no tickets before approval" — đạt, tickets #2–#5 chỉ được tạo sau khi #1 mang label approved. Các mục out-of-scope được xử đúng văn bản spec: branch slug deviation ghi nhận không đổi tên giữa chừng; GLOSSARY/ADR tạo lazy, không dựng trước; module restructuring chỉ đánh giá qua pnd-sdd-module-design tại T-04, không sửa code; landing sau commit cards của item 18.
- Minor — docs/features/pnd-sdd-refactor/spec.md frontmatter vẫn mang `status: draft` trong khi spec of record #1 đã approved; đã giảm thiểu vì thân file chỉ thẳng #1, nhưng trạng thái frontmatter dễ gây đọc nhầm nếu chỉ nhìn file.

## Verdict
- Standards: 3 findings (0 Critical, 0 Important, 3 Minor) — worst: Minor (draft spec retained in repo under github backend)
- Spec: 1 finding (0 Critical, 0 Important, 1 Minor) — worst: Minor (stale draft frontmatter status in working-draft file)
- Unchecked: hành vi GUI ngoài phạm vi node check.mjs; phần bẩn ở worktree main (cards audit/.vercelignore/PPT) nằm ngoài diff này theo quyết định giữ nguyên của owner; nội dung cards của commit 56473eb bị loại khỏi phạm vi theo chỉ đạo và đã kiểm chứng bằng phép đồng nhất diff.
