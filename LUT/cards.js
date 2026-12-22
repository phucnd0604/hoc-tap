// Dữ liệu thẻ của môn này. flashcards.html tự nạp file này khi chọn môn trong dropdown.
// Thêm thẻ: copy một object, đổi id (duy nhất trong môn), front, back.
// front/back nhận HTML đơn giản (<p>, <ul>, <li>, <strong>, <em>).
window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA["luat-ck"] = [
  {
    id: "cd1-s7-dieu-uoc-dieu-le",
    front: `<p class="q">Điều ước quốc tế mà Việt Nam ký kết và là thành viên có phải là văn bản quy phạm pháp luật không?</p>
<p class="q">Điều lệ của một doanh nghiệp có khi nào trở thành quy phạm pháp luật không?</p>`,
    back: `<p class="tag">1 · Điều ước quốc tế — KHÔNG phải văn bản quy phạm pháp luật</p>
<ul>
  <li>Không do cơ quan nhà nước ban hành theo đúng thẩm quyền, hình thức, trình tự của Luật Ban hành văn bản quy phạm pháp luật 2025 (Điều 2) và không thuộc hệ thống văn bản quy phạm pháp luật tại Điều 4.</li>
  <li>Hình thành qua ký kết nhân danh Nhà nước hoặc Chính phủ với bên nước ngoài (khoản 1 Điều 2 Luật Điều ước quốc tế 2016).</li>
  <li>Vẫn là nguồn pháp luật, áp dụng ưu tiên: khác quy định của văn bản quy phạm pháp luật thì áp dụng điều ước, trừ Hiến pháp (khoản 1 Điều 6 Luật ĐƯQT 2016) — đúng thứ tự ưu tiên ở slide 13.</li>
</ul>
<p class="tag">2 · Điều lệ doanh nghiệp — KHÔNG (thông thường)</p>
<ul>
  <li>Là văn bản nội bộ do doanh nghiệp thông qua (Điều 24 Luật Doanh nghiệp 2020), chỉ ràng buộc thành viên/cổ đông/người quản lý → thiếu tính bắt buộc chung.</li>
  <li>Cơ quan nhà nước phê duyệt/chấp thuận điều lệ không làm nó thành quy phạm pháp luật (đó là quyết định cá biệt).</li>
  <li>Ngoại lệ: điều lệ mẫu do Nhà nước ban hành kèm văn bản quy phạm pháp luật — Phụ lục I Thông tư 116/2020/TT-BTC (Điều 3) → bộ phận của Thông tư, áp dụng chung cho mọi công ty đại chúng.</li>
</ul>
<p class="src">Nguồn: slide 7, 8, 13 · Luật Ban hành văn bản quy phạm pháp luật 2025 (Điều 2, Điều 4) · Luật ĐƯQT 2016 (Điều 2, Điều 6) · Luật DN 2020 (Điều 24) · Thông tư 116/2020/TT-BTC (Điều 3)</p>`
  },
  {
    id: "cd1-s9-loai-van-ban-vbqppl",
    front: `<p class="q">Loại văn bản nào KHÔNG phải là văn bản quy phạm pháp luật?</p>
<p class="q">Chỉ thị của Thủ tướng · Quyết định của Bộ trưởng · Quyết định của Tổng Kiểm toán nhà nước · Quyết định của Chủ tịch Ủy ban nhân dân cấp tỉnh · Quyết định của Ủy ban nhân dân cấp xã</p>`,
    back: `<p class="tag">1 · Ba loại KHÔNG phải văn bản quy phạm pháp luật</p>
<ul>
  <li><strong>Chỉ thị của Thủ tướng</strong> — chỉ Quyết định của Thủ tướng là văn bản quy phạm pháp luật (khoản 6 Điều 4).</li>
  <li><strong>Quyết định của Bộ trưởng</strong> — Bộ trưởng ban hành Thông tư (khoản 8 Điều 4); quyết định của Bộ trưởng là quyết định cá biệt.</li>
  <li><strong>Quyết định của Tổng Kiểm toán nhà nước</strong> — Tổng Kiểm toán nhà nước ban hành Thông tư (khoản 8 Điều 4).</li>
</ul>
<p class="tag">2 · LÀ văn bản quy phạm pháp luật (dễ nhầm)</p>
<ul>
  <li>Quyết định của Chủ tịch Ủy ban nhân dân cấp tỉnh — khoản 12 (điểm mới 2025).</li>
  <li>Quyết định của Ủy ban nhân dân cấp xã — khoản 15; Nghị quyết Hội đồng nhân dân cấp xã — khoản 14 (xã, phường, đặc khu).</li>
  <li>Quyết định của Thủ tướng — khoản 6; Thông tư của Bộ trưởng — khoản 8.</li>
</ul>
<p class="src">Nguồn: slide 9 · Điều 2, 3, 4 Luật Ban hành văn bản quy phạm pháp luật 2025 (VBHN 54/VBHN-VPQH 2025, sau Luật 87/2025/QH15)</p>`
  },
  {
    id: "cd1-s14-he-thong-phap-luat-ck",
    front: `<p class="q">Hệ thống pháp luật về chứng khoán và thị trường chứng khoán Việt Nam gồm những văn bản nào?</p>
<p class="q">a) Luật, Nghị định, Thông tư hướng dẫn/quy định về chứng khoán và thị trường chứng khoán<br>b) Luật, Nghị định, Thông tư và các quy chế nghiệp vụ hướng dẫn<br>c) Tất cả Luật, Nghị định, Thông tư do cơ quan nhà nước có thẩm quyền ban hành</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li><strong>a đúng:</strong> hệ thống pháp luật chứng khoán & thị trường chứng khoán là các văn bản quy phạm pháp luật điều chỉnh lĩnh vực này — Luật Chứng khoán 2019, Nghị định 155/2020/NĐ-CP, Thông tư 116/2020/TT-BTC…</li>
  <li><strong>b sai:</strong> "quy chế nghiệp vụ" (Sở giao dịch chứng khoán/Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam, quy chế hướng dẫn) không phải văn bản quy phạm pháp luật, không thuộc hệ thống pháp luật; chỉ áp dụng khi pháp luật cho phép (slide 13).</li>
  <li><strong>c sai:</strong> "tất cả" Luật/Nghị định/Thông tư do cơ quan nhà nước ban hành là quá rộng — hệ thống pháp luật chứng khoán chỉ gồm văn bản điều chỉnh quan hệ chứng khoán & thị trường chứng khoán, không phải toàn bộ hệ thống pháp luật.</li>
</ul>
<p class="tag">Lưu ý (slide 12)</p>
<p>Hệ thống gồm 2 bộ phận: pháp luật chuyên ngành (Luật Chứng khoán, Nghị định, Thông tư hướng dẫn) và pháp luật có liên quan (đầu tư, doanh nghiệp, kế toán, ngân hàng…).</p>
<p class="src">Nguồn: slide 12, 13, 14, 17 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd1-s15-q1-chao-ban-ldn-lck",
    front: `<p class="q">Khi nào đợt chào bán cổ phiếu/cổ phần thuộc Luật Doanh nghiệp, khi nào thuộc Luật Chứng khoán?</p>`,
    back: `<p class="tag">Luật Chứng khoán điều chỉnh</p>
<ul>
  <li><strong>Chào bán ra công chúng</strong> (mọi tổ chức phát hành): qua phương tiện thông tin đại chúng; cho từ 100 nhà đầu tư trở lên không kể chuyên nghiệp; hoặc cho nhà đầu tư không xác định (khoản 19 Điều 4; Điều 14–19 Luật Chứng khoán).</li>
  <li><strong>Chào bán riêng lẻ / cho cổ đông hiện hữu của công ty đại chúng, công ty chứng khoán, công ty quản lý quỹ</strong> — kể cả công ty chứng khoán/công ty quản lý quỹ chưa đại chúng (Điều 31 Luật Chứng khoán; khoản 5 Điều 31 cho phát hành cho cổ đông hiện hữu).</li>
</ul>
<p class="tag">Luật Doanh nghiệp điều chỉnh</p>
<ul>
  <li>Chào bán <strong>riêng lẻ</strong> (hoặc cho cổ đông hiện hữu) của tổ chức phát hành <strong>không phải công ty đại chúng</strong> và không phải công ty chứng khoán/công ty quản lý quỹ → Điều 30 Luật Chứng khoán dẫn chiếu Luật Doanh nghiệp; Luật Doanh nghiệp Điều 123, 125.</li>
  <li>Luật Doanh nghiệp Điều 123 khoản 3: chào bán ra công chúng, chào bán của công ty đại chúng và tổ chức khác thực hiện theo pháp luật về chứng khoán.</li>
</ul>
<p class="tag">Mốc phân biệt</p>
<p>Ra công chúng → Luật Chứng khoán. Riêng lẻ → xem tổ chức phát hành: đại chúng/công ty chứng khoán/công ty quản lý quỹ → Luật Chứng khoán; còn lại → Luật Doanh nghiệp. Công ty đại chúng vẫn theo Luật Doanh nghiệp ở thủ tục nội bộ (Đại hội đồng cổ đông…).</p>
<p class="src">Nguồn: slide 15 · Luật Chứng khoán 2019 (Điều 4 khoản 19–20; Điều 14–16, 30, 31) · Luật Doanh nghiệp 2020 (Điều 123–125)</p>`
  },
  {
    id: "cd1-s15-q2-ubcknn-vbqppl",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước có thẩm quyền xây dựng và ban hành văn bản quy phạm pháp luật không? Tại sao?</p>`,
    back: `<p class="tag">Không</p>
<ul>
  <li>Ủy ban Chứng khoán Nhà nước là cơ quan thuộc Bộ Tài chính (khoản 1 Điều 9 Luật Chứng khoán), không thuộc chủ thể ban hành văn bản quy phạm pháp luật tại Điều 4 Luật Ban hành văn bản quy phạm pháp luật 2025.</li>
  <li>Nhiệm vụ: <strong>trình Bộ trưởng Bộ Tài chính</strong> ban hành hoặc để trình cấp có thẩm quyền ban hành văn bản quy phạm pháp luật về chứng khoán & thị trường chứng khoán (điểm a khoản 1 Điều 9 Luật Chứng khoán).</li>
  <li>Ủy ban Chứng khoán Nhà nước chỉ ban hành văn bản cá biệt (quyết định cấp phép, xử lý vi phạm…) và quy chế nội bộ — không phải văn bản quy phạm pháp luật.</li>
</ul>
<p class="tag">Hệ quả</p>
<p>Muốn ban hành quy phạm mới: Bộ Tài chính → Thông tư; Chính phủ → Nghị định; Quốc hội → Luật.</p>
<p class="src">Nguồn: slide 15 · Luật Chứng khoán 2019 (Điều 9) · Luật Ban hành văn bản quy phạm pháp luật 2025 (Điều 4)</p>`
  },
  {
    id: "cd1-s15-q3-ldn-ctck",
    front: `<p class="q">Công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán chịu sự điều chỉnh của Luật Doanh nghiệp như thế nào? Cho ví dụ.</p>`,
    back: `<p class="tag">Luật Doanh nghiệp điều chỉnh (tư cách doanh nghiệp)</p>
<ul>
  <li>Thành lập, điều lệ, cơ cấu tổ chức (Đại hội đồng cổ đông, Hội đồng quản trị, Ban kiểm soát/Ủy ban kiểm toán), quyền và nghĩa vụ cổ đông.</li>
  <li>Tăng/giảm vốn, chào bán cổ phần (Điều 123–125), mua lại cổ phần, hợp nhất/sáp nhập, giải thể.</li>
</ul>
<p class="tag">Luật Chứng khoán điều chỉnh (chuyên ngành)</p>
<ul>
  <li>Giấy phép thành lập và hoạt động, vốn pháp định, nghiệp vụ, nhân sự có chứng chỉ, giới hạn đầu tư, báo cáo, quản trị công ty đại chúng.</li>
</ul>
<p class="tag">Ví dụ</p>
<ul>
  <li>Công ty chứng khoán (công ty cổ phần) phát hành cho cổ đông hiện hữu: thủ tục Đại hội đồng cổ đông theo Luật Doanh nghiệp (Điều 124); điều kiện chào bán theo Luật Chứng khoán — kể cả khi chưa đại chúng (khoản 5 Điều 31).</li>
  <li>Sáp nhập công ty chứng khoán: trình tự theo Luật Doanh nghiệp + phải được Ủy ban Chứng khoán Nhà nước chấp thuận theo Luật Chứng khoán.</li>
  <li>Công ty chứng khoán/công ty quản lý quỹ là công ty cổ phần hoặc công ty trách nhiệm hữu hạn: Luật Doanh nghiệp quy định loại hình, điều lệ; Luật Chứng khoán Điều 74 quy định điều kiện cổ đông/thành viên góp vốn.</li>
</ul>
<p class="src">Nguồn: slide 15 · Luật Doanh nghiệp 2020 (Điều 123–125) · Luật Chứng khoán 2019 (Điều 9, 31, 74)</p>`
  },
  {
    id: "cd1-s16-van-de-moi-lien-bo",
    front: `<p class="q">Vấn đề mới phát sinh trên thị trường chứng khoán cần quy định nhưng liên quan đến nhiệm vụ, quyền hạn, phạm vi quản lý nhà nước của từ hai Bộ trở lên — ban hành loại văn bản quy phạm pháp luật nào?</p>`,
    back: `<p class="tag">Đáp án: Thông tư liên tịch</p>
<ul>
  <li>Ban hành giữa các Bộ trưởng, Thủ trưởng cơ quan ngang Bộ có liên quan (khoản 9 Điều 4 Luật Ban hành văn bản quy phạm pháp luật 2025).</li>
  <li>Dùng khi nội dung quy định liên quan đến chức năng, nhiệm vụ, quyền hạn, phạm vi quản lý của từ hai cơ quan trở lên → bảo đảm thống nhất, tránh chồng chéo.</li>
</ul>
<p class="tag">Lưu ý</p>
<ul>
  <li>Nếu vấn đề vượt thẩm quyền của các Bộ (đặt ra quyền, nghĩa vụ mới hoặc chính sách mới) → trình Chính phủ ban hành Nghị định; cao hơn là Luật/Nghị quyết của Quốc hội.</li>
  <li>Thông tư liên tịch không thay thế Nghị định khi cần quy định vượt phạm vi thẩm quyền cấp Bộ.</li>
</ul>
<p class="src">Nguồn: slide 16 · Luật Ban hành văn bản quy phạm pháp luật 2025 (khoản 9 Điều 4; Điều 2, 3)</p>`
  },
  {
    id: "cd1-s28-bien-phap-an-ninh-ttck",
    front: `<p class="q">Biện pháp bảo đảm an ninh, an toàn thị trường chứng khoán KHÔNG bao gồm:</p>
<p class="q">a) Hủy bỏ đợt chào bán chứng khoán ra công chúng<br>b) Cấm đảm nhiệm chức vụ tại công ty chứng khoán<br>c) Ứng phó, khắc phục sự cố, sự kiện, biến động ảnh hưởng đến an toàn, ổn định và tính toàn vẹn của thị trường chứng khoán<br>d) Tạm ngừng, đình chỉ giao dịch đối với một hoặc một số chứng khoán niêm yết, đăng ký giao dịch</p>`,
    back: `<p class="tag">Đáp án: a — Hủy bỏ đợt chào bán chứng khoán ra công chúng</p>
<ul>
  <li>Điều 7 Luật Chứng khoán 2019 liệt kê 7 nhóm biện pháp: (1) giám sát an ninh, an toàn thị trường chứng khoán; (2) ứng phó, khắc phục sự cố, biến động; (3) tạm ngừng, đình chỉ giao dịch một hoặc một số chứng khoán niêm yết/đăng ký giao dịch; (4) tạm ngừng, đình chỉ/khôi phục hoạt động giao dịch của Sở giao dịch chứng khoán Việt Nam và công ty con; (5) tạm ngừng, đình chỉ/khôi phục hoạt động đăng ký, lưu ký, bù trừ, thanh toán của Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam; (6) cấm đảm nhiệm chức vụ/cấm hoạt động chứng khoán có thời hạn hoặc vĩnh viễn; (7) phong tỏa tài khoản chứng khoán, yêu cầu phong tỏa tài khoản tiền.</li>
</ul>
<p class="tag">Vì sao a sai</p>
<p>Đình chỉ (Điều 27) và hủy bỏ (Điều 28) đợt chào bán ra công chúng là biện pháp xử lý đối với đợt chào bán — không nằm trong Điều 7.</p>
<p class="src">Nguồn: slide 26–28 · Luật Chứng khoán 2019 (Điều 7, 27, 28)</p>`
  },
  {
    id: "cd1-s31-thao-tung-ttck",
    front: `<p class="q">Phát biểu nào mô tả một hành vi có thể cấu thành thao túng thị trường chứng khoán theo định nghĩa hiện hành tại khoản 49 Điều 4 Luật Chứng khoán?</p>
<p class="q">A. Giao dịch khối lượng lớn trong một phiên, dù là chuyển nhượng thực sự và không có mục đích tạo cung cầu giả tạo<br>B. Đặt lệnh mua và bán cùng loại chứng khoán trong ngày, không dẫn đến chuyển nhượng thực sự quyền sở hữu hoặc quyền sở hữu chỉ luân chuyển trong nhóm, nhằm tạo giá hoặc cung cầu giả tạo<br>C. Chậm công bố thông tin<br>D. Bán khối lượng lớn chứng khoán khi giá giảm sâu, không có hành vi tạo cung cầu giả tạo</p>`,
    back: `<p class="tag">Đáp án: B</p>
<p>Luật 56/2024/QH15 bổ sung định nghĩa thao túng tại khoản 49 Điều 4 Luật Chứng khoán. Điểm b nêu hành vi đặt lệnh mua và bán cùng loại chứng khoán trong cùng ngày mà không dẫn đến chuyển nhượng thực sự quyền sở hữu, hoặc quyền sở hữu chỉ luân chuyển giữa các thành viên trong nhóm, nhằm tạo giá hoặc cung cầu giả tạo.</p>
<p class="tag">Vì sao các đáp án khác không tự thân là thao túng</p>
<ul>
  <li><strong>A.</strong> Giao dịch khối lượng lớn có thể là giao dịch thực; khối lượng lớn một mình không đủ kết luận thao túng.</li>
  <li><strong>C.</strong> Chậm công bố thông tin vi phạm nghĩa vụ công bố thông tin, nhưng không đồng nhất với hành vi thao túng.</li>
  <li><strong>D.</strong> Bán chứng khoán khi giá giảm không tự thân là thao túng nếu không có hành vi và mục đích tạo cung cầu hoặc giá giả tạo.</li>
</ul>
<p class="src">Nguồn: slide 29–31, 52 (slide 52 trùng slide 31) · Luật Chứng khoán 2019, đã sửa đổi bởi Luật 56/2024/QH15 (khoản 49 Điều 4; khoản 3 Điều 12)</p>`
  },
  {
    id: "cd1-s34-dang-ky-chao-ban-cong-khai",
    front: `<p class="q">Tổ chức phát hành phải nộp hồ sơ đăng ký chào bán chứng khoán ra công chúng với Ủy ban Chứng khoán Nhà nước trong trường hợp nào?</p>
<p class="q">A. Chào bán cổ phiếu cho từ 100 nhà đầu tư trở lên, không kể nhà đầu tư chứng khoán chuyên nghiệp<br>B. Chào bán ra công chúng để chuyển doanh nghiệp nhà nước thành công ty cổ phần<br>C. Công ty đại chúng chào bán riêng lẻ cho dưới 100 nhà đầu tư (không kể chuyên nghiệp)<br>D. Công ty đại chúng chào bán riêng lẻ cho nhà đầu tư chứng khoán chuyên nghiệp</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
  <li>A là <strong>chào bán ra công chúng</strong> (chào bán cho từ 100 nhà đầu tư trở lên, không kể chuyên nghiệp — khoản 19 Điều 4 Luật Chứng khoán) → phải nộp hồ sơ đăng ký với Ủy ban Chứng khoán Nhà nước (Điều 16 Luật Chứng khoán).</li>
  <li><strong>B sai:</strong> chào bán cổ phiếu ra công chúng để chuyển DNNN, công ty trách nhiệm hữu hạn MTV 100% vốn DNNN, đơn vị sự nghiệp công lập thành công ty cổ phần <strong>không phải đăng ký</strong> (điểm c khoản 2 Điều 16 Luật Chứng khoán).</li>
  <li><strong>C, D sai:</strong> là chào bán riêng lẻ (khoản 20 Điều 4) — công ty đại chúng thực hiện theo Điều 31 Luật Chứng khoán, không phải “đăng ký chào bán ra công chúng”.</li>
</ul>
<p class="src">Nguồn: slide 34 · Luật Chứng khoán 2019 (Điều 4 khoản 19–20; Điều 16, 31)</p>`
  },
  {
    id: "cd1-s38-chi-nhanh-nuoc-ngoai",
    front: `<p class="q">Công ty chứng khoán nước ngoài được lập bao nhiêu chi nhánh tại Việt Nam?</p>`,
    back: `<p class="tag">Đáp án: 01 chi nhánh</p>
<ul>
  <li><strong>Khoản 3 Điều 76 Luật Chứng khoán 2019:</strong> công ty chứng khoán, công ty quản lý quỹ nước ngoài chỉ được lập <strong>01 chi nhánh</strong> tại Việt Nam.</li>
  <li>Điều kiện (khoản 1 Điều 76): đáp ứng khoản 2 Điều 77 và chưa thành lập/góp vốn vào công ty chứng khoán, công ty quản lý quỹ tại Việt Nam do công ty nước ngoài sở hữu trên 49% vốn điều lệ; vốn cấp cho chi nhánh theo khoản 1 Điều 74; bảo đảm cơ sở vật chất và nhân sự theo khoản 4–5 Điều 74.</li>
</ul>
<p class="src">Nguồn: slide 38 · Luật Chứng khoán 2019 (Điều 76 khoản 3; Điều 74, 77)</p>`
  },
  {
    id: "cd1-s39-nghiep-vu-chi-nhanh-nn",
    front: `<p class="q">Chi nhánh công ty chứng khoán nước ngoài tại Việt Nam được thực hiện nghiệp vụ nào sau đây?</p>
<p class="q">a. Tư vấn đầu tư chứng khoán<br>b. Tự doanh chứng khoán<br>c. Bảo lãnh phát hành chứng khoán<br>d. Môi giới chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a — Tư vấn đầu tư chứng khoán</p>
<ul>
  <li><strong>Khoản 7 Điều 86 Luật Chứng khoán 2019:</strong> chi nhánh công ty chứng khoán nước ngoài tại Việt Nam <strong>chỉ được thực hiện nghiệp vụ tư vấn đầu tư chứng khoán</strong>.</li>
  <li>Nghĩa là <strong>không được</strong> tự doanh, bảo lãnh phát hành, môi giới chứng khoán tại Việt Nam.</li>
  <li>Đối chiếu: chi nhánh công ty quản lý quỹ nước ngoài chỉ được cung cấp dịch vụ quản lý tài sản cho vốn huy động tại nước ngoài (cùng khoản 7 Điều 86).</li>
</ul>
<p class="src">Nguồn: slide 39 · Luật Chứng khoán 2019 (khoản 7 Điều 86; Điều 76)</p>`
  },
  {
    id: "cd1-s41-nghia-vu-chi-nhanh-nn",
    front: `<p class="q">Nghĩa vụ nào KHÔNG phải nghĩa vụ của chi nhánh công ty chứng khoán nước ngoài tại Việt Nam?</p>
<p class="q">a. Bảo đảm có tối thiểu 05 nhân viên có chứng chỉ hành nghề chứng khoán tại mỗi bộ phận trong các nghiệp vụ tại chi nhánh<br>b. Đăng ký thành lập và hoạt động tại Cơ quan đăng ký kinh doanh<br>c. Ký hợp đồng bằng văn bản với khách hàng khi cung cấp dịch vụ môi giới cho khách hàng<br>d. Thu thập thông tin về tình hình tài chính, khả năng chấp nhận rủi ro của khách hàng trước khi mở tài khoản giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li><strong>a sai:</strong> Luật Chứng khoán 2019 (khoản 5 Điều 74, áp dụng cho chi nhánh qua điểm c khoản 1 Điều 76) chỉ yêu cầu <strong>tối thiểu 03 nhân viên có chứng chỉ hành nghề chứng khoán cho mỗi nghiệp vụ</strong> + 01 nhân viên kiểm soát tuân thủ — không phải 05 nhân viên tại mỗi bộ phận.</li>
  <li><strong>b đúng:</strong> chi nhánh phải đăng ký kinh doanh tại Cơ quan đăng ký kinh doanh (khoản 1 Điều 71).</li>
  <li><strong>c đúng:</strong> ký hợp đồng bằng văn bản với khách hàng khi cung cấp dịch vụ (khoản 4 Điều 89).</li>
  <li><strong>d đúng:</strong> thu thập thông tin về tình hình tài chính, mục tiêu đầu tư, khả năng chấp nhận rủi ro của khách hàng (khoản 6 Điều 89).</li>
</ul>
<p class="src">Nguồn: slide 41 · Luật Chứng khoán 2019 (khoản 1 Điều 71; khoản 5 Điều 74; khoản 1 Điều 76; khoản 4 và 6 Điều 89)</p>`
  },
  {
    id: "cd1-s46-co-quan-quan-ly-nha-nuoc",
    front: `<p class="q">Cơ quan nào sau đây là cơ quan quản lý nhà nước về chứng khoán và thị trường chứng khoán tại Việt Nam?</p>
<p class="q">a) Chính phủ<br>b) Bộ Tài chính<br>c) Ủy ban Chứng khoán Nhà nước<br>d) Sở giao dịch chứng khoán<br>e) Ủy ban nhân dân các cấp</p>`,
    back: `<p class="tag">Đáp án: a, b, c, e</p>
<ul>
  <li><strong>a — Chính phủ:</strong> thống nhất quản lý nhà nước về chứng khoán và thị trường chứng khoán (khoản 1 Điều 8).</li>
  <li><strong>b — Bộ Tài chính:</strong> chịu trách nhiệm trước Chính phủ thực hiện quản lý nhà nước về chứng khoán và thị trường chứng khoán (khoản 2 Điều 8).</li>
  <li><strong>c — Ủy ban Chứng khoán Nhà nước:</strong> cơ quan thuộc Bộ Tài chính, tham mưu giúp Bộ trưởng Bộ Tài chính quản lý nhà nước về chứng khoán và thị trường chứng khoán (khoản 1 Điều 9).</li>
  <li><strong>e — Ủy ban nhân dân các cấp:</strong> quản lý nhà nước về chứng khoán và thị trường chứng khoán tại địa phương (khoản 4 Điều 8).</li>
  <li><strong>d sai:</strong> Sở giao dịch chứng khoán là pháp nhân tổ chức, vận hành thị trường giao dịch chứng khoán — đối tượng được quản lý, không phải cơ quan quản lý nhà nước.</li>
</ul>
<p class="src">Nguồn: slide 46 · Luật Chứng khoán 2019 (Điều 8, Điều 9)</p>`
  },
  {
    id: "cd1-s47-pham-vi-luat-chung-khoan",
    front: `<p class="q">Nội dung nào sau đây thuộc phạm vi điều chỉnh của Luật Chứng khoán?</p>
<p class="q">a) Thành lập, tổ chức và hoạt động của công ty đại chúng<br>b) Tất cả hoạt động chào bán, phát hành chứng khoán của doanh nghiệp<br>c) Chào bán chứng khoán ra công chúng và chào bán, phát hành của công ty đại chúng</p>`,
    back: `<p class="tag">Đáp án: c</p>
<ul>
  <li><strong>c đúng:</strong> chào bán chứng khoán ra công chúng và chào bán, phát hành chứng khoán của công ty đại chúng là các hoạt động thuộc phạm vi điều chỉnh của Luật Chứng khoán (Chương II, từ Điều 13 đến Điều 31); Điều 1 hiện hành quy định Luật điều chỉnh các hoạt động về chứng khoán và thị trường chứng khoán.</li>
  <li><strong>a sai:</strong> việc thành lập, tổ chức và hoạt động của doanh nghiệp (kể cả công ty đại chúng) do Luật Doanh nghiệp điều chỉnh; Luật Chứng khoán chỉ điều chỉnh các nội dung chuyên ngành về công ty đại chúng (điều kiện trở thành, đăng ký, quyền và nghĩa vụ, quản trị công ty đại chúng).</li>
  <li><strong>b sai:</strong> không phải “tất cả” — chào bán riêng lẻ của tổ chức phát hành không phải công ty đại chúng thực hiện theo Luật Doanh nghiệp (Điều 30 Luật Chứng khoán dẫn chiếu).</li>
</ul>
<p class="src">Nguồn: slide 47 · Luật Chứng khoán 2019 (Điều 1; Điều 30)</p>`
  },
  {
    id: "cd1-s48-chung-khoan-khong-bao-gom",
    front: `<p class="q">Theo Luật Chứng khoán 2019, chứng khoán KHÔNG bao gồm loại nào sau đây?</p><p class="q">1. Chứng khoán phái sinh<br>2. Chứng chỉ lưu ký<br>3. Chứng quyền có bảo đảm<br>4. Tín phiếu, hối phiếu</p>`,
    back: `<p class="tag">Đáp án: 4 — Tín phiếu, hối phiếu</p><ul><li>Khoản 1 Điều 4 Luật Chứng khoán 2019 liệt kê chứng khoán gồm: cổ phiếu, trái phiếu, chứng chỉ quỹ; chứng quyền, chứng quyền có bảo đảm, quyền mua cổ phần, chứng chỉ lưu ký; chứng khoán phái sinh; các loại khác do Chính phủ quy định.</li><li>Hối phiếu là công cụ chuyển nhượng (theo pháp luật về các công cụ chuyển nhượng), không phải chứng khoán; khoản 1 Điều 4 Luật Chứng khoán 2019 không liệt kê tín phiếu trong danh mục chứng khoán.</li></ul><p class="src">Nguồn: slide 48 · Luật Chứng khoán 2019 (khoản 1 Điều 4)</p>`
  },
  {
    id: "cd1-s49-chung-khoan-phai-sinh",
    front: `<p class="q">Theo pháp luật chứng khoán và thị trường chứng khoán, loại chứng khoán nào sau đây là chứng khoán phái sinh?</p><p class="q">A. Hợp đồng tương lai, hợp đồng quyền chọn<br>B. Quyền mua cổ phần<br>C. Chứng quyền<br>D. Tất cả các phương án đều đúng</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li>Khoản 9 Điều 4 Luật Chứng khoán 2019: chứng khoán phái sinh là công cụ tài chính dưới dạng hợp đồng, bao gồm hợp đồng quyền chọn, hợp đồng tương lai, hợp đồng kỳ hạn.</li><li>Quyền mua cổ phần và chứng quyền là các loại chứng khoán khác (điểm b khoản 1 Điều 4), không phải chứng khoán phái sinh.</li><li>D sai vì B và C không phải chứng khoán phái sinh.</li></ul><p class="src">Nguồn: slide 49 · Luật Chứng khoán 2019 (khoản 9 Điều 4)</p>`
  },
  {
    id: "cd1-s50-dinh-chi-giao-dich",
    front: `<p class="q">Theo Luật Chứng khoán hiện hành, Sở giao dịch chứng khoán Việt Nam và Ủy ban Chứng khoán Nhà nước đình chỉ giao dịch chứng khoán trong trường hợp nào?</p><p class="q">A. Sở giao dịch chứng khoán Việt Nam đình chỉ khi tổ chức niêm yết, tổ chức đăng ký giao dịch không có biện pháp khắc phục nguyên nhân khiến chứng khoán vào diện cảnh báo, kiểm soát, hạn chế giao dịch<br>B. Sở giao dịch chứng khoán Việt Nam đình chỉ khi giá hoặc khối lượng giao dịch biến động bất thường<br>C. Ủy ban Chứng khoán Nhà nước đình chỉ giao dịch cổ phiếu bất kỳ khi nhà đầu tư nước ngoài vượt tỷ lệ sở hữu<br>D. Sở giao dịch chứng khoán Việt Nam và Ủy ban Chứng khoán Nhà nước không có quyền đình chỉ giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: A và B</p><ul><li><strong>Sở giao dịch chứng khoán Việt Nam:</strong> có quyền tạm ngừng, đình chỉ giao dịch đối với một hoặc một số chứng khoán khi giá hoặc khối lượng giao dịch biến động bất thường; tổ chức niêm yết, tổ chức đăng ký giao dịch không khắc phục nguyên nhân khiến chứng khoán bị đưa vào diện cảnh báo, kiểm soát, hạn chế giao dịch; hoặc khi cần bảo vệ quyền, lợi ích hợp pháp của nhà đầu tư và bảo đảm ổn định, an toàn thị trường (điểm d khoản 1 Điều 46 Luật Chứng khoán).</li><li><strong>Ủy ban Chứng khoán Nhà nước:</strong> có thẩm quyền tạm ngừng, đình chỉ một phần hoặc toàn bộ hoạt động giao dịch của Sở giao dịch chứng khoán Việt Nam và công ty con trong các trường hợp tại Điều 49 Luật Chứng khoán; không phải đình chỉ giao dịch một mã chứng khoán vì lý do nhà đầu tư nước ngoài vượt tỷ lệ sở hữu.</li><li><strong>Lưu ý về slide 50:</strong> slide nêu đúng căn cứ A nhưng quy thuộc thẩm quyền cho Ủy ban Chứng khoán Nhà nước; theo Điều 46 hiện hành, đây là thẩm quyền của Sở giao dịch chứng khoán Việt Nam.</li></ul><p class="src">Nguồn: slide 50 (ghi chú theo luật hiện hành) · Luật Chứng khoán 2019, đã sửa đổi bởi Luật 56/2024/QH15 (điểm d khoản 1 Điều 46; Điều 49)</p>`
  },
  {
    id: "cd1-s51-trinh-tu-thanh-lap-ctck",
    front: `<p class="q">Theo Luật Chứng khoán 2019, để thành lập công ty chứng khoán, thủ tục nào đúng?</p><p class="q">A. Đăng ký doanh nghiệp tại cơ quan đăng ký kinh doanh trước, sau đó nộp hồ sơ đề nghị Ủy ban Chứng khoán Nhà nước cấp Giấy phép thành lập và hoạt động<br>B. Nộp hồ sơ đề nghị Ủy ban Chứng khoán Nhà nước cấp Giấy phép thành lập và hoạt động trước, sau đó thực hiện đăng ký doanh nghiệp tại cơ quan đăng ký kinh doanh<br>C. Giấy chứng nhận của Ủy ban Chứng khoán Nhà nước đồng thời là Giấy chứng nhận đăng ký doanh nghiệp nên không cần đăng ký doanh nghiệp<br>D. Không bắt buộc phải thực hiện cả hai thủ tục</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li>Khoản 1 Điều 71 Luật Chứng khoán 2019: sau khi được cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán, công ty chứng khoán phải đăng ký doanh nghiệp theo quy định của Luật Doanh nghiệp.</li><li>A sai thứ tự; C sai vì giấy phép của Ủy ban Chứng khoán Nhà nước không thay thế đăng ký doanh nghiệp; D sai vì bắt buộc cả hai thủ tục.</li></ul><p class="src">Nguồn: slide 51 · Luật Chứng khoán 2019 (khoản 1 Điều 71)</p>`
  },
  {
    id: "cd1-s53-co-dong-lon",
    front: `<p class="q">Cổ đông lớn là người sở hữu cổ phiếu có quyền biểu quyết của công ty đại chúng:</p><p class="q">A. Từ 5% trở lên<br>B. Từ 5% trở lên và nắm giữ liên tục ít nhất 6 tháng tại một công ty đại chúng<br>C. Từ 10% trở lên<br>D. Từ 15% trở lên</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li>Khoản 18 Điều 4 Luật Chứng khoán 2019: cổ đông lớn là cổ đông sở hữu từ 5% trở lên số cổ phiếu có quyền biểu quyết của một tổ chức phát hành.</li><li>B sai vì luật không yêu cầu thời gian nắm giữ 6 tháng; C, D sai mức tỷ lệ.</li></ul><p class="src">Nguồn: slide 53 · Luật Chứng khoán 2019 (khoản 18 Điều 4)</p>`
  },
  {
    id: "cd1-s54-sgdc-to-chuc-thi-truong",
    front: `<p class="q">Theo quy định hiện hành, Sở Giao dịch Chứng khoán tổ chức thị trường giao dịch cho loại chứng khoán nào sau đây?</p>
<p class="q">A. Tín phiếu kho bạc<br>B. Hợp đồng bảo hiểm<br>C. Cổ phiếu của công ty cổ phần chưa đại chúng<br>D. Chứng quyền có bảo đảm</p>`,
    back: `<p class="tag">Đáp án: D</p>
<ul>
  <li>Khoản 1 Điều 42 Luật Chứng khoán 2019: Sở Giao dịch Chứng khoán Việt Nam và công ty con tổ chức thị trường cho chứng khoán đủ điều kiện niêm yết; chứng khoán của doanh nghiệp nhà nước chuyển đổi thành công ty cổ phần; chứng khoán của doanh nghiệp khác chưa đủ điều kiện niêm yết; chứng khoán của doanh nghiệp khởi nghiệp sáng tạo; chứng khoán phái sinh và loại khác theo quy định của Chính phủ.</li>
  <li>Chứng quyền có bảo đảm là chứng khoán được niêm yết, đăng ký giao dịch trên Sở Giao dịch Chứng khoán.</li>
  <li>Tín phiếu kho bạc, hợp đồng bảo hiểm, cổ phiếu của công ty cổ phần chưa đại chúng không thuộc phạm vi tổ chức thị trường nêu trên.</li>
</ul>
<p class="src">Nguồn: slide 54 · Luật Chứng khoán 2019 (khoản 1 Điều 42)</p>`
  },
  {
    id: "cd1-s55-phuong-an-su-dung-von",
    front: `<p class="q">Theo Luật Chứng khoán 2019 (sửa đổi bởi Luật số 56/2024/QH15), tổ chức chào bán chứng khoán ra công chúng phải có phương án sử dụng vốn thu được từ đợt chào bán:</p>
<p class="q">A. Được phê duyệt và thông qua bởi Hội đồng quản trị<br>B. Thuộc thẩm quyền của Ban Giám đốc/Ban Điều hành<br>C. Được Đại hội đồng cổ đông thông qua<br>D. Được Ủy ban Chứng khoán Nhà nước phê duyệt phương án</p>`,
    back: `<p class="tag">Đáp án: C</p>
<ul>
  <li>Điểm c khoản 1 Điều 15 Luật Chứng khoán 2019: điều kiện chào bán cổ phiếu lần đầu ra công chúng gồm có phương án phát hành và phương án sử dụng vốn thu được từ đợt chào bán cổ phiếu được Đại hội đồng cổ đông thông qua.</li>
  <li>A, B sai thẩm quyền; D sai vì Ủy ban Chứng khoán Nhà nước không phê duyệt phương án sử dụng vốn.</li>
</ul>
<p class="src">Nguồn: slide 55 · Luật Chứng khoán 2019 (điểm c khoản 1 Điều 15; Luật số 56/2024/QH15)</p>`
  },
  {
    id: "cd1-s56-cong-bo-thong-tin-bat-thuong",
    front: `<p class="q">Công ty đại chúng có trách nhiệm công bố thông tin bất thường trong thời hạn:</p>
<p class="q">A. 12 giờ<br>B. 24 giờ<br>C. 36 giờ<br>D. 48 giờ</p>`,
    back: `<p class="tag">Đáp án: B — 24 giờ</p>
<ul>
  <li>Theo Thông tư 96/2020/TT-BTC, công ty đại chúng phải công bố các sự kiện bất thường thuộc danh mục quy định trong thời hạn 24 giờ kể từ khi xảy ra sự kiện.</li>
  <li>Không phải mọi sự kiện trọng yếu đều có cùng thời hạn; một số nghĩa vụ công bố thông tin có thời hạn riêng được quy định cụ thể tại Thông tư 96/2020/TT-BTC. Thẻ này hỏi mốc chung của sự kiện bất thường.</li>
</ul>
<p class="src">Nguồn: slide 56 · Thông tư 96/2020/TT-BTC (Điều 11)</p>`
  },
  {
    id: "cd1-s57-to-chuc-kinh-doanh-chung-khoan",
    front: `<p class="q">Tổ chức nào dưới đây không thuộc hệ thống các tổ chức kinh doanh chứng khoán?</p>
<p class="q">A. Công ty chứng khoán<br>B. Công ty quản lý quỹ đầu tư chứng khoán<br>C. Quỹ đầu tư chứng khoán<br>D. Ngân hàng thương mại</p>`,
    back: `<p class="tag">Đáp án: C — Quỹ đầu tư chứng khoán</p>
<ul>
  <li>Quỹ đầu tư chứng khoán không phải tổ chức kinh doanh chứng khoán: quỹ là tài sản đầu tư do công ty quản lý quỹ quản lý, không trực tiếp thực hiện nghiệp vụ kinh doanh chứng khoán.</li>
  <li>Công ty chứng khoán và công ty quản lý quỹ đầu tư chứng khoán là các tổ chức kinh doanh chứng khoán (Chương VI Luật Chứng khoán 2019).</li>
  <li>Lưu ý: ngân hàng thương mại không thuộc nhóm công ty kinh doanh chứng khoán chuyên ngành, nhưng tham gia thị trường với tư cách thành viên lưu ký, thành viên giao dịch đặc biệt, ngân hàng thanh toán.</li>
</ul>
<p class="src">Nguồn: slide 57 · Luật Chứng khoán 2019 (Chương VI; Điều 47, Điều 56)</p>`
  },
  {
    id: "cd1-s58-thanh-vien-luu-ky",
    front: `<p class="q">Tổ chức nào là thành viên lưu ký của Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam?</p>
<p class="q">1. Các công ty đại chúng niêm yết<br>2. Công ty chứng khoán và ngân hàng thương mại được Ủy ban Chứng khoán Nhà nước cấp Giấy chứng nhận đăng ký hoạt động lưu ký chứng khoán và được Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam chấp thuận<br>3. Chỉ công ty chứng khoán<br>4. Nhà đầu tư</p>`,
    back: `<p class="tag">Đáp án: 2</p>
<ul>
  <li>Khoản 1 Điều 56 Luật Chứng khoán 2019: thành viên lưu ký là công ty chứng khoán, ngân hàng thương mại, chi nhánh ngân hàng nước ngoài được Ủy ban Chứng khoán Nhà nước cấp Giấy chứng nhận đăng ký hoạt động lưu ký chứng khoán và được Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam chấp thuận trở thành thành viên lưu ký.</li>
  <li>1 sai (công ty đại chúng niêm yết không phải thành viên lưu ký); 3 sai (không chỉ công ty chứng khoán); 4 sai (nhà đầu tư không phải thành viên lưu ký).</li>
</ul>
<p class="src">Nguồn: slide 58 · Luật Chứng khoán 2019 (khoản 1 Điều 56)</p>`
  },
  {
    id: "cd1-s59-thanh-tra-ubcknn",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước có quyền gì trong thanh tra, kiểm tra tổ chức kinh doanh chứng khoán?</p>
<p class="q">A. Quyết định khởi tố hình sự<br>B. Kiểm tra công tác bảo vệ bí mật nhà nước liên quan đến hoạt động của tổ chức kinh doanh chứng khoán<br>C. Truy thu thuế<br>D. Yêu cầu tổ chức, cá nhân đến làm việc liên quan đến nội dung thanh tra, kiểm tra</p>`,
    back: `<p class="tag">Đáp án: D</p>
<ul>
  <li>Trong thanh tra, kiểm tra, Ủy ban Chứng khoán Nhà nước có quyền yêu cầu tổ chức, cá nhân cung cấp thông tin, tài liệu và đến làm việc theo nội dung thanh tra, kiểm tra (Điều 9 Luật Chứng khoán 2019 và pháp luật về thanh tra).</li>
  <li>A sai: quyết định khởi tố hình sự thuộc cơ quan điều tra, viện kiểm sát; B sai: không phải quyền thanh tra chứng khoán; C sai: truy thu thuế thuộc cơ quan thuế.</li>
</ul>
<p class="src">Nguồn: slide 59 · Luật Chứng khoán 2019 (Điều 9)</p>`
  },
  {
    id: "cd1-s60-hanh-vi-phu-hop",
    front: `<p class="q">Hành vi nào sau đây là phù hợp với quy định của pháp luật chứng khoán?</p>
<p class="q">A. Sử dụng thông tin nội bộ để mua bán chứng khoán<br>B. Gọi điện thoại yêu cầu công ty chứng khoán nơi mình mở tài khoản để đặt lệnh mua chứng khoán<br>C. Nhà đầu tư trực tiếp ký hợp đồng với nhân viên có chứng chỉ hành nghề của công ty chứng khoán để ủy thác việc mua bán chứng khoán<br>D. Công ty chứng khoán nhận ủy quyền của khách hàng thực hiện chuyển tiền nội bộ giữa các tài khoản của các khách hàng trong công ty chứng khoán</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
  <li>Đặt lệnh mua chứng khoán qua điện thoại với công ty chứng khoán nơi mở tài khoản là giao dịch thông thường, phù hợp quy định (công ty chứng khoán phải ghi âm, lưu trữ theo quy chế).</li>
  <li>A sai: sử dụng thông tin nội bộ để mua bán chứng khoán là hành vi bị nghiêm cấm (khoản 2 Điều 12 Luật Chứng khoán 2019).</li>
  <li>C sai: hợp đồng cung cấp dịch vụ phải ký với công ty chứng khoán, không ký với nhân viên (khoản 4 Điều 89 Luật Chứng khoán 2019); nhân viên không được nhận ủy thác mua bán chứng khoán của khách hàng.</li>
  <li>D sai: công ty chứng khoán chỉ được sử dụng tài khoản, tài sản của khách hàng khi được khách hàng ủy thác đúng quy định; tự chuyển tiền giữa tài khoản các khách hàng là trái quy định (khoản 5 Điều 12 Luật Chứng khoán 2019).</li>
</ul>
<p class="src">Nguồn: slide 60 · Luật Chứng khoán 2019 (Điều 12, Điều 89)</p>`
  },
  {
    id: "cd1-s61-sgdc-viet-nam",
    front: `<p class="q">Sở Giao dịch Chứng khoán Việt Nam là:</p>
<p class="q">A. Doanh nghiệp tư nhân<br>B. Công ty cổ phần<br>C. Nhà nước nắm giữ trên 50% vốn điều lệ<br>D. Cơ quan quản lý nhà nước về tổ chức thị trường giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: C</p>
<ul>
  <li>Khoản 1 Điều 43 Luật Chứng khoán 2019: Sở Giao dịch Chứng khoán Việt Nam là doanh nghiệp được thành lập và hoạt động theo Luật Chứng khoán và Luật Doanh nghiệp, do Nhà nước nắm giữ trên 50% vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết.</li>
  <li>A sai; B chưa đủ vì hình thức doanh nghiệp do Thủ tướng Chính phủ quyết định; D sai vì Sở Giao dịch Chứng khoán không phải cơ quan quản lý nhà nước mà chịu sự quản lý, giám sát của Ủy ban Chứng khoán Nhà nước.</li>
</ul>
<p class="src">Nguồn: slide 61 · Luật Chứng khoán 2019 (khoản 1 Điều 43)</p>`
  },
  {
    id: "cd1-s62-thanh-vien-giao-dich",
    front: `<p class="q">Thành viên giao dịch trên Sở Giao dịch Chứng khoán bao gồm:</p>
<p class="q">A. Công ty đại chúng<br>B. Công ty chứng khoán<br>C. Công ty niêm yết trên Sở Giao dịch Chứng khoán<br>D. Nhà đầu tư chứng khoán</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
  <li>Khoản 1 Điều 47 Luật Chứng khoán 2019: thành viên giao dịch là công ty chứng khoán được Sở Giao dịch Chứng khoán Việt Nam chấp thuận trở thành thành viên giao dịch.</li>
  <li>Ngoài ra còn có thành viên giao dịch đặc biệt là ngân hàng thương mại, chi nhánh ngân hàng nước ngoài và tổ chức khác được chấp thuận.</li>
  <li>A, C, D không phải thành viên giao dịch.</li>
</ul>
<p class="src">Nguồn: slide 62 · Luật Chứng khoán 2019 (khoản 1 Điều 47)</p>`
  },
  {
    id: "cd1-s63-cong-ty-dai-chung-30-ty",
    front: `<p class="q">Theo Luật Chứng khoán 2019, công ty đại chúng là công ty cổ phần có vốn điều lệ đã góp từ bao nhiêu trở lên?</p>
<p class="q">A. 10 tỷ đồng<br>B. 30 tỷ đồng<br>C. 50 tỷ đồng<br>D. 100 tỷ đồng</p>`,
    back: `<p class="tag">Đáp án: B — 30 tỷ đồng</p>
<ul>
  <li>Điểm a khoản 1 Điều 32 Luật Chứng khoán 2019: công ty đại chúng là công ty cổ phần có vốn điều lệ đã góp từ 30 tỷ đồng trở lên, có vốn chủ sở hữu từ 30 tỷ đồng trở lên và có tối thiểu 10% số cổ phiếu có quyền biểu quyết do ít nhất 100 nhà đầu tư không phải cổ đông lớn nắm giữ.</li>
  <li>Công ty đã chào bán thành công cổ phiếu lần đầu ra công chúng thông qua đăng ký với Ủy ban Chứng khoán Nhà nước cũng là công ty đại chúng (điểm b khoản 1 Điều 32).</li>
</ul>
<p class="src">Nguồn: slide 63 · Luật Chứng khoán 2019 (khoản 1 Điều 32)</p>`
  },
  {
    id: "cd1-s64-chao-ban-them-dieu-kien",
    front: `<p class="q">Tổ chức chào bán thêm cổ phiếu ra công chúng phải đáp ứng điều kiện có kết quả hoạt động kinh doanh của năm liền trước năm đăng ký chào bán:</p>
<p class="q">A. Có lãi, đồng thời không có lỗ lũy kế tính đến năm đăng ký chào bán<br>B. Không có lỗ lũy kế tính đến thời điểm nộp hồ sơ đăng ký chào bán với Ủy ban Chứng khoán Nhà nước<br>C. Không có khoản vay ngân hàng quá hạn<br>D. Không có vi phạm về thuế</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
  <li>Điểm b khoản 2 Điều 15 Luật Chứng khoán 2019: điều kiện chào bán thêm cổ phiếu ra công chúng của công ty đại chúng gồm hoạt động kinh doanh của năm liền trước năm đăng ký chào bán phải có lãi, đồng thời không có lỗ lũy kế tính đến năm đăng ký chào bán.</li>
  <li>B, C, D không phải điều kiện của luật.</li>
</ul>
<p class="src">Nguồn: slide 64 · Luật Chứng khoán 2019 (điểm b khoản 2 Điều 15)</p>`
  },
  {
    id: "cd1-s65-dieu-kien-chao-ban-ra-cong-chung",
    front: `<p class="q">Theo Luật Chứng khoán 2019, đâu là một trong các điều kiện chào bán chứng khoán ra công chúng?</p>
<p class="q">A. Có vốn điều lệ đã góp tại thời điểm đăng ký chào bán từ 20 tỷ đồng trở lên<br>B. Có tối thiểu 15% số cổ phiếu có quyền biểu quyết của tổ chức phát hành phải được bán cho ít nhất 100 nhà đầu tư không phải là cổ đông lớn<br>C. Có phương án phát hành và phương án sử dụng vốn thu được từ đợt chào bán được Đại hội đồng cổ đông thông qua<br>D. Có hợp đồng bảo lãnh phát hành chứng khoán</p>`,
    back: `<p class="tag">Đáp án: C</p>
<ul>
  <li>Điểm c khoản 1 Điều 15 Luật Chứng khoán 2019: có phương án phát hành và phương án sử dụng vốn thu được từ đợt chào bán cổ phiếu được Đại hội đồng cổ đông thông qua. Điều kiện này được dẫn chiếu cho cả chào bán thêm cổ phiếu (điểm a khoản 2 Điều 15).</li>
  <li>A sai: vốn điều lệ đã góp tối thiểu là 30 tỷ đồng, không phải 20 tỷ đồng.</li>
  <li>B cũng là điều kiện nhưng chỉ áp dụng với chào bán cổ phiếu lần đầu ra công chúng (điểm d khoản 1 Điều 15), không phải điều kiện chung cho mọi đợt chào bán ra công chúng.</li>
  <li>D sai: bảo lãnh phát hành không bắt buộc.</li>
</ul>
<p class="src">Nguồn: slide 65 · Luật Chứng khoán 2019 (khoản 1 và khoản 2 Điều 15)</p>`
  },
  {
    id: "cd1-s66-khong-phai-chung-khoan-phai-sinh",
    front: `<p class="q">Theo Luật Chứng khoán 2019, loại chứng khoán nào sau đây KHÔNG được coi là chứng khoán phái sinh?</p>
<p class="q">A. Hợp đồng quyền chọn<br>B. Hợp đồng tương lai<br>C. Hợp đồng kỳ hạn<br>D. Cổ phiếu ưu đãi biểu quyết</p>`,
    back: `<p class="tag">Đáp án: D</p>
<ul>
  <li>Cổ phiếu ưu đãi biểu quyết là cổ phiếu — chứng khoán cơ sở, không phải chứng khoán phái sinh.</li>
  <li>Khoản 9 Điều 4 Luật Chứng khoán 2019: chứng khoán phái sinh là công cụ tài chính dưới dạng hợp đồng, bao gồm hợp đồng quyền chọn, hợp đồng tương lai, hợp đồng kỳ hạn.</li>
</ul>
<p class="src">Nguồn: slide 66 · Luật Chứng khoán 2019 (khoản 9 Điều 4)</p>`
  },
  {
    id: "cd1-s67-huy-tu-cach-cong-ty-dai-chung",
    front: `<p class="q">Công ty đại chúng bị hủy tư cách đại chúng khi:</p>
<p class="q">A. Không thực hiện công bố thông tin trong 02 năm liên tục về báo cáo tài chính năm được kiểm toán<br>B. Chậm thực hiện nghĩa vụ thuế và có yêu cầu của cơ quan thuế về việc hủy tư cách công ty đại chúng<br>C. Công ty có thông báo của Tòa án về việc mở thủ tục phá sản<br>D. Có cổ đông là nhà đầu tư chiến lược rút vốn</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
  <li>Điểm b khoản 1 Điều 38 Luật Chứng khoán 2019: công ty đại chúng bị hủy tư cách khi không thực hiện công bố thông tin trong 02 năm liên tục về báo cáo tài chính năm được kiểm toán.</li>
  <li>Các trường hợp khác gồm: không còn đáp ứng điều kiện công ty đại chúng (điểm a); không công bố thông tin 02 năm liên tục về nghị quyết Đại hội đồng cổ đông thường niên (điểm c); không đăng ký lưu ký hoặc không niêm yết, đăng ký giao dịch trong thời hạn 01 năm (điểm d).</li>
  <li>B, C, D không thuộc các trường hợp hủy tư cách.</li>
</ul>
<p class="src">Nguồn: slide 67 · Luật Chứng khoán 2019 (khoản 1 Điều 38)</p>`
  },
  {
    id: "cd1-s68-tham-quyen-xu-phat",
    front: `<p class="q">Theo Điều 47 Nghị định 156/2020/NĐ-CP hiện hành, chức danh nào có thẩm quyền xử phạt vi phạm hành chính trong lĩnh vực chứng khoán, và mức phạt tối đa của Giám đốc Sở Tài chính là bao nhiêu?</p>`,
    back: `<p class="tag">Các chức danh và thẩm quyền cốt lõi</p>
<ul>
  <li><strong>Giám đốc Sở Tài chính, Chánh Thanh tra Chứng khoán Nhà nước, Trưởng đoàn kiểm tra do Chủ tịch Ủy ban Chứng khoán Nhà nước thành lập:</strong> có quyền cảnh cáo; phạt tối đa 2.400.000.000 đồng đối với tổ chức và 1.200.000.000 đồng đối với cá nhân; đình chỉ hoạt động giao dịch chứng khoán có thời hạn; tước quyền sử dụng giấy chứng nhận đăng ký hoạt động văn phòng đại diện, chứng chỉ hành nghề chứng khoán có thời hạn; áp dụng hình thức xử phạt bổ sung và biện pháp khắc phục hậu quả theo nghị định.</li>
  <li><strong>Trưởng đoàn thanh tra Thanh tra Chứng khoán Nhà nước:</strong> có quyền cảnh cáo; phạt tối đa 1.500.000.000 đồng đối với tổ chức và 750.000.000 đồng đối với cá nhân; tịch thu tang vật, phương tiện vi phạm và áp dụng biện pháp khắc phục hậu quả.</li>
  <li><strong>Chủ tịch Ủy ban Chứng khoán Nhà nước và Chủ tịch Ủy ban nhân dân cấp tỉnh:</strong> có thẩm quyền phạt đến mức tối đa áp dụng trong lĩnh vực chứng khoán và áp dụng các hình thức, biện pháp được nghị định quy định.</li>
  <li><strong>Lưu ý về slide 68:</strong> danh sách cũ không còn đầy đủ; Nghị định 306/2025/NĐ-CP, hiệu lực từ 09/01/2026, bổ sung Giám đốc Sở Tài chính và Trưởng đoàn kiểm tra do Chủ tịch Ủy ban Chứng khoán Nhà nước thành lập, đồng thời quy định riêng quyền hạn của Trưởng đoàn thanh tra Chứng khoán Nhà nước.</li>
</ul>
<p class="src">Nguồn: slide 68 (ghi chú theo luật hiện hành) · Nghị định 156/2020/NĐ-CP, Điều 47, được sửa đổi bởi Nghị định 128/2021/NĐ-CP và Nghị định 306/2025/NĐ-CP</p>`
  },
  {
    id: "cd2-s13-dang-ky-ctdc-va-chao-ban-lan-dau",
    front: `<p class="q">Phân biệt hồ sơ đăng ký công ty đại chúng với hồ sơ đăng ký chào bán cổ phiếu lần đầu ra công chúng: điều kiện và thành phần hồ sơ khác nhau thế nào?</p>`,
    back: `<p class="tag">1 · Đăng ký công ty đại chúng (đã đạt điều kiện Điều 32)</p>
<ul>
  <li>Điều kiện chỉ là điều kiện của công ty đại chúng: vốn điều lệ đã góp, vốn chủ sở hữu và cơ cấu cổ đông.</li>
  <li>Hồ sơ: Giấy đăng ký công ty đại chúng, Điều lệ, Giấy chứng nhận đăng ký doanh nghiệp, Bản công bố thông tin, Báo cáo tài chính năm gần nhất đã được kiểm toán, Danh sách cổ đông, Báo cáo về vốn điều lệ đã góp được kiểm toán (Thông tư 19/2025/TT-BTC, sửa đổi bởi Thông tư 80/2026/TT-BTC).</li>
</ul>
<p class="tag">2 · Đăng ký chào bán cổ phiếu lần đầu ra công chúng (IPO)</p>
<ul>
  <li>Điều kiện chặt hơn: phương án phát hành và phương án sử dụng vốn được Đại hội đồng cổ đông thông qua, tỷ lệ cổ phiếu phải bán cho nhà đầu tư không phải cổ đông lớn, cam kết của cổ đông lớn về nắm giữ.</li>
  <li>Hồ sơ: Giấy đăng ký chào bán, Bản cáo bạch, Điều lệ, Quyết định của Đại hội đồng cổ đông, Quyết định của Hội đồng quản trị, Báo cáo tài chính 02 năm gần nhất đã được kiểm toán và báo cáo tài chính quý gần nhất (nếu có), Hợp đồng tư vấn hồ sơ với công ty chứng khoán.</li>
  <li>Chào bán thành công cổ phiếu lần đầu qua đăng ký với Ủy ban Chứng khoán Nhà nước thì tổ chức phát hành chính thức trở thành công ty đại chúng (điểm b khoản 1 Điều 32 Luật Chứng khoán).</li>
</ul>
<p class="src">Nguồn: slide 13 · Luật Chứng khoán 2019 (Điều 32) · Thông tư 19/2025/TT-BTC</p>`
  },
  {
    id: "cd2-s10-11-dieu-kien-dinh-luong-ctdc",
    front: `<p class="q">Công ty cổ phần trở thành công ty đại chúng theo điều kiện định lượng nào? Khác công ty cổ phần thông thường ở điểm gì?</p>`,
    back: `<p class="tag">Điều kiện công ty đại chúng (điểm a khoản 1 Điều 32 Luật Chứng khoán)</p>
<ul>
  <li>Vốn điều lệ đã góp từ 30 tỷ đồng trở lên VÀ vốn chủ sở hữu từ 30 tỷ đồng trở lên.</li>
  <li>Tối thiểu 10% số cổ phiếu có quyền biểu quyết do ít nhất 100 nhà đầu tư không phải cổ đông lớn nắm giữ.</li>
</ul>
<p class="tag">So với công ty cổ phần thông thường (Luật Doanh nghiệp)</p>
<ul>
  <li>Công ty cổ phần thông thường: không quy định vốn điều lệ tối thiểu (trừ ngành nghề đặc thù) và vốn chủ sở hữu; cổ đông tối thiểu 03, không hạn chế tối đa.</li>
  <li>Công ty đại chúng chịu thêm nghĩa vụ theo Luật Chứng khoán (đăng ký, công bố thông tin, quản trị, đăng ký giao dịch), trong khi công ty cổ phần thông thường chỉ theo Luật Doanh nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 10, 11 · Luật Chứng khoán 2019 (điểm a khoản 1 Điều 32)</p>`
  },
  {
    id: "cd2-s19-quyen-nghia-vu-ctdc-lck",
    front: `<p class="q">Ngoài quyền và nghĩa vụ của công ty cổ phần theo Luật Doanh nghiệp, công ty đại chúng còn phải thực hiện những nghĩa vụ nào theo Luật Chứng khoán?</p>`,
    back: `<p class="tag">Nghĩa vụ riêng của công ty đại chúng theo pháp luật chứng khoán</p>
<ul>
  <li>Thông báo tỷ lệ sở hữu nước ngoài tối đa theo quy định (căn cứ điều ước quốc tế, ngành nghề có hạn chế tỷ lệ sở hữu nước ngoài, danh mục ngành nghề hạn chế tiếp cận thị trường đối với nhà đầu tư nước ngoài — nguyên tắc 50%).</li>
  <li>Đăng ký cổ phiếu tập trung tại Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam và đăng ký giao dịch cổ phiếu trên hệ thống giao dịch cho chứng khoán chưa niêm yết.</li>
  <li>Công bố thông tin theo quy định pháp luật về chứng khoán.</li>
  <li>Tuân thủ quy định về quản trị công ty theo Luật Doanh nghiệp và pháp luật về chứng khoán, cùng các quyền và nghĩa vụ khác theo quy định.</li>
</ul>
<p class="src">Nguồn: slide 19 · Luật Chứng khoán 2019 (Điều 34)</p>`
  },
  {
    id: "cd2-s21-dang-ky-giao-dich-30-ngay",
    front: `<p class="q">Công ty đại chúng phải đăng ký giao dịch cổ phiếu trên hệ thống giao dịch cho chứng khoán chưa niêm yết trong thời hạn bao lâu kể từ ngày Ủy ban Chứng khoán Nhà nước xác nhận hoàn tất việc đăng ký công ty đại chúng?</p><p class="q">7 ngày · 30 ngày · 06 tháng · 01 năm</p>`,
    back: `<p class="tag">Đáp án: 30 ngày</p>
<ul>
  <li>Công ty đại chúng theo điểm a khoản 1 Điều 32 Luật Chứng khoán phải đăng ký giao dịch cổ phiếu trong thời hạn 30 ngày kể từ ngày Ủy ban Chứng khoán Nhà nước xác nhận hoàn tất việc đăng ký công ty đại chúng.</li>
  <li>Hậu quả nếu không làm: không đăng ký lưu ký hoặc không niêm yết, đăng ký giao dịch trong thời hạn 01 năm thuộc trường hợp hủy tư cách công ty đại chúng (điểm d khoản 1 Điều 38 Luật Chứng khoán).</li>
</ul>
<p class="src">Nguồn: slide 21, 23 · Luật Chứng khoán 2019 (điểm d khoản 1 Điều 34; điểm d khoản 1 Điều 38)</p>`
  },
  {
    id: "cd2-s21-22-thong-bao-ty-le-so-huu-nuoc-ngoai",
    front: `<p class="q">Công ty đại chúng phải thông báo tỷ lệ sở hữu nước ngoài tối đa trong thời hạn nào, và phải thông báo trước khi nộp hồ sơ nào?</p><p class="q">A. 07 ngày làm việc　B. 01 tháng　C. 10 ngày làm việc　D. 01 năm</p>`,
    back: `<p class="tag">Đáp án: A — 07 ngày làm việc; và phải thông báo trước các hồ sơ luật định</p>
<ul>
  <li>Thời hạn: 07 ngày làm việc kể từ ngày Ủy ban Chứng khoán Nhà nước xác nhận hoàn tất việc đăng ký công ty đại chúng.</li>
  <li>Thông báo trước khi nộp hồ sơ trong các trường hợp được quy định tại Nghị định 155/2020/NĐ-CP, bao gồm đăng ký niêm yết/chuyển niêm yết, đăng ký giao dịch, đăng ký chào bán hoặc phát hành chứng khoán, và một số trường hợp cổ đông công ty chào bán cổ phiếu ra công chúng; không khái quát thành “mọi hồ sơ”.</li>
</ul>
<p class="src">Nguồn: slide 19, 21, 22 · Nghị định 155/2020/NĐ-CP (Điều 141, đã sửa đổi, bổ sung)</p>`
  },
  {
    id: "cd2-s23-huy-tu-cach-bai-toan",
    front: `<p class="q">Bốn công ty đại chúng X, Y, Z, M (tại thời điểm 30/7/2026): X chưa công bố Báo cáo tài chính 2024, 2025 và Nghị quyết Đại hội đồng cổ đông thường niên 2025, 2026; Y đã công bố Báo cáo tài chính 2024, 2025 nhưng chưa công bố nghị quyết 2025, 2026; Z chưa công bố Báo cáo tài chính 2024, 2025 nhưng đã công bố nghị quyết 2025, 2026; M được xác nhận đăng ký năm 22/6/2025 nhưng chưa đăng ký giao dịch. Công ty nào bị hủy tư cách công ty đại chúng?</p>`,
    back: `<p class="tag">Đáp án: X, Z và M bị hủy tư cách; Y chưa</p>
<ul>
  <li><strong>X hủy:</strong> không công bố thông tin trong 02 năm liên tục về Báo cáo tài chính năm được kiểm toán (điểm b khoản 1 Điều 38) và về nghị quyết Đại hội đồng cổ đông thường niên (điểm c khoản 1 Điều 38).</li>
  <li><strong>Z hủy:</strong> Báo cáo tài chính 2024, 2025 đều chưa công bố — đủ 02 năm liên tục (điểm b khoản 1 Điều 38), dù nghị quyết Đại hội đồng cổ đông đã công bố đủ.</li>
  <li><strong>M hủy:</strong> đã quá 01 năm kể từ ngày được xác nhận hoàn tất đăng ký (22/6/2025 đến 30/7/2026) mà chưa đăng ký giao dịch (điểm d khoản 1 Điều 38).</li>
  <li><strong>Y chưa hủy:</strong> Báo cáo tài chính đã công bố đủ 2 năm; nghị quyết Đại hội đồng cổ đông thường niên mới thiếu kỳ 2025 — chưa đủ 02 năm liên tục theo điểm c khoản 1 Điều 38.</li>
</ul>
<p class="src">Nguồn: slide 23 · Luật Chứng khoán 2019 (khoản 1 Điều 38)</p>`
  },
  {
    id: "cd2-s29-33-hai-mo-hinh-quan-tri",
    front: `<p class="q">Công ty đại chúng tổ chức quản lý theo mấy mô hình? Phân biệt Ban kiểm soát và Ủy ban kiểm toán.</p>`,
    back: `<p class="tag">Hai mô hình (khoản 1 Điều 137 Luật Doanh nghiệp 2020)</p>
<ul>
  <li><strong>Mô hình 1:</strong> Đại hội đồng cổ đông, Hội đồng quản trị, Ban kiểm soát và Giám đốc hoặc Tổng giám đốc.</li>
  <li><strong>Mô hình 2:</strong> Đại hội đồng cổ đông, Hội đồng quản trị và Giám đốc hoặc Tổng giám đốc; ít nhất 20% số thành viên Hội đồng quản trị phải là thành viên độc lập và có Ủy ban kiểm toán trực thuộc Hội đồng quản trị.</li>
</ul>
<p class="tag">Phân biệt Ban kiểm soát — Ủy ban kiểm toán</p>
<ul>
  <li><strong>Ban kiểm soát:</strong> do Đại hội đồng cổ đông bầu; giám sát Hội đồng quản trị, Giám đốc hoặc Tổng giám đốc; thành viên không phải người quản lý công ty.</li>
  <li><strong>Ủy ban kiểm toán:</strong> cơ quan chuyên môn thuộc Hội đồng quản trị, do Hội đồng quản trị bổ nhiệm; Chủ tịch Ủy ban phải là thành viên Hội đồng quản trị độc lập, các thành viên khác là thành viên Hội đồng quản trị không điều hành.</li>
</ul>
<p class="src">Nguồn: slide 29, 32, 33 · Luật Doanh nghiệp 2020 (khoản 1 Điều 137) · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd2-s35-tieu-chuan-thanh-vien-doc-lap",
    front: `<p class="q">Thành viên độc lập Hội đồng quản trị của công ty đại chúng phải đáp ứng những tiêu chuẩn nào?</p>`,
    back: `<p class="tag">Năm nhóm tiêu chuẩn của thành viên độc lập</p>
<ul>
  <li>Không đang làm việc cho công ty, công ty mẹ hoặc công ty con; không đã từng làm việc cho các công ty này trong ít nhất 03 năm liên trước.</li>
  <li>Không hưởng lương, thù lao từ công ty, trừ phụ cấp thành viên Hội đồng quản trị theo quy định.</li>
  <li>Vợ hoặc chồng, bố đẻ, bố nuôi, mẹ đẻ, mẹ nuôi, con đẻ, con nuôi, anh ruột, chị ruột, em ruột không là cổ đông lớn của công ty, là người quản lý của công ty hoặc công ty con của công ty.</li>
  <li>Không trực tiếp hoặc gián tiếp sở hữu ít nhất 01% tổng số cổ phần có quyền biểu quyết của công ty.</li>
  <li>Không đã từng là thành viên Hội đồng quản trị, thành viên Ban kiểm soát của công ty trong ít nhất 05 năm liên trước, trừ trường hợp được bổ nhiệm liên tục 02 nhiệm kỳ.</li>
</ul>
<p class="src">Nguồn: slide 35 · Thông tư 116/2020/TT-BTC · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd2-s37-42-ty-le-doc-lap-khong-dieu-hanh",
    front: `<p class="q">Hội đồng quản trị công ty niêm yết phải có tối thiểu bao nhiêu thành viên độc lập? Công ty đại chúng phải có tối thiểu bao nhiêu thành viên không điều hành?</p>`,
    back: `<p class="tag">Tỷ lệ tối thiểu theo số lượng thành viên Hội đồng quản trị (03–11 thành viên)</p>
<ul>
  <li><strong>Thành viên độc lập (công ty niêm yết):</strong> Hội đồng quản trị 03–05 thành viên: tối thiểu 01; 06–08 thành viên: tối thiểu 02; 09–11 thành viên: tối thiểu 03.</li>
  <li><strong>Thành viên không điều hành (công ty đại chúng, quy định mới tại Nghị định 245/2025/NĐ-CP):</strong> 03–05 thành viên: tối thiểu 01; 06–08 thành viên: tối thiểu 02; 09–11 thành viên: tối thiểu 03.</li>
  <li><strong>Mô hình 2 (chưa niêm yết):</strong> thành viên độc lập ít nhất 1/5 tổng số thành viên Hội đồng quản trị.</li>
  <li>Thực tế slide 39 cho thấy nhiều công ty niêm yết theo Mô hình 1 (ACB, BID, MBB, CTG, VCB…) chưa bảo đảm đủ số thành viên độc lập phải có — đây là vi phạm quản trị thường gặp (slide 74).</li>
</ul>
<p class="src">Nguồn: slide 37, 39, 42 · Nghị định 155/2020/NĐ-CP (sửa đổi bởi Nghị định 245/2025/NĐ-CP) · Luật Doanh nghiệp 2020 (Điều 137)</p>`
  },
  {
    id: "cd2-s43-chu-tich-hdqt-khong-kiem-tong-giam-doc",
    front: `<p class="q">Chủ tịch Hội đồng quản trị của công ty đại chúng có được kiêm nhiệm Tổng giám đốc/Giám đốc của chính công ty đó không? Thành viên Hội đồng quản trị được đồng thời là thành viên Hội đồng quản trị tại tối đa bao nhiêu công ty khác?</p><p class="q">A. Được kiêm nhiệm; tối đa 3 công ty　B. Không được kiêm nhiệm; tối đa 5 công ty　C. Không được kiêm nhiệm; không hạn chế</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
  <li>Chủ tịch Hội đồng quản trị không được kiêm nhiệm chức danh Tổng giám đốc/Giám đốc của công ty đại chúng.</li>
  <li>Thành viên Hội đồng quản trị của một công ty đại chúng chỉ được đồng thời là thành viên Hội đồng quản trị (hoặc Hội đồng thành viên theo Nghị định 245/2025/NĐ-CP) tại tối đa 05 công ty khác.</li>
  <li>Tiêu chuẩn thành viên Hội đồng quản trị: có trình độ chuyên môn, kinh nghiệm quản trị kinh doanh hoặc lĩnh vực của công ty; không nhất thiết phải là cổ đông trừ khi Điều lệ quy định khác; không thuộc đối tượng bị cấm thành lập và quản lý doanh nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 43, 72 · Luật Doanh nghiệp 2020 · Nghị định 245/2025/NĐ-CP</p>`
  },
  {
    id: "cd2-s45-46-tham-quyen-hdqt",
    front: `<p class="q">Hội đồng quản trị của công ty đại chúng có những quyền và nghĩa vụ trọng tâm nào? Hội đồng quản trị họp bao lâu một lần?</p>`,
    back: `<p class="tag">Thẩm quyền cốt lõi của Hội đồng quản trị</p>
<ul>
  <li>Chịu trách nhiệm trước cổ đông; quyết định chiến lược, kế hoạch trung hạn và kế hoạch kinh doanh hằng năm.</li>
  <li>Quyết định mua lại không quá 10% tổng số cổ phần của từng loại đã bán trong thời hạn 12 tháng; thông qua hợp đồng, giao dịch có giá trị từ 35% tổng giá trị tài sản trở lên (trừ khi Điều lệ quy định tỷ lệ/giá trị khác).</li>
  <li>Bầu, miễn nhiệm, bãi nhiệm Chủ tịch Hội đồng quản trị; bổ nhiệm, miễn nhiệm Giám đốc/Tổng giám đốc và người quản lý khác theo Điều lệ; giám sát, chỉ đạo điều hành hằng ngày.</li>
  <li>Kiến nghị tổ chức lại, giải thể, yêu cầu phá sản; xây dựng Quy chế hoạt động của Hội đồng quản trị và Quy chế nội bộ về quản trị công ty trình Đại hội đồng cổ đông; bổ nhiệm Người phụ trách quản trị công ty; báo cáo hoạt động tại Đại hội đồng cổ đông thường niên.</li>
</ul>
<p class="tag">Cuộc họp</p>
<p>Hội đồng quản trị họp ít nhất mỗi quý một lần và có thể họp bất thường.</p>
<p class="src">Nguồn: slide 45, 46 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd2-s73-chu-tich-hdqt-bks-do-ai-bau",
    front: `<p class="q">Chủ tịch Hội đồng quản trị do ai bầu? Ban kiểm soát do ai bầu? Ủy ban kiểm toán do ai bổ nhiệm?</p><p class="q">Đại hội đồng cổ đông · Hội đồng quản trị · Ủy ban kiểm toán · Ban Giám đốc/Tổng Giám đốc</p>`,
    back: `<p class="tag">Đáp án</p>
<ul>
  <li><strong>Chủ tịch Hội đồng quản trị:</strong> do Hội đồng quản trị bầu (trong số thành viên Hội đồng quản trị).</li>
  <li><strong>Ban kiểm soát:</strong> do Đại hội đồng cổ đông bầu.</li>
  <li><strong>Ủy ban kiểm toán và Chủ tịch Ủy ban kiểm toán:</strong> do Hội đồng quản trị bổ nhiệm thông qua tại cuộc họp Hội đồng quản trị.</li>
</ul>
<p class="src">Nguồn: slide 29, 33, 45, 53, 73 · Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "cd2-s47-nguoi-phu-trach-quan-tri",
    front: `<p class="q">Người phụ trách quản trị công ty ở công ty đại chúng là ai, do ai bổ nhiệm và có chức năng gì?</p>`,
    back: `<p class="tag">Người phụ trách quản trị công ty</p>
<ul>
  <li>Số lượng ít nhất 01 người, do Hội đồng quản trị bổ nhiệm; chức năng hỗ trợ công tác quản trị công ty.</li>
  <li>Không được đồng thời làm việc cho tổ chức kiểm toán được chấp thuận đang thực hiện kiểm toán Báo cáo tài chính của công ty.</li>
  <li>Nhiệm vụ: tư vấn Hội đồng quản trị tổ chức họp Đại hội đồng cổ đông và quan hệ với cổ đông; chuẩn bị cuộc họp Hội đồng quản trị, Ban kiểm soát, Đại hội đồng cổ đông; tư vấn thủ tục cuộc họp và lập nghị quyết; cung cấp thông tin tài chính, biên bản họp cho thành viên Hội đồng quản trị và Ban kiểm soát; giám sát và báo cáo Hội đồng quản trị về công bố thông tin; là đầu mối liên lạc với các bên có quyền lợi liên quan; bảo mật thông tin.</li>
</ul>
<p class="src">Nguồn: slide 47 · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd2-s48-52-ban-kiem-soat",
    front: `<p class="q">Ban kiểm soát của công ty đại chúng gồm bao nhiêu người? Tiêu chuẩn Trưởng Ban kiểm soát và quyền hạn cốt lõi ra sao?</p>`,
    back: `<p class="tag">Cơ cấu và tiêu chuẩn</p>
<ul>
  <li>Số lượng 03 đến 05 người; nhiệm kỳ không quá 05 năm, có thể bầu lại không hạn chế số nhiệm kỳ.</li>
  <li>Trưởng Ban kiểm soát phải có bằng tốt nghiệp đại học trở lên thuộc chuyên ngành kinh tế, tài chính, kế toán, kiểm toán, luật, quản trị kinh doanh hoặc chuyên ngành có liên quan (trừ khi Điều lệ quy định tiêu chuẩn khác cao hơn); được đào tạo một trong các chuyên ngành trên.</li>
  <li>Không phải người quản lý công ty; không thuộc bộ phận kế toán, tài chính; không là thành viên/nhân viên của tổ chức kiểm toán đã kiểm toán Báo cáo tài chính của công ty trong 03 năm liền trước; không có quan hệ gia đình với người quản lý doanh nghiệp của công ty và công ty mẹ.</li>
</ul>
<p class="tag">Quyền hạn cốt lõi</p>
<ul>
  <li>Giám sát Hội đồng quản trị, Giám đốc/Tổng giám đốc; kiểm tra tính hợp lý, hợp pháp, trung thực và cẩn trọng trong quản lý, điều hành và công tác kế toán, báo cáo tài chính.</li>
  <li>Đề xuất Đại hội đồng cổ đông phê duyệt danh sách tổ chức kiểm toán được chấp thuận kiểm toán Báo cáo tài chính; có quyền tiếp cận thông tin, tài liệu của công ty.</li>
  <li>Phát hiện hành vi vi phạm pháp luật hoặc Điều lệ: phải thông báo bằng văn bản cho Hội đồng quản trị trong thời hạn 48 giờ, yêu cầu chấm dứt vi phạm và khắc phục hậu quả.</li>
  <li>Họp ít nhất 02 lần trong một năm; số thành viên dự họp ít nhất hai phần ba số thành viên Ban kiểm soát.</li>
</ul>
<p class="src">Nguồn: slide 48–52 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd2-s53-55-uy-ban-kiem-toan",
    front: `<p class="q">Ủy ban kiểm toán của công ty đại chúng theo Mô hình 2 gồm những ai? Có quyền hạn chính gì?</p>`,
    back: `<p class="tag">Cơ cấu</p>
<ul>
  <li>Gồm từ 02 thành viên trở lên; Chủ tịch Ủy ban kiểm toán phải là thành viên Hội đồng quản trị độc lập, các thành viên khác phải là thành viên Hội đồng quản trị không điều hành; Hội đồng quản trị bổ nhiệm tại cuộc họp Hội đồng quản trị.</li>
  <li>Thành viên phải có kiến thức kế toán, kiểm toán, hiểu biết chung về pháp luật và hoạt động của công ty; Chủ tịch Ủy ban phải có bằng đại học trở lên thuộc chuyên ngành kinh tế, tài chính, kế toán, kiểm toán, luật, quản trị kinh doanh (trừ khi Điều lệ quy định cao hơn); không làm việc trong bộ phận kế toán, tài chính; không là thành viên/nhân viên tổ chức kiểm toán đã kiểm toán Báo cáo tài chính trong 03 năm liền trước.</li>
</ul>
<p class="tag">Quyền hạn chính (họp ít nhất 02 lần/năm)</p>
<ul>
  <li>Giám sát tính trung thực của Báo cáo tài chính và công bố thông tin kết quả tài chính; rà soát hệ thống kiểm soát nội bộ và quản lý rủi ro.</li>
  <li>Rà soát giao dịch với người có liên quan thuộc thẩm quyền Hội đồng quản trị hoặc Đại hội đồng cổ đông và đưa khuyến nghị; giám sát bộ phận kiểm toán nội bộ.</li>
  <li>Kiến nghị công ty kiểm toán độc lập, mức thù lao và điều khoản hợp đồng kiểm toán; giám sát việc tuân thủ pháp luật và quy định nội bộ.</li>
</ul>
<p class="src">Nguồn: slide 53–55 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd2-s57-65-xung-dot-loi-ich-giao-dich-lien-quan",
    front: `<p class="q">Giao dịch với người có liên quan ở công ty đại chúng bị kiểm soát thế nào? Ngưỡng 35% và 10% khác nhau ra sao?</p>`,
    back: `<p class="tag">Ngăn ngừa xung đột lợi ích</p>
<ul>
  <li>Thành viên Hội đồng quản trị, thành viên Ban kiểm soát, Giám đốc/Tổng giám đốc và người quản lý khác phải công khai lợi ích liên quan; chỉ được sử dụng thông tin có được nhờ chức vụ vì lợi ích của công ty đại chúng; không được sử dụng hoặc tiết lộ thông tin nội bộ để thực hiện giao dịch liên quan.</li>
  <li>Thành viên Hội đồng quản trị không được biểu quyết đối với giao dịch mang lại lợi ích cho chính thành viên đó hoặc người có liên quan của thành viên đó.</li>
</ul>
<p class="tag">Cho vay, bảo lãnh và ngưỡng phê duyệt</p>
<ul>
  <li>Công ty đại chúng không được cho vay hoặc bảo lãnh cho cổ đông cá nhân và người có liên quan của cổ đông đó là cá nhân (trừ trường hợp công ty đại chúng là tổ chức tín dụng); hạn chế tương tự với tổ chức có liên quan của cổ đông là tổ chức.</li>
  <li>Giao dịch từ 35% tổng giá trị tài sản trở lên (hoặc giao dịch lũy kế 12 tháng từ 35% trở lên) với thành viên Hội đồng quản trị, thành viên Ban kiểm soát, Giám đốc/Tổng giám đốc, người quản lý khác, cổ đông sở hữu trên 10% vốn cổ phần phổ thông và người có liên quan của họ: phải được Đại hội đồng cổ đông chấp thuận; giao dịch dưới 35% do Hội đồng quản trị chấp thuận.</li>
  <li>Hợp đồng, giao dịch vay, bán tài sản có giá trị lớn hơn 10% tổng giá trị tài sản với cổ đông sở hữu từ 51% cổ phần có quyền biểu quyết trở lên hoặc người có liên quan của cổ đông đó: phải được Đại hội đồng cổ đông chấp thuận.</li>
</ul>
<p class="src">Nguồn: slide 57, 58, 62–65 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "cd2-s59-61-nguoi-co-lien-quan-nguoi-noi-bo",
    front: `<p class="q">“Người có liên quan” theo Luật Chứng khoán gồm những trường hợp nào? “Người nội bộ” gồm những ai?</p>`,
    back: `<p class="tag">Người có liên quan — Luật Chứng khoán</p>
<ul>
  <li>Doanh nghiệp và người nội bộ của doanh nghiệp đó (tương tự với quỹ đại chúng, công ty đầu tư chứng khoán đại chúng).</li>
  <li>Tổ chức, cá nhân sở hữu trên 10% số cổ phiếu có quyền biểu quyết hoặc vốn góp của doanh nghiệp đó.</li>
  <li>Tổ chức, cá nhân trực tiếp hoặc gián tiếp kiểm soát, bị kiểm soát hoặc cùng chịu chung một sự kiểm soát với tổ chức, cá nhân khác.</li>
  <li>Quan hệ gia đình: bố đẻ, mẹ đẻ, bố nuôi, mẹ nuôi, bố chồng, mẹ chồng, bố vợ, mẹ vợ, vợ, chồng, con đẻ, con nuôi, con dâu, con rể, anh ruột, chị ruột, em ruột, anh rể, em rể, chị dâu, em dâu.</li>
  <li>Công ty quản lý quỹ đầu tư chứng khoán với quỹ, công ty đầu tư chứng khoán do mình quản lý; quan hệ hợp đồng đại diện; và các trường hợp thuộc người có liên quan theo Luật Doanh nghiệp (như công ty mẹ, công ty con, người có khả năng chi phối).</li>
</ul>
<p class="tag">Người nội bộ</p>
<ul>
  <li>Chủ tịch Hội đồng quản trị hoặc Hội đồng thành viên hoặc Chủ tịch công ty, thành viên Hội đồng quản trị hoặc Hội đồng thành viên, người đại diện theo pháp luật, Tổng giám đốc/Giám đốc, Phó Tổng giám đốc/Phó Giám đốc, Giám đốc tài chính, Kế toán trưởng và chức danh quản lý tương đương do Đại hội đồng cổ đông bầu hoặc Hội đồng quản trị bổ nhiệm.</li>
  <li>Trưởng Ban kiểm soát và thành viên Ban kiểm soát, thành viên Ban kiểm toán nội bộ, thư ký công ty, người phụ trách quản trị công ty, người được ủy quyền công bố thông tin.</li>
</ul>
<p class="src">Nguồn: slide 59–61 · Luật Chứng khoán 2019 (Điều 4) · Luật Doanh nghiệp 2020 (Điều 4)</p>`
  },
  {
    id: "cd2-s67-69-dhdcd-thuong-nien",
    front: `<p class="q">Đại hội đồng cổ đông thường niên của công ty đại chúng phải họp trong thời hạn nào? Thẩm quyền quyết định nào của Đại hội đồng cổ đông dễ bị nhầm với Hội đồng quản trị?</p>`,
    back: `<p class="tag">Thời hạn và thẩm quyền Đại hội đồng cổ đông</p>
<ul>
  <li>Họp thường niên mỗi năm một lần, trong thời hạn 04 tháng kể từ ngày kết thúc năm tài chính; có thể gia hạn nhưng không quá 06 tháng.</li>
  <li>Đại hội đồng cổ đông gồm tất cả cổ đông có quyền biểu quyết, là cơ quan quyết định cao nhất: thông qua định hướng phát triển; quyết định loại cổ phần và tổng số cổ phần từng loại được quyền chào bán, mức cổ tức hằng năm từng loại.</li>
  <li>Bầu, miễn nhiệm, bãi nhiệm thành viên Hội đồng quản trị và Ban kiểm soát; quyết định đầu tư hoặc bán tài sản có giá trị từ 35% tổng giá trị tài sản trở lên (trừ khi Điều lệ quy định tỷ lệ/giá trị khác); quyết định tổ chức lại, giải thể công ty.</li>
  <li>Họp thường niên phải thảo luận và thông qua kế hoạch kinh doanh hằng năm, Báo cáo tài chính hằng năm, Báo cáo của Hội đồng quản trị về quản trị và Ban kiểm soát, mức cổ tức từng cổ phần.</li>
  <li>Thành viên Hội đồng quản trị và thành viên Ban kiểm soát phải tham dự họp Đại hội đồng cổ đông thường niên để trả lời cổ đông; bất khả kháng phải báo cáo bằng văn bản.</li>
</ul>
<p class="src">Nguồn: slide 67–69 · Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "cd3-01",
    front: `<p class="q">Công ty chứng khoán là gì? Được cấp phép thực hiện những nghiệp vụ kinh doanh nào, và có điều kiện lồng nhau ra sao giữa các nghiệp vụ?</p>`,
    back: `<p class="tag">Khái niệm</p>
<ul>
  <li>Công ty chứng khoán là doanh nghiệp hoạt động kinh doanh chứng khoán, thực hiện một, một số hoặc toàn bộ các nghiệp vụ: môi giới chứng khoán, tự doanh chứng khoán, bảo lãnh phát hành chứng khoán, tư vấn đầu tư chứng khoán.</li>
  <li>Khái niệm chung (slide 5): một loại hình doanh nghiệp cung cấp các sản phẩm và dịch vụ về chứng khoán và thị trường chứng khoán cho nhà đầu tư; khác với Luật cũ ở chỗ Luật cũ nhấn mạnh tư cách pháp nhân của tổ chức hoạt động kinh doanh chứng khoán.</li>
</ul>
<p class="tag">Bốn nghiệp vụ và điều kiện lồng nhau (Điều 72)</p>
<ul>
  <li>Chỉ được cấp phép nghiệp vụ tự doanh khi đã được cấp phép nghiệp vụ môi giới chứng khoán.</li>
  <li>Chỉ được cấp phép nghiệp vụ bảo lãnh phát hành chứng khoán khi đã được cấp phép nghiệp vụ tự doanh chứng khoán.</li>
  <li>Nghiệp vụ tư vấn đầu tư chứng khoán được cấp phép độc lập trong bốn nghiệp vụ nêu trên.</li>
</ul>
<p class="src">Nguồn: slide 5, 16, 17 · Luật Chứng khoán 2019 (khoản 29 đến 32 Điều 4; Điều 72)</p>`
  },
  {
    id: "cd3-02",
    front: `<p class="q">Công ty chứng khoán có vị trí như thế nào trên thị trường chứng khoán Việt Nam? Việt Nam đang áp dụng mô hình tổ chức kinh doanh chứng khoán nào?</p>`,
    back: `<p class="tag">Ba khối trên thị trường (slide 6)</p>
<ul>
  <li>Khối cơ quan quản lý: Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam.</li>
  <li>Khối các tổ chức kinh doanh chứng khoán, làm trung gian: công ty chứng khoán và công ty quản lý quỹ đầu tư chứng khoán.</li>
  <li>Khối nhà đầu tư.</li>
</ul>
<p class="tag">Mô hình Việt Nam áp dụng</p>
<ul>
  <li>Kinh doanh chứng khoán thông qua pháp nhân công ty chứng khoán chuyên doanh được cấp phép riêng (cùng công ty quản lý quỹ đầu tư chứng khoán), không thực hiện trực tiếp như một bộ phận nghiệp vụ của ngân hàng thương mại.</li>
  <li>Ngân hàng thương mại, doanh nghiệp bảo hiểm tham gia với tư cách cổ đông, thành viên góp vốn của công ty chứng khoán và phải đáp ứng tỷ lệ tối thiểu theo Điều 74 (xem thẻ cd3-05).</li>
</ul>
<p class="src">Nguồn: slide 6, 8, 29 (câu hỏi bài tập cá nhân về mô hình tổ chức) · Luật Chứng khoán 2019 (Điều 74)</p>`
  },
  {
    id: "cd3-03",
    front: `<p class="q">Công ty chứng khoán được tổ chức theo loại hình doanh nghiệp nào? Điều kiện về cơ cấu cổ đông, thành viên góp vốn là gì?</p>`,
    back: `<p class="tag">Hai trường hợp loại hình trong điều kiện cấp phép</p>
<ul>
  <li>Công ty cổ phần: có tối thiểu 02 cổ đông sáng lập, thành viên góp vốn là tổ chức.</li>
  <li>Công ty trách nhiệm hữu hạn một thành viên: chủ sở hữu phải là doanh nghiệp bảo hiểm, ngân hàng thương mại hoặc tổ chức nước ngoài đáp ứng điều kiện tại khoản 2 Điều 77 Luật Chứng khoán.</li>
</ul>
<p class="tag">Cơ cấu vốn góp tối thiểu</p>
<ul>
  <li>Tổng tỷ lệ vốn góp của các tổ chức tối thiểu là 65% vốn điều lệ.</li>
  <li>Trong đó, các tổ chức là doanh nghiệp bảo hiểm, ngân hàng thương mại sở hữu tối thiểu 30% vốn điều lệ.</li>
</ul>
<p class="src">Nguồn: slide 8 (mục loại hình tổ chức theo Luật Doanh nghiệp), 9 · Luật Chứng khoán 2019 (khoản 3 Điều 74; Điều 77)</p>`
  },
  {
    id: "cd3-04",
    front: `<p class="q">Vốn điều lệ tối thiểu để cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán theo từng nghiệp vụ là bao nhiêu?</p>`,
    back: `<p class="tag">Vốn điều lệ tối thiểu theo nghiệp vụ cơ bản</p>
<ul>
  <li>Môi giới chứng khoán: 25 tỷ đồng.</li>
  <li>Tự doanh chứng khoán: 50 tỷ đồng.</li>
  <li>Bảo lãnh phát hành chứng khoán: 165 tỷ đồng.</li>
  <li>Tư vấn đầu tư chứng khoán: 10 tỷ đồng.</li>
</ul>
<p class="tag">Lưu ý phân biệt</p>
<ul>
  <li>Đề nghị cấp phép nhiều nghiệp vụ thì vốn tối thiểu bằng tổng mức vốn tương ứng với từng nghiệp vụ; mức vốn điều lệ được quy định tại Điều 175 Nghị định 155/2020/NĐ-CP.</li>
  <li>120 tỷ đồng là vốn tối thiểu cấp cho chi nhánh công ty chứng khoán nước ngoài tại Việt Nam theo Luật Chứng khoán, không phải vốn điều lệ tối thiểu cho nghiệp vụ lưu ký của công ty chứng khoán trong nước.</li>
  <li>Điều kiện vốn để kinh doanh chứng khoán phái sinh quy định riêng: tự doanh phải có vốn chủ sở hữu trên 600 tỷ đồng, tư vấn phái sinh từ 250 tỷ đồng, kết hợp cả hai từ 800 tỷ đồng trở lên; đây không phải các mức vốn điều lệ trong danh mục nghiệp vụ cơ bản ở trên.</li>
</ul>
<p class="src">Nguồn: slide 17 (25 tỷ), 19 (50 tỷ), 20 (165 tỷ), 22 (10 tỷ), 24 (vốn phái sinh) · Luật Chứng khoán 2019 (khoản 1 Điều 74) · Nghị định 155/2020/NĐ-CP (Điều 175)</p>`
  },
  {
    id: "cd3-05",
    front: `<p class="q">Điều kiện đối với cổ đông, thành viên góp vốn thành lập công ty chứng khoán gồm những gì? Cổ phần của cổ đông sáng lập bị hạn chế chuyển nhượng như thế nào?</p>`,
    back: `<p class="tag">Điều kiện về cổ đông, thành viên góp vốn (Điều 74)</p>
<ul>
  <li>Cá nhân: không thuộc các trường hợp không được quyền thành lập và quản lý doanh nghiệp theo Luật Doanh nghiệp.</li>
  <li>Tổ chức: có tư cách pháp nhân, hoạt động hợp pháp; kinh doanh có lãi trong 02 năm liền trước năm đề nghị cấp phép; báo cáo tài chính năm gần nhất được kiểm toán với ý kiến chấp nhận toàn phần.</li>
  <li>Cổ đông, thành viên góp vốn sở hữu từ 10% trở lên vốn điều lệ của một công ty chứng khoán (và người có liên quan của họ) không sở hữu trên 5% vốn điều lệ của một công ty chứng khoán khác.</li>
  <li>Nhà đầu tư nước ngoài phải đáp ứng điều kiện tại Điều 77.</li>
</ul>
<p class="tag">Hạn chế chuyển nhượng</p>
<p>Cổ đông sáng lập, thành viên góp vốn khi thành lập không được chuyển nhượng cổ phần hoặc phần vốn góp trong thời hạn 03 năm kể từ ngày được cấp Giấy phép, trừ chuyển nhượng giữa các cổ đông sáng lập, thành viên góp vốn khi thành lập với nhau.</p>
<p class="src">Nguồn: slide 9 (điều kiện thành lập) · Luật Chứng khoán 2019 (khoản 2 Điều 74; khoản 4 Điều 91)</p>`
  },
  {
    id: "cd3-06",
    front: `<p class="q">Điều kiện về nhân sự và cơ sở vật chất để được cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán là gì? Tổng Giám đốc (Giám đốc) công ty chứng khoán phải đạt tiêu chuẩn nào?</p>`,
    back: `<p class="tag">Nhân sự và cơ sở vật chất (Điều 74)</p>
<ul>
  <li>Có Tổng Giám đốc (Giám đốc), tối thiểu 03 nhân viên có chứng chỉ hành nghề chứng khoán phù hợp cho mỗi nghiệp vụ đề nghị cấp phép và tối thiểu 01 nhân viên kiểm soát tuân thủ.</li>
  <li>Có trụ sở làm việc bảo đảm hoạt động kinh doanh chứng khoán; đủ cơ sở vật chất, kỹ thuật, thiết bị văn phòng, hệ thống công nghệ phù hợp với quy trình nghiệp vụ (sàn giao dịch, bảng điện tử, đường truyền, phần mềm giao dịch).</li>
</ul>
<p class="tag">Tiêu chuẩn Tổng Giám đốc (Giám đốc)</p>
<ul>
  <li>Không bị truy cứu trách nhiệm hình sự, chấp hành án phạt tù hoặc bị cấm hành nghề chứng khoán; không bị xử phạt vi phạm hành chính trong lĩnh vực chứng khoán trong 06 tháng gần nhất.</li>
  <li>Có tối thiểu 02 năm kinh nghiệm tại bộ phận nghiệp vụ của tổ chức tài chính, chứng khoán, ngân hàng, bảo hiểm hoặc bộ phận tài chính, kế toán, đầu tư của doanh nghiệp khác.</li>
  <li>Có chứng chỉ hành nghề phân tích tài chính hoặc chứng chỉ hành nghề quản lý quỹ.</li>
</ul>
<p class="src">Nguồn: slide 9, 17 · Luật Chứng khoán 2019 (khoản 4 và 5 Điều 74)</p>`
  },
  {
    id: "cd3-07",
    front: `<p class="q">Hồ sơ đề nghị cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán cần gồm những nhóm tài liệu nào? Luật quy định thời hạn xử lý hồ sơ đầy đủ, hợp lệ là bao lâu?</p>`,
    back: `<p class="tag">Hồ sơ (slide 9)</p>
<ul>
  <li>Giấy đề nghị cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán; thuyết minh cơ sở vật chất cho nghiệp vụ; phương án nhân sự; phương án hoạt động; dự thảo điều lệ công ty.</li>
  <li>Các tài liệu chứng minh về nguồn vốn; tình hình sản xuất kinh doanh của cổ đông, thành viên góp vốn; trình độ chuyên môn của đội ngũ quản lý.</li>
</ul>
<p class="tag">Thời hạn xử lý</p>
<ul>
  <li>Theo Luật Chứng khoán: trong thời hạn 30 ngày kể từ ngày nhận hồ sơ đầy đủ và hợp lệ, Ủy ban Chứng khoán Nhà nước cấp hoặc từ chối cấp Giấy phép; từ chối phải trả lời bằng văn bản và nêu rõ lý do.</li>
  <li>Các mốc 20 ngày, 30 ngày “chấp thuận nguyên tắc” và 90 ngày là trình tự được ghi trong slide 9; không gộp với thời hạn luật định 30 ngày và cần đối chiếu thủ tục hiện hành tại Điều 176–180 Nghị định 155/2020/NĐ-CP trước khi dùng để ôn mốc thời gian.</li>
  <li>Sau khi được cấp Giấy phép mới thực hiện đăng ký doanh nghiệp theo Luật Doanh nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 9 · Luật Chứng khoán 2019 (khoản 1 Điều 71; Điều 79)</p>`
  },
  {
    id: "cd3-08",
    front: `<p class="q">Công ty chứng khoán phải được Ủy ban Chứng khoán Nhà nước chấp thuận bằng văn bản trước khi thực hiện những hoạt động tổ chức nào?</p>`,
    back: `<p class="tag">Hoạt động phải chấp thuận trước (Điều 87)</p>
<ul>
  <li>Tạm ngừng hoạt động, trừ trường hợp tạm ngừng do bất khả kháng.</li>
  <li>Chào bán và niêm yết chứng khoán của chính công ty chứng khoán tại nước ngoài; đầu tư gián tiếp ra nước ngoài.</li>
  <li>Thành lập, đóng cửa chi nhánh, văn phòng đại diện trong nước và nước ngoài; thành lập công ty con tại nước ngoài; thay đổi nghiệp vụ kinh doanh tại chi nhánh; thành lập, đóng cửa phòng giao dịch.</li>
  <li>Thay đổi tên, địa điểm chi nhánh, văn phòng đại diện, phòng giao dịch.</li>
  <li>Cung cấp dịch vụ cho khách hàng vay tiền mua chứng khoán, cho vay chứng khoán, ứng trước tiền bán chứng khoán.</li>
</ul>
<p class="tag">Điều chỉnh Giấy phép</p>
<p>Thêm, bớt nghiệp vụ kinh doanh; thay đổi vốn điều lệ; thay đổi người đại diện theo pháp luật đều phải thực hiện thủ tục điều chỉnh Giấy phép theo quy định của Chính phủ.</p>
<p class="src">Nguồn: slide 9 (điều chỉnh Giấy phép: thêm, bớt nghiệp vụ) · Luật Chứng khoán 2019 (Điều 79, Điều 87)</p>`
  },
  {
    id: "cd3-09",
    front: `<p class="q">Nguyên tắc tổ chức và hoạt động của công ty chứng khoán gồm những nội dung nào?</p>`,
    back: `<p class="tag">Nguyên tắc theo slide 10</p>
<ul>
  <li>Tuân thủ và ban hành bộ quy tắc đạo đức nghề nghiệp.</li>
  <li>Tách biệt tài sản của công ty với tài sản của khách hàng để tránh xung đột lợi ích giữa công ty với khách hàng và giữa các khách hàng với nhau.</li>
  <li>Phòng giao dịch, chi nhánh, văn phòng đại diện là đơn vị thuộc công ty; tuân thủ nguyên tắc về quản trị công ty.</li>
  <li>Thành viên Hội đồng quản trị, Ban Giám đốc của công ty chứng khoán này không được làm thành viên Hội đồng quản trị, Ban Giám đốc của công ty chứng khoán khác.</li>
  <li>Nguyên tắc tài chính: bảo đảm yêu cầu về vốn, không được dùng tiền của khách hàng, tỷ lệ vốn khả dụng tối thiểu 180%.</li>
  <li>Phải ban hành quy trình nghiệp vụ, kiểm soát nội bộ, quản trị rủi ro cho các nghiệp vụ được cấp phép.</li>
</ul>
<p class="src">Nguồn: slide 10 · Luật Chứng khoán 2019 (khoản 1 Điều 89; Điều 92)</p>`
  },
  {
    id: "cd3-10",
    front: `<p class="q">Cơ cấu tổ chức của công ty chứng khoán gồm khối nghiệp vụ (front office), khối phụ trợ (back office) và các đơn vị trực thuộc nào? Văn phòng đại diện có được kinh doanh chứng khoán không?</p>`,
    back: `<p class="tag">Khối nghiệp vụ (front office)</p>
<ul>
  <li>Phòng môi giới; phòng tự doanh; phòng bảo lãnh phát hành; phòng tư vấn tài chính và tư vấn đầu tư.</li>
</ul>
<p class="tag">Khối phụ trợ (back office) hỗ trợ khối nghiệp vụ</p>
<ul>
  <li>Phòng nghiên cứu phát triển; phòng phân tích và thông tin thị trường; phòng công nghệ tin học; phòng pháp chế; phòng kế toán, thanh toán và kiểm soát nội bộ; phòng hành chính nhân sự.</li>
</ul>
<p class="tag">Đơn vị trực thuộc</p>
<ul>
  <li>Phòng giao dịch: hỗ trợ môi giới chứng khoán, tư vấn đầu tư chứng khoán, lưu ký chứng khoán và làm đại lý phân phối chứng khoán. Đại lý nhận lệnh (nhận và truyền lệnh về trụ sở chính hoặc chi nhánh) không còn.</li>
  <li>Chi nhánh: thực hiện các nghiệp vụ kinh doanh theo ủy quyền của công ty, thuộc phạm vi nghiệp vụ được cấp phép.</li>
  <li>Văn phòng đại diện: không được kinh doanh chứng khoán.</li>
</ul>
<p class="src">Nguồn: slide 12, 13, 14 · Luật Chứng khoán 2019 (Điều 87)</p>`
  },
  {
    id: "cd3-11",
    front: `<p class="q">Chứng chỉ hành nghề chứng khoán gồm những loại nào? Cá nhân được cấp chứng chỉ hành nghề chứng khoán phải đáp ứng điều kiện gì?</p>`,
    back: `<p class="tag">Ba loại chứng chỉ hành nghề chứng khoán</p>
<ul>
  <li>Chứng chỉ hành nghề môi giới chứng khoán.</li>
  <li>Chứng chỉ hành nghề phân tích tài chính.</li>
  <li>Chứng chỉ hành nghề quản lý quỹ.</li>
</ul>
<p class="tag">Điều kiện cấp chứng chỉ (Điều 97)</p>
<ul>
  <li>Có năng lực hành vi dân sự đầy đủ; không bị truy cứu trách nhiệm hình sự hoặc đang bị cấm hành nghề chứng khoán.</li>
  <li>Có trình độ từ đại học trở lên; có trình độ chuyên môn về chứng khoán.</li>
  <li>Đạt yêu cầu trong kỳ thi sát hạch cấp chứng chỉ phù hợp với loại chứng chỉ đề nghị cấp (gồm phần pháp luật và phần chuyên môn nghiệp vụ tương ứng).</li>
  <li>Người nước ngoài có chứng chỉ chuyên môn hoặc đã hành nghề hợp pháp ở nước ngoài phải đạt yêu cầu kỳ thi sát hạch pháp luật về chứng khoán và thị trường chứng khoán Việt Nam.</li>
</ul>
<p class="tag">Liên hệ</p>
<p>Nhân viên làm việc tại bộ phận nghiệp vụ phải có chứng chỉ hành nghề chứng khoán phù hợp với nghiệp vụ thực hiện.</p>
<p class="src">Nguồn: slide 16 (người hành nghề môi giới, phân tích tài chính, quản lý quỹ; nội dung thi) · Luật Chứng khoán 2019 (khoản 2 Điều 89; Điều 97, Điều 98)</p>`
  },
  {
    id: "cd3-12",
    front: `<p class="q">Nghiệp vụ môi giới chứng khoán là gì? Nêu quy trình thực hiện và các hành vi bị cấm khi làm môi giới.</p>`,
    back: `<p class="tag">Khái niệm và điều kiện</p>
<ul>
  <li>Môi giới chứng khoán là việc làm trung gian thực hiện mua, bán chứng khoán cho khách hàng (Điều 13 đến Điều 20 Thông tư 121/2020/TT-BTC).</li>
  <li>Điều kiện thực hiện: vốn điều lệ tối thiểu 25 tỷ đồng; nhân sự có chứng chỉ hành nghề; cơ sở vật chất gồm sàn giao dịch, bảng điện tử, đường truyền, hệ thống tin học và phần mềm giao dịch.</li>
</ul>
<p class="tag">Quy trình</p>
<ul>
  <li>Mở tài khoản cho khách hàng; lập phiếu lệnh, sổ lệnh; nhập lệnh tại quầy, tại sàn hoặc trực tuyến; thông báo kết quả; theo dõi, quản lý tài khoản. Kênh giao dịch: tại quầy, trực tuyến, tại phòng nhận lệnh và chi nhánh công ty.</li>
</ul>
<p class="tag">Hạn chế, cấm (slide 18)</p>
<ul>
  <li>Đưa ra ý kiến tăng, giảm giá chứng khoán không có căn cứ để lôi kéo khách hàng; thỏa thuận hoặc đưa ra lãi suất cụ thể hoặc chia sẻ lợi nhuận với khách hàng.</li>
  <li>Lập điểm giao dịch bên ngoài điểm được Ủy ban Chứng khoán Nhà nước chấp thuận để ký hợp đồng, nhận lệnh, thanh toán; giao dịch khi chưa được khách hàng ủy quyền; tiết lộ thông tin của khách hàng.</li>
</ul>
<p class="src">Nguồn: slide 17, 18 · Luật Chứng khoán 2019 (khoản 29 Điều 4; Điều 86, Điều 89, Điều 91) · Thông tư 121/2020/TT-BTC (Điều 13 đến Điều 20)</p>`
  },
  {
    id: "cd3-13",
    front: `<p class="q">Nghiệp vụ tự doanh chứng khoán là gì? Điều kiện thực hiện và yêu cầu tách biệt với môi giới như thế nào?</p>`,
    back: `<p class="tag">Khái niệm</p>
<ul>
  <li>Tự doanh chứng khoán là việc công ty chứng khoán tự mua, bán chứng khoán cho chính mình nhằm thu lợi nhuận, bình ổn giá, tạo lập thị trường; khác với mua, bán cổ phiếu quỹ và sửa lỗi giao dịch (Điều 22 Thông tư 121/2020/TT-BTC).</li>
</ul>
<p class="tag">Điều kiện và yêu cầu</p>
<ul>
  <li>Phải được cấp phép nghiệp vụ môi giới chứng khoán trước; vốn điều lệ tối thiểu 50 tỷ đồng; có nhân sự được cấp chứng chỉ hành nghề phù hợp với nghiệp vụ tự doanh.</li>
  <li>Tách biệt việc quản lý tài khoản tự doanh với tài khoản giao dịch của khách hàng; ưu tiên thực hiện lệnh của khách hàng trước lệnh của chính công ty.</li>
  <li>Điều kiện vốn để kinh doanh chứng khoán phái sinh là điều kiện riêng, không thay đổi mức vốn điều lệ cho nghiệp vụ tự doanh cơ bản (xem thẻ cd3-17).</li>
</ul>
<p class="tag">Quy trình (slide 19)</p>
<p>Phân tích, đánh giá thị trường chứng khoán và chứng khoán theo hướng từ trên xuống (top-down); xây dựng chiến lược kinh doanh ngắn hạn, trung hạn, dài hạn; cấp quyết định đầu tư và tỷ trọng do trưởng phòng, giám đốc hoặc hội đồng đầu tư quyết định.</p>
<p class="src">Nguồn: slide 19 · Luật Chứng khoán 2019 (khoản 30 Điều 4; khoản 2 Điều 72; khoản 5 Điều 89) · Thông tư 121/2020/TT-BTC (Điều 22)</p>`
  },
  {
    id: "cd3-14",
    front: `<p class="q">Nghiệp vụ bảo lãnh phát hành chứng khoán là gì? Nêu điều kiện thực hiện, giới hạn tổng giá trị hợp đồng bảo lãnh và hạn chế về quan hệ giữa công ty chứng khoán với tổ chức phát hành.</p>`,
    back: `<p class="tag">Khái niệm và điều kiện</p>
<ul>
  <li>Bảo lãnh phát hành là việc tổ chức bảo lãnh phát hành cam kết với tổ chức phát hành nhận mua một phần hoặc toàn bộ chứng khoán để bán lại, hoặc mua số chứng khoán còn lại chưa phân phối hết, hoặc hỗ trợ tổ chức phát hành trong việc phân phối chứng khoán ra công chúng (khoản 31 Điều 4; Điều 23 Thông tư 121/2020/TT-BTC).</li>
  <li>Điều kiện: vốn điều lệ tối thiểu 165 tỷ đồng; phải được cấp phép nghiệp vụ tự doanh trước; không bị đặt vào tình trạng kiểm soát, kiểm soát đặc biệt trong 03 tháng liền trước thời điểm ký hợp đồng bảo lãnh.</li>
  <li>Giới hạn quy mô: tổng giá trị các hợp đồng bảo lãnh phát hành không vượt quá 100% vốn chủ sở hữu của tổ chức bảo lãnh phát hành và không vượt quá 15 lần vốn điều lệ tại thời điểm cuối quý gần nhất.</li>
</ul>
<p class="tag">Hạn chế quan hệ với tổ chức phát hành (slide 20)</p>
<ul>
  <li>Không bảo lãnh phát hành khi có quan hệ sở hữu, kiểm soát với tổ chức phát hành ở mức chi phối, ví dụ công ty chứng khoán, công ty con của công ty chứng khoán hoặc người có liên quan sở hữu từ 10% vốn điều lệ của tổ chức phát hành, hoặc kiểm soát tổ chức phát hành, hoặc có quyền bổ nhiệm Tổng Giám đốc (Giám đốc).</li>
  <li>Một cổ đông nắm giữ tối thiểu 30% vốn điều lệ công ty chứng khoán không được nắm giữ từ 30% vốn của tổ chức phát hành; thành viên Hội đồng quản trị công ty chứng khoán không đồng thời là thành viên Hội đồng quản trị của tổ chức phát hành.</li>
</ul>
<p class="src">Nguồn: slide 20, 21 · Luật Chứng khoán 2019 (khoản 31 Điều 4; khoản 3 Điều 72) · Thông tư 121/2020/TT-BTC (Điều 23)</p>`
  },
  {
    id: "cd3-15",
    front: `<p class="q">Quy trình bảo lãnh phát hành diễn ra như thế nào? Phân biệt các loại hình bảo lãnh phát hành.</p>`,
    back: `<p class="tag">Quy trình thực hiện (slide 21)</p>
<ul>
  <li>Tổ chức phát hành yêu cầu bảo lãnh; ký hợp đồng tư vấn, bảo lãnh; đệ trình phương án bán và cam kết bảo lãnh; lập tổ hợp bảo lãnh phát hành; ký hợp đồng bảo lãnh.</li>
  <li>Nộp hồ sơ xin phép chào bán; thăm dò thị trường (roadshow); công bố phát hành và phân phát bản cáo bạch; phân phát phiếu đăng ký mua chứng khoán; nhận tiền đặt cọc.</li>
  <li>Khi Giấy phép chào bán có hiệu lực: phân phối chứng khoán trên cơ sở phiếu đăng ký trong thời hạn 90 ngày, không phân phối hết thêm tối đa 30 ngày; lưu ký chứng khoán; thanh toán; bình ổn thị trường.</li>
</ul>
<p class="tag">Các loại hình bảo lãnh</p>
<ul>
  <li>Cam kết chắc chắn: tổ chức bảo lãnh cam kết mua toàn bộ số chứng khoán chưa bán hết.</li>
  <li>Nỗ lực tối đa: tổ chức bảo lãnh chỉ nỗ lực phân phối, không cam kết mua số còn lại.</li>
  <li>Một phần hoặc tất cả số chứng khoán phát hành đều có thể là phạm vi bảo lãnh.</li>
</ul>
<p class="src">Nguồn: slide 21 · Luật Chứng khoán 2019 (khoản 31 Điều 4) · Thông tư 121/2020/TT-BTC (Điều 23)</p>`
  },
  {
    id: "cd3-16",
    front: `<p class="q">Nghiệp vụ tư vấn đầu tư chứng khoán là gì? Công ty chứng khoán phải thu thập thông tin gì của khách hàng và bị cấm làm gì khi tư vấn?</p>`,
    back: `<p class="tag">Khái niệm và điều kiện</p>
<ul>
  <li>Tư vấn đầu tư chứng khoán là việc cung cấp cho nhà đầu tư kết quả phân tích, báo cáo phân tích và khuyến nghị liên quan đến chứng khoán (Điều 24 Thông tư 121/2020/TT-BTC); vốn điều lệ tối thiểu 10 tỷ đồng.</li>
  <li>Nội dung tư vấn: chiến lược và kỹ thuật giao dịch; kết quả phân tích chứng khoán và thị trường chứng khoán. Không được tư vấn mã chứng khoán mà chính mình nắm giữ từ 10% vốn điều lệ trở lên.</li>
</ul>
<p class="tag">Quy trình: thu thập thông tin khách hàng được khách hàng xác nhận</p>
<ul>
  <li>Tình hình tài chính và thu nhập của khách hàng; mục tiêu đầu tư; khả năng chấp nhận rủi ro; kinh nghiệm và sự hiểu biết của khách hàng về đầu tư.</li>
</ul>
<p class="tag">Cấm khi tư vấn (câu hỏi thảo luận slide 29)</p>
<ul>
  <li>Đưa ra phân tích không có logic, không đáng tin cậy; thông tin sai sự thật.</li>
  <li>Bảo đảm kết quả đầu tư hoặc bảo đảm khách hàng không thua lỗ, trừ đầu tư vào chứng khoán có thu nhập cố định.</li>
  <li>Tư vấn không đúng với mục tiêu đầu tư và tình hình tài chính của khách hàng.</li>
</ul>
<p class="src">Nguồn: slide 22, 23, 29 · Luật Chứng khoán 2019 (khoản 32 Điều 4; khoản 6 Điều 89; khoản 1 Điều 91) · Thông tư 121/2020/TT-BTC (Điều 24)</p>`
  },
  {
    id: "cd3-17",
    front: `<p class="q">Các hoạt động khác của công ty chứng khoán ngoài bốn nghiệp vụ cơ bản là gì? Nêu điều kiện kinh doanh chứng khoán phái sinh và quy định về tài sản của khách hàng.</p>`,
    back: `<p class="tag">Kinh doanh chứng khoán phái sinh (slide 24)</p>
<ul>
  <li>Phải có bốn nghiệp vụ cơ bản trước đó; vốn điều lệ tối thiểu: tự doanh chứng khoán phái sinh 600 tỷ đồng, tư vấn đầu tư chứng khoán phái sinh 250 tỷ đồng, kết hợp cả hai từ 800 tỷ đồng trở lên.</li>
  <li>Nhân sự: lãnh đạo phụ trách nghiệp vụ và tối thiểu 05 người có chứng chỉ hành nghề chứng khoán phái sinh cho mỗi hoạt động.</li>
</ul>
<p class="tag">Tư vấn tài chính và hoạt động khác (slide 25, 27)</p>
<ul>
  <li>Tư vấn quản trị, tư vấn chiến lược doanh nghiệp; tư vấn tái cơ cấu doanh nghiệp, mua bán và sáp nhập doanh nghiệp, quản trị công ty cổ phần; tư vấn chào bán, niêm yết; tư vấn cổ phần hoá và xác định giá trị doanh nghiệp.</li>
  <li>Lưu ký chứng khoán: nhận ký gửi, bảo quản, chuyển giao chứng khoán, giúp khách hàng thực hiện các quyền liên quan đến quyền sở hữu; mỗi khách hàng chỉ được mở một tài khoản lưu ký, tài khoản lưu ký của khách hàng phải tách bạch với tài khoản lưu ký của công ty và không được dùng để phục vụ công ty hoặc bên thứ ba.</li>
  <li>Đăng ký chứng khoán; ủy thác quản lý tài khoản giao dịch chứng khoán; cho vay tiền, ứng trước tiền bán chứng khoán, giao dịch mua bán chứng khoán có kỳ hạn (repo); các dịch vụ tài chính khác phải báo cáo Ủy ban Chứng khoán Nhà nước bằng văn bản trước khi cung cấp.</li>
</ul>
<p class="tag">Tài sản của khách hàng (Điều 88)</p>
<p>Tiền gửi giao dịch chứng khoán, chứng khoán lưu ký, lưu giữ tại công ty chứng khoán và các quyền liên quan là tài sản thuộc quyền sở hữu của khách hàng, không phải tài sản của công ty chứng khoán; khi công ty chứng khoán giải thể hoặc phá sản phải hoàn trả cho khách hàng sau khi trừ đi nghĩa vụ nợ phải trả của khách hàng đối với công ty.</p>
<p class="src">Nguồn: slide 24, 25, 27 · Luật Chứng khoán 2019 (Điều 86, Điều 88) · Thông tư 121/2020/TT-BTC</p>`
  },
  {
    id: "cd3-18",
    front: `<p class="q">Quản lý an toàn tài chính của công ty chứng khoán gồm những hạn chế nào về vay nợ, cho vay và đầu tư? Tỷ lệ vốn khả dụng tối thiểu là bao nhiêu?</p>`,
    back: `<p class="tag">Hạn chế vay nợ và cho vay (slide 15)</p>
<ul>
  <li>Không được vay nợ vượt quá giới hạn: tỷ lệ nợ trên vốn chủ sở hữu không vượt quá 5/3 (không tính quỹ khen thưởng, dự phòng bồi thường thiệt hại cho nhà đầu tư, mất việc làm, tiền gửi của khách hàng); nợ ngắn hạn không vượt quá tài sản ngắn hạn.</li>
  <li>Không được cho vay trong các trường hợp: khách hàng vay chứng khoán trừ ký quỹ; thanh toán cho bên thứ ba; cổ đông lớn, thành viên Ban kiểm soát, Hội đồng quản trị vay.</li>
</ul>
<p class="tag">Hạn chế đầu tư (slide 15)</p>
<ul>
  <li>Không dùng quá 70% vốn chủ sở hữu đầu tư vào trái phiếu doanh nghiệp, cổ phiếu niêm yết và dự án kinh doanh; không quá 20% vốn chủ sở hữu vào công ty chưa niêm yết.</li>
  <li>Mua, đầu tư bất động sản không quá 50% giá trị tổng tài sản; đầu tư không quá 5% vốn điều lệ vào một công ty chứng khoán khác; đầu tư chứng chỉ quỹ đóng không quá 15%.</li>
  <li>Không được góp vốn thành lập, mua cổ phần, phần vốn góp của một công ty chứng khoán khác tại Việt Nam, trừ mua để hợp nhất, sáp nhập hoặc sở hữu không quá 5% số cổ phiếu có quyền biểu quyết của công ty chứng khoán niêm yết, đăng ký giao dịch.</li>
</ul>
<p class="tag">Chỉ tiêu an toàn tài chính</p>
<ul>
  <li>Phải bảo đảm các chỉ tiêu an toàn tài chính; tỷ lệ vốn khả dụng tối thiểu 180% theo Thông tư 91/2020/TT-BTC, mức cao hơn áp dụng cho nghiệp vụ và tổ chức liên quan đến thị trường chứng khoán phái sinh.</li>
  <li>Không đáp ứng chỉ tiêu an toàn tài chính thì bị Ủy ban Chứng khoán Nhà nước đưa vào diện cảnh báo, kiểm soát, kiểm soát đặc biệt và áp dụng biện pháp xử lý.</li>
</ul>
<p class="src">Nguồn: slide 10, 15 · Luật Chứng khoán 2019 (khoản 6 Điều 91; Điều 92) · Thông tư 91/2020/TT-BTC</p>`
  },
  {
    id: "cd3-19",
    front: `<p class="q">Khi nào công ty chứng khoán bị đình chỉ hoạt động, bị thu hồi Giấy phép? Việc tổ chức lại công ty chứng khoán phải đáp ứng điều kiện gì?</p>`,
    back: `<p class="tag">Duy trì điều kiện và khắc phục (Điều 85)</p>
<ul>
  <li>Phải duy trì điều kiện cấp Giấy phép (vốn, nhân sự, cơ sở vật chất); trong khi khắc phục: không mở rộng hoạt động kinh doanh, không chia lợi nhuận, không mua lại cổ phiếu (trừ mua lại cổ phiếu của người lao động và sửa lỗi giao dịch).</li>
  <li>Trong 30 ngày kể từ ngày không đáp ứng điều kiện phải thông qua phương án khắc phục và báo cáo Ủy ban Chứng khoán Nhà nước; thời hạn khắc phục tối đa 06 tháng đối với điều kiện vốn chủ sở hữu, tối đa 03 tháng đối với điều kiện khác.</li>
</ul>
<p class="tag">Đình chỉ hoạt động (Điều 94)</p>
<ul>
  <li>Hồ sơ cấp, bổ sung Giấy phép có thông tin sai sự thật; không khắc phục được tình trạng an toàn tài chính; hoạt động sai mục đích hoặc không đúng nội dung Giấy phép; hết thời hạn khắc phục vẫn không đáp ứng điều kiện.</li>
  <li>Sau 06 tháng kể từ ngày quyết định đình chỉ có hiệu lực, nếu không khắc phục được thì bị rút nghiệp vụ kinh doanh bị đình chỉ; trong thời gian đình chỉ không được ký mới, gia hạn hợp đồng của nghiệp vụ bị đình chỉ.</li>
</ul>
<p class="tag">Thu hồi Giấy phép và tổ chức lại (Điều 93, 95)</p>
<ul>
  <li>Thu hồi khi: không hoạt động trong 12 tháng kể từ ngày được cấp Giấy phép; tự nguyện đề nghị rút Giấy phép; bị rút toàn bộ nghiệp vụ; không khắc phục vi phạm trong 60 ngày đối với trường hợp thông tin sai sự thật, hoạt động sai mục đích; giải thể, phá sản, hợp nhất, chia, sáp nhập.</li>
  <li>Tổ chức lại phải được Ủy ban Chứng khoán Nhà nước chấp thuận trước (xử lý trong 30 ngày), không được ảnh hưởng đến quyền, lợi ích hợp pháp của khách hàng và bảo đảm giao dịch liên tục, thông suốt, an toàn; công ty hình thành sau tổ chức lại phải làm thủ tục cấp, điều chỉnh Giấy phép.</li>
</ul>
<p class="src">Nguồn: slide 3 (tổ chức lại: tăng, giảm nghiệp vụ, mua bán và sáp nhập), 9 (điều chỉnh, đình chỉ Giấy phép) · Luật Chứng khoán 2019 (Điều 85, Điều 93, Điều 94, Điều 95)</p>`
  },
  {
    id: "cd3-20",
    front: `<p class="q">Người nội bộ và người có liên quan của công ty chứng khoán, tổ chức phát hành là ai? Vì sao hai khái niệm này quan trọng khi áp dụng hạn chế bảo lãnh phát hành và hạn chế cho vay?</p>`,
    back: `<p class="tag">Người có quan hệ gia đình (Phụ lục)</p>
<ul>
  <li>Gồm vợ, chồng; bố đẻ, mẹ đẻ, bố nuôi, mẹ nuôi; bố chồng, mẹ chồng, bố vợ, mẹ vợ; con đẻ, con nuôi, con rể, con dâu; anh ruột, chị ruột, em ruột; anh rể, em rể, chị dâu, em dâu và anh, chị, em ruột của vợ hoặc chồng.</li>
</ul>
<p class="tag">Người có liên quan theo Luật Chứng khoán (Phụ lục)</p>
<ul>
  <li>Doanh nghiệp và người nội bộ của doanh nghiệp đó; doanh nghiệp và tổ chức, cá nhân sở hữu trên 10% số cổ phiếu có quyền biểu quyết hoặc vốn góp của doanh nghiệp;</li>
  <li>Tổ chức, cá nhân kiểm soát lẫn nhau hoặc cùng chịu chung một sự kiểm soát; cá nhân với người có quan hệ gia đình nêu trên; công ty quản lý quỹ với các quỹ do công ty quản lý; quan hệ hợp đồng đại diện; và các trường hợp Luật Doanh nghiệp quy định.</li>
</ul>
<p class="tag">Người nội bộ (Phụ lục)</p>
<ul>
  <li>Là người giữ vị trí quan trọng trong bộ máy quản trị, điều hành của doanh nghiệp, quỹ đại chúng, công ty chứng khoán: Chủ tịch Hội đồng quản trị, thành viên Hội đồng quản trị, người đại diện theo pháp luật, Tổng Giám đốc (Giám đốc), Phó Tổng Giám đốc (Phó Giám đốc), Giám đốc tài chính, Kế toán trưởng, Trưởng Ban kiểm soát, thành viên Ban kiểm soát, thư ký công ty, người phụ trách quản trị công ty, người được ủy quyền công bố thông tin.</li>
</ul>
<p class="tag">Liên hệ với công ty chứng khoán</p>
<ul>
  <li>Hạn chế bảo lãnh phát hành: công ty chứng khoán, công ty con hoặc người có liên quan sở hữu từ 10% vốn điều lệ của tổ chức phát hành thì không được bảo lãnh phát hành cho tổ chức đó.</li>
  <li>Hạn chế cho vay và giao dịch: cổ đông lớn, thành viên Ban kiểm soát, Hội đồng quản trị thuộc diện bị hạn chế cho vay; người nội bộ và người có liên quan là đối tượng bị giám sát về xung đột lợi ích và giao dịch.</li>
</ul>
<p class="src">Nguồn: Phụ lục Thông tin bổ sung (slide 1 đến 5) · Luật Chứng khoán 2019 (Điều 4); slide 15, 20 chuyên đề công ty chứng khoán</p>`
  },
  {
    id: "cd4-s7-chao-ban-cong-chung-rieng-le",
    front: `<p class="q">Chào bán chứng khoán ra công chúng và chào bán riêng lẻ được phân biệt theo tiêu chí nào?</p>`,
    back: `<p class="tag">Hai loại chào bán (khoản 19, 20 Điều 4 Luật Chứng khoán)</p>
<ul>
  <li><strong>Chào bán ra công chúng</strong> thuộc một trong các trường hợp: qua phương tiện thông tin đại chúng; cho từ 100 nhà đầu tư trở lên không kể nhà đầu tư chứng khoán chuyên nghiệp; cho các nhà đầu tư không xác định.</li>
  <li><strong>Chào bán riêng lẻ</strong> là chào bán không thuộc trường hợp qua phương tiện thông tin đại chúng, gồm: cho dưới 100 nhà đầu tư không kể nhà đầu tư chứng khoán chuyên nghiệp; hoặc chỉ chào bán cho nhà đầu tư chứng khoán chuyên nghiệp.</li>
  <li>Mốc đếm “100 nhà đầu tư” không kể nhà đầu tư chứng khoán chuyên nghiệp là tiêu chí phân biệt quan trọng nhất.</li>
</ul>
<p class="src">Nguồn: slide 7 · Luật Chứng khoán 2019 (khoản 19, 20 Điều 4)</p>`
  },
  {
    id: "cd4-s8-so-sanh-rieng-le-ra-cong-chung",
    front: `<p class="q">So sánh chào bán riêng lẻ và chào bán ra công chúng theo đối tượng chào bán, điều kiện lãi/lỗ, thẩm quyền và công bố thông tin.</p>`,
    back: `<p class="tag">Chào bán riêng lẻ</p>
<ul>
  <li>Đối tượng: nhà đầu tư chứng khoán chuyên nghiệp, nhà đầu tư chiến lược; điều kiện lãi/lỗ: không quy định.</li>
  <li>Thẩm quyền: Đại hội đồng cổ đông; cơ quan đăng ký kinh doanh với công ty chưa đại chúng theo Luật Doanh nghiệp, Ủy ban Chứng khoán Nhà nước với công ty đại chúng, công ty chứng khoán, công ty quản lý quỹ.</li>
  <li>Công bố thông tin ít hơn, chi phí thấp hơn.</li>
</ul>
<p class="tag">Chào bán ra công chúng</p>
<ul>
  <li>Đối tượng: mọi nhà đầu tư (từ 100 nhà đầu tư trở lên không kể chuyên nghiệp).</li>
  <li>Điều kiện lãi/lỗ: chào bán lần đầu phải có lãi và không lỗ lũy kế; chào bán thêm phải có lãi năm liền trước và không lỗ lũy kế.</li>
  <li>Thẩm quyền: Đại hội đồng cổ đông thông qua phương án và Ủy ban Chứng khoán Nhà nước cấp Giấy chứng nhận đăng ký; công bố thông tin nghiêm ngặt hơn, chi phí cao hơn.</li>
</ul>
<p class="src">Nguồn: slide 8 · Luật Chứng khoán 2019 · Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "cd4-s9-10-dk-chao-ban-rieng-le",
    front: `<p class="q">Điều kiện chào bán cổ phiếu riêng lẻ của công ty đại chúng, công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán?</p>`,
    back: `<p class="tag">Điều kiện chào bán riêng lẻ (Điều 31 Luật Chứng khoán)</p>
<ul>
  <li>Đại hội đồng cổ đông thông qua phương án phát hành và sử dụng tiền thu được; xác định rõ tiêu chí nhà đầu tư, số lượng cổ phiếu, giá chào bán hoặc nguyên tắc xác định giá.</li>
  <li>Đối tượng tham gia chỉ gồm nhà đầu tư chiến lược và nhà đầu tư chứng khoán chuyên nghiệp (Điều 11 Luật Chứng khoán, sửa đổi bởi Luật 56/2024/QH15).</li>
  <li>Hạn chế chuyển nhượng tối thiểu 03 năm đối với nhà đầu tư chiến lược và tối thiểu 01 năm đối với nhà đầu tư chứng khoán chuyên nghiệp kể từ hoàn thành đợt chào bán (trừ chuyển nhượng giữa các nhà đầu tư chứng khoán chuyên nghiệp, bản án/quyết định của Tòa án, quyết định Trọng tài hoặc thừa kế).</li>
  <li>Các đợt chào bán phải cách nhau ít nhất 06 tháng kể từ ngày kết thúc đợt gần nhất; tuân thủ tỷ lệ sở hữu của nhà đầu tư nước ngoài.</li>
</ul>
<p class="src">Nguồn: slide 9, 10 · Luật Chứng khoán 2019 (Điều 11, Điều 31)</p>`
  },
  {
    id: "cd4-s11-12-chao-ban-duoi-menh-gia",
    front: `<p class="q">Công ty đại chúng chào bán cổ phiếu riêng lẻ dưới mệnh giá phải đáp ứng những điều kiện nào?</p>`,
    back: `<p class="tag">Điều kiện chào bán dưới mệnh giá</p>
<ul>
  <li>Bảo đảm không vi phạm quy định về sở hữu chéo của Luật Doanh nghiệp; Đại hội đồng cổ đông thông qua phương án phát hành và sử dụng tiền, xác định rõ tiêu chí và số lượng nhà đầu tư; các đợt cách nhau ít nhất 06 tháng; tuân thủ tỷ lệ sở hữu nước ngoài.</li>
  <li>Giá cổ phiếu trên hệ thống giao dịch chứng khoán thấp hơn mệnh giá, giá được tính bằng bình quân giá tham chiếu của 60 ngày giao dịch liên tiếp liền trước ngày chốt danh sách cổ đông để lấy ý kiến hoặc họp Đại hội đồng cổ đông thông qua phương án phát hành.</li>
  <li>Có đủ thặng dư vốn cổ phần căn cứ Báo cáo tài chính năm gần nhất được kiểm toán đủ bù đắp phần thặng dư âm phát sinh do chào bán cổ phiếu dưới mệnh giá.</li>
</ul>
<p class="src">Nguồn: slide 11, 12 · Luật Chứng khoán 2019 (Điều 31) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd4-s17-18-dk-ipo",
    front: `<p class="q">Điều kiện chào bán cổ phiếu lần đầu ra công chúng (IPO) của công ty cổ phần?</p>`,
    back: `<p class="tag">Điều kiện IPO (khoản 1 Điều 15 Luật Chứng khoán)</p>
<ul>
  <li>Vốn điều lệ đã góp từ 30 tỷ đồng trở lên; hoạt động kinh doanh 02 năm liên tục liền trước năm đăng ký phải có lãi, đồng thời không có lỗ lũy kế tính đến năm đăng ký.</li>
  <li>Có phương án phát hành và phương án sử dụng vốn được Đại hội đồng cổ đông thông qua.</li>
  <li>Tối thiểu 15% số cổ phiếu có quyền biểu quyết phải bán cho ít nhất 100 nhà đầu tư không phải cổ đông lớn; tỷ lệ này là 10% nếu vốn điều lệ từ 1.000 tỷ đồng trở lên.</li>
  <li>Có công ty chứng khoán tư vấn hồ sơ (trừ khi tổ chức phát hành là công ty chứng khoán); mở tài khoản phong tỏa; cam kết niêm yết hoặc đăng ký giao dịch sau đợt chào bán.</li>
  <li>Cổ đông lớn cam kết cùng nhau nắm giữ ít nhất 20% vốn điều lệ trong tối thiểu 01 năm; tổ chức phát hành không thuộc trường hợp bị truy cứu trách nhiệm hình sự hoặc kết án chưa xóa án tích về tội xâm phạm trật tự quản lý kinh tế.</li>
</ul>
<p class="src">Nguồn: slide 17, 18 · Luật Chứng khoán 2019 (khoản 1 Điều 15)</p>`
  },
  {
    id: "cd4-s23-dk-chao-ban-them-fpo",
    front: `<p class="q">Điều kiện chào bán thêm cổ phiếu ra công chúng khác chào bán lần đầu ở điểm nào?</p>`,
    back: `<p class="tag">Điều kiện chào bán thêm (khoản 2 Điều 15 Luật Chứng khoán)</p>
<ul>
  <li>Hoạt động kinh doanh của năm liền trước năm đăng ký phải có lãi, đồng thời không có lỗ lũy kế (chỉ 01 năm, so với IPO là 02 năm).</li>
  <li>Giá trị cổ phiếu phát hành thêm theo mệnh giá không lớn hơn tổng giá trị cổ phiếu đang lưu hành theo mệnh giá — trừ trường hợp bảo lãnh phát hành cam kết chắc chắn, phát hành tăng vốn từ nguồn vốn chủ sở hữu, phát hành để hoán đổi, hợp nhất, sáp nhập.</li>
  <li>Chào bán nhằm huy động vốn thực hiện dự án: số cổ phiếu bán được phải đạt tối thiểu 70% số dự kiến chào bán (trừ trường hợp chào bán cho cổ đông hiện hữu theo tỷ lệ sở hữu) và phải có phương án bù đắp phần thiếu hụt vốn dự kiến.</li>
  <li>Đồng thời đáp ứng các điều kiện tương ứng của chào bán lần đầu.</li>
</ul>
<p class="src">Nguồn: slide 17, 23 · Luật Chứng khoán 2019 (khoản 2 Điều 15)</p>`
  },
  {
    id: "cd4-s24-ipo-gan-niem-yet",
    front: `<p class="q">IPO gắn với niêm yết được thực hiện thế nào? Khi nào tổ chức phát hành chính thức trở thành công ty đại chúng?</p>`,
    back: `<p class="tag">IPO gắn niêm yết/đăng ký giao dịch</p>
<ul>
  <li>Khi nộp hồ sơ đăng ký chào bán chứng khoán ra công chúng đến Ủy ban Chứng khoán Nhà nước, tổ chức phát hành đồng thời phải nộp hồ sơ đăng ký niêm yết hoặc đăng ký giao dịch chứng khoán (trừ trường hợp chào bán chứng chỉ quỹ mở).</li>
  <li>Tổ chức phát hành phải hoàn thiện hồ sơ đăng ký niêm yết hoặc đăng ký giao dịch trong thời hạn 30 ngày kể từ ngày kết thúc đợt chào bán.</li>
  <li>Đợt chào bán thành công thì tổ chức chính thức trở thành công ty đại chúng kể từ thời điểm đó.</li>
</ul>
<p class="src">Nguồn: slide 24 · Luật Chứng khoán 2019 (điểm đ khoản 1 Điều 34)</p>`
  },
  {
    id: "cd4-s29-30-dk-trai-phieu-ra-cong-chung",
    front: `<p class="q">Điều kiện chào bán trái phiếu ra công chúng?</p>`,
    back: `<p class="tag">Điều kiện chào bán trái phiếu ra công chúng</p>
<ul>
  <li>Vốn điều lệ đã góp tại thời điểm đăng ký chào bán từ 30 tỷ đồng trở lên tính theo giá trị ghi trên sổ kế toán.</li>
  <li>Hoạt động kinh doanh năm liền trước năm đăng ký phải có lãi, không có lỗ lũy kế tính đến năm đăng ký, không có khoản nợ phải trả quá hạn trên 01 năm.</li>
  <li>Có phương án phát hành và phương án sử dụng, trả nợ vốn thu được từ đợt chào bán được Đại hội đồng cổ đông, Hội đồng quản trị, Hội đồng thành viên hoặc Chủ sở hữu công ty thông qua; có cam kết thực hiện nghĩa vụ với nhà đầu tư.</li>
  <li>Có công ty chứng khoán tư vấn hồ sơ (trừ khi tổ chức phát hành là công ty chứng khoán); không thuộc trường hợp bị truy cứu trách nhiệm hình sự hoặc kết án chưa xóa án tích về tội xâm phạm trật tự quản lý kinh tế.</li>
  <li>Đáp ứng quy định của Chính phủ về đại diện người sở hữu trái phiếu, hệ số nợ, giá trị phát hành trên vốn chủ sở hữu và xếp hạng tín nhiệm; mở tài khoản phong tỏa; cam kết và thực hiện niêm yết trái phiếu sau đợt chào bán.</li>
</ul>
<p class="src">Nguồn: slide 29, 30 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd4-s26-dk-chung-chi-quy-ra-cong-chung",
    front: `<p class="q">Điều kiện chào bán chứng chỉ quỹ ra công chúng?</p>`,
    back: `<p class="tag">Điều kiện chào bán chứng chỉ quỹ ra công chúng</p>
<ul>
  <li>Tổng giá trị chứng chỉ quỹ đăng ký chào bán từ 50 tỷ đồng trở lên.</li>
  <li>Có phương án phát hành và phương án đầu tư số vốn thu được từ đợt chào bán.</li>
  <li>Chứng chỉ quỹ phải được giám sát bởi ngân hàng giám sát và phải được niêm yết trên hệ thống giao dịch chứng khoán sau khi kết thúc đợt chào bán, trừ trường hợp chào bán chứng chỉ quỹ mở.</li>
</ul>
<p class="src">Nguồn: slide 26 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd4-s31-dang-ky-nhieu-dot",
    front: `<p class="q">Đăng ký chào bán chứng khoán ra công chúng cho nhiều đợt có điều kiện gì và giới hạn thời gian ra sao?</p>`,
    back: `<p class="tag">Chào bán nhiều đợt</p>
<ul>
  <li>Đáp ứng các điều kiện tương ứng về chào bán cổ phiếu, trái phiếu ra công chúng.</li>
  <li>Có nhu cầu huy động vốn làm nhiều đợt phù hợp với dự án đầu tư hoặc kế hoạch sản xuất kinh doanh được cấp có thẩm quyền phê duyệt (trừ trường hợp tổ chức phát hành là tổ chức tín dụng); có kế hoạch chào bán nêu rõ số lượng và thời gian dự kiến của từng đợt.</li>
  <li>Thời gian chào bán của từng đợt không kéo dài quá 90 ngày; khoảng cách giữa đợt chào bán sau với đợt chào bán trước không quá 12 tháng.</li>
</ul>
<p class="src">Nguồn: slide 31 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd4-s49-53-trinh-tu-phan-phoi",
    front: `<p class="q">Trình tự xét duyệt hồ sơ và phân phối chứng khoán chào bán ra công chúng diễn ra trong các thời hạn nào?</p>`,
    back: `<p class="tag">1 · Xét duyệt hồ sơ</p>
<ul>
  <li>Trong 7 ngày làm việc kể từ nhận hồ sơ, Ủy ban Chứng khoán Nhà nước yêu cầu sửa đổi, bổ sung nếu có; thời gian sửa đổi không tính vào thời hạn giải quyết.</li>
  <li>Tổ chức phát hành phải hoàn chỉnh hồ sơ trong 60 ngày kể từ văn bản yêu cầu bổ sung (đối với chào mua công khai là 15 ngày); quá hạn thì dừng xem xét hồ sơ.</li>
  <li>Trong 30 ngày kể từ nhận hồ sơ đầy đủ, Ủy ban Chứng khoán Nhà nước cấp Giấy chứng nhận đăng ký chào bán; từ chối phải nêu rõ lý do bằng văn bản.</li>
</ul>
<p class="tag">2 · Phân phối chứng khoán</p>
<ul>
  <li>Tiền mua chứng khoán phải vào tài khoản phong tỏa; thời hạn đăng ký mua tối thiểu 20 ngày; đăng ký mua vượt số lượng được phép thì phân phối theo tỷ lệ đăng ký của từng nhà đầu tư.</li>
  <li>Hoàn thành phân phối trong 90 ngày kể từ ngày Giấy chứng nhận có hiệu lực (gia hạn tối đa thêm 30 ngày); báo cáo kết quả cho Ủy ban Chứng khoán Nhà nước trong 10 ngày kể từ kết thúc đợt chào bán kèm xác nhận của ngân hàng nơi mở tài khoản phong tỏa.</li>
  <li>Chuyển giao chứng khoán cho người mua trong 30 ngày kể từ ngày kết thúc đợt chào bán.</li>
</ul>
<p class="src">Nguồn: slide 49, 52, 53 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd4-s54-57-dinh-chi-huy-bo-chao-ban",
    front: `<p class="q">Khi nào Ủy ban Chứng khoán Nhà nước đình chỉ, hủy bỏ đợt chào bán ra công chúng? Hậu quả về tiền của nhà đầu tư?</p>`,
    back: `<p class="tag">Đình chỉ tối đa 60 ngày (Điều 27 Luật Chứng khoán)</p>
<ul>
  <li>Đình chỉ khi hồ sơ có thông tin sai lệch, bỏ sót nội dung quan trọng ảnh hưởng quyết định đầu tư hoặc phân phối không đúng quy định.</li>
  <li>Trong 7 ngày kể từ ngày bị đình chỉ, tổ chức phát hành phải công bố việc đình chỉ; thu hồi chứng khoán đã phát hành nếu nhà đầu tư yêu cầu và hoàn trả tiền trong 15 ngày kể từ ngày nhận yêu cầu. Khắc phục xong thì được tiếp tục chào bán (công bố hủy đình chỉ trong 7 ngày).</li>
</ul>
<p class="tag">Hủy bỏ đợt chào bán (Điều 28 Luật Chứng khoán)</p>
<ul>
  <li>Quá 60 ngày không khắc phục được thiếu sót dẫn đến đình chỉ thì Ủy ban Chứng khoán Nhà nước hủy bỏ đợt chào bán.</li>
  <li>Trong 7 ngày kể từ ngày bị hủy bỏ: công bố việc hủy bỏ; thu hồi chứng khoán đã phát hành, hoàn trả tiền cho nhà đầu tư trong 15 ngày kể từ ngày hủy bỏ; quá thời hạn phải bồi thường thiệt hại cho nhà đầu tư theo cam kết.</li>
</ul>
<p class="src">Nguồn: slide 54–57 · Luật Chứng khoán 2019 (Điều 27, Điều 28)</p>`
  },
  {
    id: "cd4-s74-76-chao-mua-cong-khai",
    front: `<p class="q">Trường hợp nào phải chào mua công khai cổ phiếu công ty đại chúng? Các ngưỡng sở hữu là bao nhiêu?</p>`,
    back: `<p class="tag">Ngưỡng phải chào mua công khai (và đăng ký với Ủy ban Chứng khoán Nhà nước)</p>
<ul>
  <li>Dự kiến mua dẫn đến trực tiếp hoặc gián tiếp sở hữu đạt từ 25% trở lên số cổ phiếu có quyền biểu quyết của một công ty đại chúng (hoặc chứng chỉ quỹ đóng đang lưu hành của một quỹ đóng).</li>
  <li>Đang nắm giữ từ 25% trở lên và dự kiến mua tiếp đạt hoặc vượt các mức 35%, 45%, 55%, 65%, 75%.</li>
  <li>Đã chào mua công khai toàn bộ số cổ phiếu có quyền biểu quyết, sau đó nắm giữ từ 80% trở lên thì phải mua tiếp số cổ phiếu do cổ đông còn lại nắm giữ trong 30 ngày theo giá và phương thức thanh toán tương tự đợt chào mua.</li>
</ul>
<p class="tag">Trình tự cốt lõi</p>
<ul>
  <li>Tổ chức, cá nhân chào mua gửi hồ sơ đến Ủy ban Chứng khoán Nhà nước đồng thời gửi công ty mục tiêu; công ty mục tiêu công bố thông tin trong 03 ngày; Ủy ban Chứng khoán Nhà nước thông báo kết quả trong 15 ngày kể từ nhận đủ hồ sơ hợp lệ (từ chối phải nêu lý do).</li>
  <li>Chào mua bằng tiền: có xác nhận bảo lãnh thanh toán của tổ chức tín dụng hoặc xác nhận tài khoản phong tỏa đủ tiền, văn bản xác nhận của công ty chứng khoán làm đại lý chào mua. Chào mua bằng cổ phiếu thực hiện theo Nghị định 155/2020/NĐ-CP.</li>
</ul>
<p class="src">Nguồn: slide 74–76 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP (Điều 54)</p>`
  },
  {
    id: "cd4-s65-70-xu-phat-chao-ban",
    front: `<p class="q">Mức phạt hành chính trọng tâm với vi phạm hồ sơ và thực hiện chào bán chứng khoán ra công chúng?</p>`,
    back: `<p class="tag">Vi phạm hồ sơ đăng ký chào bán ra công chúng — Điều 9</p>
<ul>
  <li>Không sửa đổi, bổ sung khi phát hiện thông tin không chính xác, bỏ sót hoặc có thông tin liên quan: phạt tiền 100–150 triệu đồng.</li>
  <li>Lập hoặc xác nhận hồ sơ có thông tin sai lệch, sai sự thật hoặc che giấu sự thật: phạt tiền 400–500 triệu đồng.</li>
  <li>Làm giả giấy tờ, xác nhận trên giấy tờ giả mạo chứng minh đủ điều kiện chào bán: phạt tiền 2.500–3.000 triệu đồng và tịch thu giấy tờ giả.</li>
</ul>
<p class="tag">Vi phạm thực hiện chào bán ra công chúng — Điều 10</p>
<ul>
  <li>Chào bán khi chưa đủ điều kiện, không nộp hồ sơ hoặc chưa được cấp giấy chứng nhận: phạt tiền 500–600 triệu đồng.</li>
  <li>Chào bán không đúng phương án hoặc thay đổi phương án sử dụng tiền không đúng thẩm quyền, kể cả khi mức thay đổi được Đại hội đồng cổ đông ủy quyền đạt từ 50% trở lên: phạt tiền 300–400 triệu đồng.</li>
  <li>Biện pháp thu hồi chứng khoán và hoàn trả tiền cộng lãi phụ thuộc đúng khoản vi phạm: khoản 5 Điều 9 yêu cầu hoàn trả cộng lãi trong thời hạn 60 ngày đối với hành vi tại khoản 2, 3; khoản 8 Điều 10 quy định thu hồi, hoàn trả cộng lãi với các trường hợp được liệt kê ở khoản 4–6. Không gộp một thời hạn hay biện pháp cho mọi hành vi.</li>
</ul>
<p class="src">Nguồn: slide 65–70 (đối chiếu, cập nhật theo luật hiện hành) · Nghị định 156/2020/NĐ-CP (Điều 9, Điều 10), được sửa đổi bởi Nghị định 128/2021/NĐ-CP và Nghị định 306/2025/NĐ-CP · Văn bản hợp nhất 17/VBHN-BTC</p>`
  },
  {
    id: "cd5-01",
    front: `<p class="q">Phát biểu nào đúng về công ty quản lý quỹ đầu tư chứng khoán, quỹ đầu tư chứng khoán và công ty đầu tư chứng khoán?</p><p class="q">A. Cả ba đều trực tiếp thực hiện nghiệp vụ môi giới chứng khoán<br>B. Quỹ đầu tư chứng khoán và công ty quản lý quỹ đều có tư cách pháp nhân như một công ty cổ phần<br>C. Công ty quản lý quỹ là tổ chức kinh doanh chứng khoán được cấp phép quản lý quỹ và danh mục đầu tư; quỹ đầu tư chứng khoán là tài sản hình thành từ vốn góp của nhà đầu tư để đầu tư chứng khoán, không có tư cách pháp nhân; công ty đầu tư chứng khoán được tổ chức theo loại hình công ty cổ phần để đầu tư chứng khoán<br>D. Quỹ đầu tư chứng khoán tự quản lý tài sản của mình không cần công ty quản lý quỹ</p>`,
    back: `<p class="tag">Đáp án: C</p><ul><li><strong>Công ty quản lý quỹ đầu tư chứng khoán</strong> là tổ chức kinh doanh chứng khoán được cấp Giấy phép thành lập và hoạt động, nhân danh mình quản lý tài sản của quỹ và của khách hàng ủy thác.</li><li><strong>Quỹ đầu tư chứng khoán</strong> là tài sản được hình thành từ vốn góp của nhà đầu tư để đầu tư chứng khoán, <strong>không có tư cách pháp nhân</strong>; tài sản của quỹ tách biệt với tài sản của công ty quản lý quỹ và của nhà đầu tư.</li><li><strong>Công ty đầu tư chứng khoán</strong> là quỹ đầu tư chứng khoán được tổ chức theo loại hình <strong>công ty cổ phần</strong> để đầu tư chứng khoán, nên có tư cách pháp nhân khác với quỹ thông thường.</li><li>A sai vì quản lý quỹ không phải môi giới; B sai vì quỹ không có tư cách pháp nhân; D sai vì quỹ phải do công ty quản lý quỹ quản lý, trừ công ty đầu tư chứng khoán riêng lẻ tự quản lý theo quy định riêng.</li></ul><p class="src">Nguồn: slide 3, 24 · Luật Chứng khoán 2019 (Điều 4; quy định về tổ chức kinh doanh chứng khoán và về quỹ đầu tư chứng khoán)</p>`
  },
  {
    id: "cd5-02",
    front: `<p class="q">Điều kiện nào thuộc nhóm yêu cầu về vốn và cơ sở vật chất để được cấp Giấy phép thành lập và hoạt động của công ty quản lý quỹ đầu tư chứng khoán?</p><p class="q">A. Vốn điều lệ tối thiểu 50 tỷ đồng, không cần trụ sở làm việc độc lập<br>B. Vốn điều lệ tối thiểu 25 tỷ đồng; có trụ sở bảo đảm hoạt động kinh doanh và đủ cơ sở vật chất, kỹ thuật, trang bị, thiết bị văn phòng, hệ thống công nghệ phù hợp với quy trình nghiệp vụ<br>C. Vốn điều lệ tối thiểu 10 tỷ đồng<br>D. Không yêu cầu vốn điều lệ tối thiểu</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Vốn:</strong> vốn điều lệ tối thiểu <strong>25 tỷ đồng</strong>; việc góp vốn điều lệ vào công ty quản lý quỹ phải bằng Đồng Việt Nam. Mức 50 tỷ đồng là vốn tối thiểu của quỹ/công ty đầu tư chứng khoán, không phải của công ty quản lý quỹ.</li><li><strong>Cơ sở vật chất kỹ thuật:</strong> có trụ sở bảo đảm hoạt động kinh doanh; đủ cơ sở vật chất, kỹ thuật, trang bị, thiết bị văn phòng và hệ thống công nghệ phù hợp với quy trình nghiệp vụ về hoạt động kinh doanh chứng khoán.</li></ul><p class="src">Nguồn: slide 10 · Luật Chứng khoán 2019 (Điều 74) · Nghị định 155/2020/NĐ-CP (khoản 3 Điều 175)</p>`
  },
  {
    id: "cd5-03",
    front: `<p class="q">Tổng Giám đốc của công ty quản lý quỹ đầu tư chứng khoán phải đáp ứng điều kiện nhân sự nào?</p><p class="q">A. Có 04 năm kinh nghiệm tại bộ phận nghiệp vụ của tổ chức tài chính, chứng khoán, ngân hàng, bảo hiểm hoặc bộ phận tài chính, kế toán, đầu tư của doanh nghiệp khác; có chứng chỉ hành nghề quản lý quỹ hoặc chứng chỉ tương đương; không thuộc trường hợp bị truy cứu trách nhiệm hình sự, chấp hành hình phạt tù hoặc cấm hành nghề; không bị xử phạt vi phạm hành chính về chứng khoán và thị trường chứng khoán trong 06 tháng gần nhất<br>B. Chỉ cần 02 năm kinh nghiệm, không cần chứng chỉ hành nghề quản lý quỹ<br>C. Không cần kinh nghiệm, chỉ cần là cổ đông lớn<br>D. Bị xử phạt vi phạm hành chính về chứng khoán trong 06 tháng gần nhất vẫn được bổ nhiệm</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Nhân sự tối thiểu của công ty:</strong> tối thiểu <strong>05 nhân viên có chứng chỉ hành nghề quản lý quỹ</strong> và <strong>01 nhân viên kiểm soát tuân thủ</strong>.</li><li><strong>Tổng Giám đốc:</strong> đáp ứng điều kiện về kinh nghiệm 04 năm, chứng chỉ hành nghề quản lý quỹ hoặc tương đương và tư cách không bị truy cứu trách nhiệm hình sự, chấp hành hình phạt tù, cấm hành nghề, không bị xử phạt vi phạm hành chính về chứng khoán và thị trường chứng khoán trong 06 tháng gần nhất.</li><li><strong>Phó Tổng Giám đốc phụ trách nghiệp vụ:</strong> có chứng chỉ hành nghề chứng khoán phù hợp với nghiệp vụ phụ trách và đáp ứng các điều kiện về kinh nghiệm, tư cách tương tự.</li></ul><p class="src">Nguồn: slide 10 · Luật Chứng khoán 2019 (Điều 74) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd5-04",
    front: `<p class="q">Cổ đông, thành viên góp vốn là tổ chức của công ty quản lý quỹ đầu tư chứng khoán phải đáp ứng điều kiện nào?</p><p class="q">A. Có tư cách pháp nhân, đang hoạt động hợp pháp, có lãi trong 02 năm liền trước và báo cáo tài chính năm gần nhất được kiểm toán với ý kiến chấp nhận toàn phần<br>B. Chỉ cần đăng ký doanh nghiệp, không cần hoạt động hợp pháp<br>C. Cá nhân thuộc trường hợp không được quyền thành lập và quản lý doanh nghiệp tại Việt Nam vẫn góp vốn được<br>D. Không cần báo cáo tài chính được kiểm toán</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Tổ chức góp vốn:</strong> phải có tư cách pháp nhân, đang hoạt động hợp pháp, <strong>có lãi trong 02 năm liền trước</strong>, báo cáo tài chính năm gần nhất phải được kiểm toán với ý kiến chấp nhận toàn phần.</li><li><strong>Cá nhân góp vốn:</strong> không thuộc các trường hợp không được quyền thành lập và quản lý doanh nghiệp tại Việt Nam theo Luật Doanh nghiệp.</li><li><strong>Cơ cấu theo slide:</strong> công ty cổ phần/công ty trách nhiệm hữu hạn có từ 02 thành viên góp vốn; cổ đông là tổ chức tối thiểu 65% vốn điều lệ; nhóm ngân hàng thương mại, doanh nghiệp bảo hiểm và công ty chứng khoán tối thiểu 30% vốn điều lệ.</li></ul><p class="src">Nguồn: slide 11 · Luật Chứng khoán 2019 (Điều 74) · Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "cd5-05",
    front: `<p class="q">Phát biểu nào đúng về tổ chức và quản trị công ty quản lý quỹ đầu tư chứng khoán?</p><p class="q">A. Ban kiểm soát hoặc Ủy ban kiểm toán chỉ cần thiết lập tự nguyện, không bắt buộc trong mọi trường hợp<br>B. Công ty quản lý quỹ là công ty đại chúng phải có Ban kiểm soát hoặc Ủy ban kiểm toán thuộc Hội đồng quản trị; đồng thời phải có bộ phận kiểm soát nội bộ và kiểm toán nội bộ<br>C. Hội đồng quản trị thay thế hoàn toàn Ban điều hành trong quản lý hằng ngày<br>D. Công ty quản lý quỹ không cần các phòng ban nghiệp vụ</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Cơ cấu quản trị:</strong> Đại hội đồng cổ đông/Hội đồng thành viên, Hội đồng quản trị/Hội đồng thành viên, Ban điều hành và các phòng ban nghiệp vụ của công ty.</li><li><strong>Kiểm soát:</strong> Ban kiểm soát hoặc Ủy ban kiểm toán là <strong>bắt buộc nếu là công ty đại chúng/công ty quản lý quỹ đại chúng</strong>, cùng với bộ phận kiểm soát nội bộ và bộ phận kiểm toán nội bộ.</li><li>Căn cứ song song: Luật Chứng khoán điều chỉnh tư cách tổ chức kinh doanh chứng khoán và điều kiện cấp phép; Luật Doanh nghiệp điều chỉnh cơ cấu tổ chức, điều lệ và quản trị nội bộ với tư cách doanh nghiệp.</li></ul><p class="src">Nguồn: slide 12 · Luật Chứng khoán 2019 (Điều 74) · Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "cd5-06",
    front: `<p class="q">Phân biệt kiểm soát nội bộ và kiểm toán nội bộ của công ty quản lý quỹ đầu tư chứng khoán về nhân sự và kiêm nhiệm?</p>`,
    back: `<p class="tag">1 · Kiểm soát nội bộ</p><ul><li><strong>Trách nhiệm:</strong> giám sát tuân thủ toàn bộ hoạt động của công ty; thực hiện chức năng kiểm toán nội bộ trong trường hợp công ty không thiết lập bộ phận kiểm toán nội bộ.</li><li><strong>Nhân sự:</strong> không bị truy cứu trách nhiệm hình sự, chấp hành hình phạt tù, cấm hành nghề kinh doanh chứng khoán; không bị xử phạt vi phạm hành chính về chứng khoán trong 06 tháng gần nhất; có 02 năm kinh nghiệm và chứng chỉ theo quy định (chứng chỉ quản lý tài sản của Tổ chức Hợp tác và Phát triển Kinh tế, CFA bậc II trở lên, CIIA, chứng chỉ hành nghề chứng khoán hoặc chứng chỉ chuyên môn cơ bản cộng Luật).</li><li><strong>Không liên quan đến Ban điều hành</strong> và không kiêm nhiệm tại các bộ phận nghiệp vụ liên quan trực tiếp tới hoạt động được cấp phép. Tối thiểu 01 nhân viên kiểm soát tuân thủ (cử nhân luật trở lên, 01 năm kinh nghiệm) và 01 nhân viên về kế toán có chứng chỉ phù hợp với 01 năm kinh nghiệm.</li></ul><p class="tag">2 · Kiểm toán nội bộ</p><ul><li><strong>Trách nhiệm:</strong> kiểm tra, đánh giá cơ cấu tổ chức, hoạt động quản trị công ty, mức độ tuân thủ quy định và kiểm toán hoạt động.</li><li><strong>Nhân sự:</strong> tối thiểu 01 nhân viên có chứng chỉ phù hợp (kiểm toán viên, kế toán viên, ACCA, CPA, CA, ACA...), có <strong>03 năm kinh nghiệm</strong> tại bộ phận pháp chế, thanh tra, quản lý, giám sát hoạt động của tổ chức tài chính ở cơ quan quản lý nhà nước về tài chính, ngân hàng, bảo hiểm, chứng khoán, kiểm toán nhà nước; <strong>không được kiêm nhiệm</strong> tại các bộ phận khác.</li><li><strong>Nguyên tắc hoạt động:</strong> độc lập, khách quan, trung thực, phối hợp và bảo mật.</li></ul><p class="src">Nguồn: slide 13, 14 · Luật Chứng khoán 2019 (Điều 74) · Nghị định 155/2020/NĐ-CP · Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "cd5-07",
    front: `<p class="q">Nghiệp vụ kinh doanh nào sau đây thuộc công ty quản lý quỹ đầu tư chứng khoán?</p><p class="q">A. Quản lý quỹ đầu tư chứng khoán, quản lý danh mục đầu tư chứng khoán, tư vấn đầu tư chứng khoán và đầu tư tài chính bằng vốn chủ sở hữu<br>B. Môi giới chứng khoán, tự doanh chứng khoán và bảo lãnh phát hành chứng khoán<br>C. Chỉ tư vấn đầu tư chứng khoán cho chi nhánh tại Việt Nam<br>D. Nhận tiền gửi và cho vay như ngân hàng thương mại</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Quản lý quỹ:</strong> quỹ thành viên, quỹ mở, quỹ đóng, công ty đầu tư chứng khoán, quỹ bất động sản, quỹ hoán đổi danh mục.</li><li><strong>Quản lý danh mục đầu tư chứng khoán</strong> theo hợp đồng ủy thác và <strong>tư vấn đầu tư chứng khoán</strong>; <strong>đầu tư tài chính</strong> bằng vốn chủ sở hữu (xem các thẻ riêng về từng nghiệp vụ).</li><li><strong>Hoạt động khác:</strong> huy động và quản lý quỹ đầu tư nước ngoài có mục tiêu đầu tư vào Việt Nam; quản lý quỹ hưu trí bổ sung tự nguyện; dịch vụ giao dịch chứng khoán trực tuyến.</li><li>B là phân loại nghiệp vụ của công ty chứng khoán, không phải công ty quản lý quỹ.</li></ul><p class="src">Nguồn: slide 9, 15-18 · Luật Chứng khoán 2019 (Điều 86)</p>`
  },
  {
    id: "cd5-08",
    front: `<p class="q">Khi quản lý danh mục đầu tư chứng khoán theo hợp đồng ủy thác, công ty quản lý quỹ đầu tư chứng khoán được sử dụng tài sản ủy thác để cầm cố, thế chấp hoặc bảo lãnh không? Khi hợp đồng không quy định danh mục được đầu tư thì chỉ được đầu tư vào loại tài sản nào?</p>`,
    back: `<p class="tag">1 · Không được dùng tài sản ủy thác làm tài sản bảo đảm</p><ul><li>Khi đứng tên chủ sở hữu tài sản ủy thác, công ty quản lý quỹ <strong>không được sử dụng tài sản ủy thác để cho vay, bảo lãnh cho các khoản vay, cầm cố, thế chấp, ký quỹ, ký cược, đặt cọc, tín chấp</strong> hoặc làm tài sản bảo đảm trong các giao dịch tài sản bảo đảm.</li></ul><p class="tag">2 · Trách nhiệm quản lý danh mục</p><ul><li>Thực hiện trên cơ sở hợp đồng ủy thác đầu tư và quy định của pháp luật, trên tài khoản đứng tên công ty quản lý quỹ (khi khách hàng cho phép) hoặc trên tài khoản của khách hàng ủy thác.</li><li>Tổng hợp thông tin nhận biết khách hàng, ký hợp đồng bảo đảm nội dung theo quy định, <strong>lưu ký toàn bộ tài sản ủy thác, quản lý tách biệt tới từng khách hàng</strong>, tuân thủ hợp đồng và đầu tư đúng quy định, đối chiếu danh mục của khách hàng với ngân hàng lưu ký.</li></ul><p class="tag">3 · Hạn chế khi hợp đồng không quy định</p><ul><li>Chỉ được đầu tư <strong>tiền gửi, công cụ thị trường tiền tệ, chứng khoán niêm yết/đăng ký giao dịch, công cụ nợ của Chính phủ</strong>.</li><li>Chỉ khi hợp đồng có quy định mới được đầu tư chứng khoán giao dịch ngoài thị trường tập trung.</li></ul><p class="src">Nguồn: slide 16 · Luật Chứng khoán 2019 (Điều 86) · Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "cd5-09",
    front: `<p class="q">Công ty quản lý quỹ đầu tư chứng khoán khi tư vấn đầu tư chứng khoán bị hạn chế như thế nào?</p><p class="q">A. Được nhận tiền và tài sản của khách hàng để tự quyết định mua bán hộ<br>B. Không được tư vấn mà không cung cấp đầy đủ thông tin; không được môi giới; không được cung cấp thông tin chưa được kiểm chứng; không được nhận tiền, tài sản của khách hàng; không được bảo đảm kết quả đầu tư<br>C. Được bảo đảm lợi nhuận cho khách hàng<br>D. Được nhận ủy thác mua bán chứng khoán của khách hàng dưới hình thức tư vấn</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Nội dung tư vấn:</strong> chính sách đầu tư, chiến thuật giao dịch (loại tài sản, cơ cấu, mức giá, chính sách, mức rủi ro), phát hành ấn phẩm về đầu tư chứng khoán và xây dựng chương trình đào tạo chứng khoán.</li><li><strong>Trách nhiệm:</strong> tổng hợp, cập nhật thông tin và nhận biết khách hàng; ký hợp đồng về phạm vi, thời hạn, quyền và nghĩa vụ; bố trí nhân viên có chứng chỉ hành nghề chứng khoán trực tiếp tư vấn cho mỗi khách hàng; tư vấn công bằng, trung thực, phù hợp với khách hàng.</li><li>A, C, D sai vì tư vấn không phải môi giới, không được giữ tiền khách hàng và không được bảo đảm kết quả đầu tư.</li></ul><p class="src">Nguồn: slide 17 · Luật Chứng khoán 2019 (Điều 86) · Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "cd5-10",
    front: `<p class="q">Công ty quản lý quỹ đầu tư chứng khoán đầu tư tài chính bằng nguồn vốn nào và bị hạn chế gì?</p><p class="q">A. Bằng vốn vay ngân hàng, được đầu tư chứng khoán phái sinh không hạn chế<br>B. Bằng vốn chủ sở hữu, không được vay dưới mọi hình thức, không được đầu tư chứng khoán phái sinh, không được cho vay hoặc giao vốn, chỉ được đầu tư không quá 5% số cổ phiếu có quyền biểu quyết đang lưu hành của 01 công ty chứng khoán niêm yết/đã đăng ký giao dịch<br>C. Bằng tài sản ủy thác của khách hàng<br>D. Bằng vốn góp của nhà đầu tư vào quỹ do mình quản lý</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Nguồn vốn:</strong> vốn chủ sở hữu của chính công ty quản lý quỹ; <strong>không được vay dưới mọi hình thức</strong>.</li><li><strong>Nguyên tắc:</strong> bảo đảm đáp ứng chỉ tiêu an toàn tài chính.</li><li><strong>Hạn chế:</strong> không được đầu tư chứng khoán phái sinh; không được cho vay hoặc giao vốn; chỉ được đầu tư không quá <strong>5%</strong> số cổ phiếu có quyền biểu quyết đang lưu hành của 01 công ty chứng khoán niêm yết/đã đăng ký giao dịch.</li></ul><p class="src">Nguồn: slide 18 · Luật Chứng khoán 2019 (Điều 86) · Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "cd5-11",
    front: `<p class="q">Tỷ lệ vốn khả dụng dưới ngưỡng nào thì công ty quản lý quỹ đầu tư chứng khoán bị đặt vào tình trạng kiểm soát đặc biệt về an toàn tài chính?</p><p class="q">A. Trên 180%<br>B. Từ 150% đến dưới 180%<br>C. Từ 120% đến dưới 150%<br>D. Dưới 120%</p>`,
    back: `<p class="tag">Đáp án: D — Dưới 120%</p><ul><li><strong>Các ngưỡng theo slide:</strong> từ 150% đến dưới 180% là tình trạng <strong>cảnh báo</strong>; từ 120% đến dưới 150% là tình trạng <strong>kiểm soát</strong>; dưới 120% là <strong>kiểm soát đặc biệt</strong>; từ 180% trở lên trong tất cả các kỳ báo cáo trong 03 tháng liên tục là mức an toàn.</li><li><strong>Trường hợp bị kiểm soát đặc biệt khác:</strong> không khắc phục được tình trạng kiểm soát trong 12 tháng; không thực hiện báo cáo trong 02 kỳ liên tiếp; không thực hiện kiểm toán/soát xét báo cáo an toàn tài chính; không công bố thông tin báo cáo an toàn tài chính đã kiểm toán/soát xét; báo cáo an toàn tài chính được kiểm toán đưa ra ý kiến không chấp thuận/trái ngược, từ chối đưa ra ý kiến/không thể đưa ra ý kiến; hoặc trừ các yếu tố ngoại trừ ra khỏi vốn khả dụng dẫn tỷ lệ vốn khả dụng không đáp ứng.</li><li><strong>Khi bị kiểm soát đặc biệt:</strong> báo cáo hằng ngày trước 16 giờ; ra khỏi tình trạng khi tỷ lệ vốn khả dụng từ 180% trở lên trong 03 tháng liên tục, kỳ báo cáo cuối cùng phải được kiểm toán bởi tổ chức kiểm toán được chấp thuận; thời hạn kiểm soát đặc biệt tối đa 04 tháng.</li></ul><p class="src">Nguồn: slide 19, 20 · Thông tư 91/2020/TT-BTC (chỉ tiêu an toàn tài chính của tổ chức kinh doanh chứng khoán)</p>`
  },
  {
    id: "cd5-12",
    front: `<p class="q">Những thay đổi nào của công ty quản lý quỹ và quỹ đầu tư chứng khoán phải được Ủy ban Chứng khoán Nhà nước chấp thuận? Quỹ đại chúng phải công bố thông tin định kỳ về báo cáo tài chính trong thời hạn nào?</p>`,
    back: `<p class="tag">1 · Thay đổi phải được chấp thuận — công ty quản lý quỹ</p><ul><li>Thay đổi liên quan đến Giấy phép: tên công ty, địa chỉ trụ sở chính, nghiệp vụ kinh doanh, vốn điều lệ, người đại diện theo pháp luật.</li><li>Thành lập, đóng cửa chi nhánh, văn phòng đại diện trong nước và nước ngoài; thành lập công ty con tại nước ngoài; thay đổi tên, địa điểm chi nhánh, văn phòng đại diện; chào bán và niêm yết chứng khoán tại nước ngoài; đầu tư gián tiếp ra nước ngoài; tạm ngừng hoạt động, trừ tạm ngừng do nguyên nhân bất khả kháng.</li></ul><p class="tag">2 · Thay đổi phải được chấp thuận — quỹ đầu tư chứng khoán</p><ul><li>Tăng, giảm vốn điều lệ của quỹ thành viên; tăng vốn điều lệ của quỹ đóng, quỹ đầu tư bất động sản; thay đổi thời hạn hoạt động của quỹ; thay đổi ngân hàng lưu ký, ngân hàng giám sát của quỹ; thay đổi tên quỹ, công ty quản lý quỹ.</li></ul><p class="tag">3 · Công bố thông tin định kỳ của quỹ đại chúng</p><ul><li><strong>Báo cáo tài chính:</strong> quý sau 20 ngày; bán niên (soát xét) sau 45 ngày; năm (kiểm toán) sau 90 ngày.</li><li>Báo cáo hoạt động đầu tư theo tháng, quý, năm; báo cáo thay đổi giá trị tài sản ròng theo tuần; báo cáo tổng kết hoạt động quản lý quỹ bán niên và năm.</li><li><strong>Sự kiện bất thường phải công bố:</strong> định giá sai giá trị tài sản ròng, vượt mức hạn chế đầu tư, thay đổi ngân hàng giám sát, công ty quản lý quỹ, tên quỹ, tài khoản của quỹ bị phong tỏa...</li><li><strong>Nguyên tắc:</strong> đầy đủ, chính xác, kịp thời; do người đại diện theo pháp luật/người được ủy quyền thực hiện; phương tiện gồm có website của công ty, hệ thống công bố thông tin của Ủy ban Chứng khoán Nhà nước và website của Sở giao dịch chứng khoán đối với quỹ đại chúng niêm yết, công ty đầu tư chứng khoán đại chúng.</li></ul><p class="src">Nguồn: slide 21, 42, 47, 48 · Luật Chứng khoán 2019 · Thông tư 96/2020/TT-BTC (công bố thông tin trên thị trường chứng khoán)</p>`
  },
  {
    id: "cd5-13",
    front: `<p class="q">Quỹ đầu tư chứng khoán được phân loại như thế nào theo slide?</p>`,
    back: `<p class="tag">1 · Theo cách huy động vốn</p><ul><li><strong>Quỹ đại chúng:</strong> chào bán chứng chỉ quỹ ra công chúng, gồm <strong>quỹ mở</strong> (chứng chỉ quỹ đã chào bán được mua lại theo yêu cầu của nhà đầu tư) và <strong>quỹ đóng</strong> (chứng chỉ quỹ đã chào bán không được mua lại theo yêu cầu của nhà đầu tư).</li><li><strong>Quỹ thành viên:</strong> từ 02 đến 99 thành viên, chỉ bao gồm thành viên là nhà đầu tư chứng khoán chuyên nghiệp.</li></ul><p class="tag">2 · Theo tài sản đầu tư và cách hình thành</p><ul><li><strong>Quỹ hoán đổi danh mục:</strong> hình thành từ việc tiếp nhận, hoán đổi danh mục chứng khoán cơ cấu lấy chứng chỉ quỹ.</li><li><strong>Quỹ trái phiếu:</strong> đầu tư trái phiếu, công cụ thị trường tiền tệ, tiền gửi có kỳ hạn và công cụ có thu nhập cố định tối thiểu 80% giá trị tài sản ròng.</li><li><strong>Quỹ bất động sản:</strong> đầu tư chủ yếu vào bất động sản và chứng khoán của tổ chức phát hành thuộc lĩnh vực kinh doanh bất động sản có doanh thu từ việc sở hữu và kinh doanh bất động sản tối thiểu 65% tổng doanh thu tính trên báo cáo tài chính năm gần nhất.</li><li><strong>Công ty đầu tư chứng khoán:</strong> quỹ đầu tư chứng khoán được tổ chức theo loại hình công ty cổ phần để đầu tư chứng khoán (xem thẻ riêng về công ty đầu tư chứng khoán).</li></ul><p class="src">Nguồn: slide 24 · Luật Chứng khoán 2019 (quy định về quỹ đầu tư chứng khoán) · Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "cd5-14",
    front: `<p class="q">Điều kiện thành lập quỹ thành viên gồm những gì?</p><p class="q">A. Vốn góp tối thiểu 50 tỷ đồng; có từ 02 đến 99 thành viên góp vốn là nhà đầu tư chứng khoán chuyên nghiệp; do 01 công ty quản lý quỹ quản lý với tối thiểu 02 người điều hành quỹ có chứng chỉ hành nghề quản lý quỹ; tài sản được lưu ký tại 01 ngân hàng lưu ký độc lập với công ty quản lý quỹ<br>B. Chào bán chứng chỉ quỹ ra công chúng cho tối thiểu 100 nhà đầu tư<br>C. Không cần ngân hàng lưu ký<br>D. Niêm yết chứng chỉ quỹ trên Sở giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Điều kiện:</strong> vốn góp tối thiểu <strong>50 tỷ đồng</strong>; từ <strong>02 đến 99</strong> thành viên góp vốn, chỉ bao gồm nhà đầu tư chứng khoán chuyên nghiệp; 01 công ty quản lý quỹ quản lý, có tối thiểu <strong>02 người điều hành quỹ</strong> có chứng chỉ hành nghề quản lý quỹ; công ty quản lý quỹ không bị đặt vào tình trạng cảnh báo, kiểm soát, kiểm soát đặc biệt, đình chỉ hoặc chưa thực hiện đầy đủ các hình thức xử phạt, biện pháp khắc phục hậu quả theo quyết định xử phạt vi phạm hành chính trong lĩnh vực chứng khoán; tài sản lưu ký tại 01 ngân hàng lưu ký độc lập với công ty quản lý quỹ.</li><li><strong>Hồ sơ đăng ký lập quỹ:</strong> Giấy đăng ký lập quỹ, Điều lệ quỹ, hợp đồng lưu ký, hợp đồng góp vốn và quyết định của thành viên góp vốn, danh sách nhà đầu tư chứng khoán chuyên nghiệp góp vốn kèm báo cáo thẩm định về việc xác định nhà đầu tư chứng khoán chuyên nghiệp, Giấy xác nhận của ngân hàng lưu ký về quy mô vốn góp, danh sách và bản thông tin cá nhân của người điều hành quỹ.</li><li>Quỹ thành viên <strong>không niêm yết</strong> và không bắt buộc có ngân hàng giám sát như quỹ đại chúng.</li></ul><p class="src">Nguồn: slide 25, 32 · Thông tư 99/2020/TT-BTC (hoạt động và quản lý quỹ đầu tư chứng khoán)</p>`
  },
  {
    id: "cd5-15",
    front: `<p class="q">Điều kiện chào bán chứng chỉ quỹ đại chúng ra công chúng gồm những gì, và chứng chỉ quỹ được niêm yết khi nào?</p>`,
    back: `<p class="tag">1 · Điều kiện chào bán quỹ đại chúng</p><ul><li>Tổng giá trị chứng chỉ quỹ đăng ký chào bán tối thiểu <strong>50 tỷ đồng</strong>.</li><li>Có phương án phát hành và phương án đầu tư vốn thu được từ đợt chào bán.</li><li>Phải được giám sát bởi ngân hàng giám sát.</li></ul><p class="tag">2 · Giấy chứng nhận và niêm yết</p><ul><li>Quỹ đại chúng có Giấy chứng nhận đăng ký chào bán chứng chỉ quỹ và Giấy chứng nhận đăng ký lập quỹ.</li><li>Chứng chỉ quỹ được niêm yết <strong>sau khi kết thúc đợt chào bán, trừ chứng chỉ quỹ mở</strong>.</li></ul><p class="tag">3 · Điều kiện đặc thù theo slide</p><ul><li><strong>Quỹ hoán đổi danh mục:</strong> tối thiểu 02 thành viên lập quỹ đáp ứng quy định; mỗi nhà đầu tư, thành viên lập quỹ đăng ký mua tối thiểu 01 lô chứng chỉ quỹ; tổng số lô chứng chỉ quỹ chào bán thành công tối thiểu 10 lô hoặc một số lượng khác bảo đảm vốn điều lệ của quỹ đạt tối thiểu 50 tỷ đồng.</li><li><strong>Quỹ bất động sản:</strong> công ty quản lý quỹ có tối thiểu 02 nhân viên nghiệp vụ có thẻ thẩm định viên về giá.</li></ul><p class="src">Nguồn: slide 26, 27 · Luật Chứng khoán 2019 (quy định về chào bán chứng chỉ quỹ đại chúng) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd5-16",
    front: `<p class="q">So sánh quỹ mở, quỹ đóng và quỹ thành viên về mua lại chứng chỉ quỹ, niêm yết, nhà đầu tư và ngân hàng giám sát/lưu ký?</p>`,
    back: `<p class="tag">1 · Quỹ mở</p><ul><li>Chứng chỉ quỹ đã chào bán <strong>được mua lại theo yêu cầu của nhà đầu tư</strong>; nhà đầu tư mua, bán trực tiếp với quỹ thông qua mạng lưới các đại lý phân phối; không niêm yết.</li><li>Tài sản được lưu ký và hoạt động được giám sát bởi <strong>ngân hàng giám sát</strong>; giá chứng chỉ quỹ bằng giá trị tài sản ròng trên một chứng chỉ quỹ; quy mô vốn thay đổi thường xuyên tùy thuộc lệnh mua, bán; phải bảo đảm tiền mặt đáp ứng nhu cầu mua lại, nên thanh khoản cao hơn.</li></ul><p class="tag">2 · Quỹ đóng</p><ul><li>Chứng chỉ quỹ đã chào bán <strong>không được mua lại theo yêu cầu của nhà đầu tư</strong>; giao dịch giữa các nhà đầu tư với nhau trên thị trường giao dịch tập trung; <strong>niêm yết</strong>.</li><li>Nhà đầu tư là tổ chức và cá nhân, tối thiểu 100 nhà đầu tư không kể nhà đầu tư chứng khoán chuyên nghiệp; tài sản lưu ký và giám sát bởi ngân hàng giám sát; giá theo cung, cầu trên thị trường, tương quan thấp với giá trị tài sản ròng; quy mô vốn không thay đổi trong quá trình hoạt động, trừ phát hành tăng vốn.</li></ul><p class="tag">3 · Quỹ thành viên</p><ul><li>Không được mua lại theo yêu cầu như quỹ đóng, <strong>không niêm yết</strong>; nhà đầu tư chỉ là nhà đầu tư chứng khoán chuyên nghiệp, từ 02 đến 99 thành viên; tài sản lưu ký tại ngân hàng lưu ký độc lập, giám sát bởi ngân hàng giám sát là không bắt buộc. Tỷ lệ sở hữu của nhà đầu tư nước ngoài không hạn chế đối với cả quỹ đóng và quỹ thành viên.</li></ul><p class="src">Nguồn: slide 32, 34 · Luật Chứng khoán 2019 (quy định về quỹ mở, quỹ đóng, quỹ thành viên) · Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "cd5-17",
    front: `<p class="q">Hạn chế đầu tư và hạn chế vay nào sau đây đúng đối với quỹ đại chúng?</p><p class="q">A. Được đầu tư vào chứng chỉ quỹ của chính quỹ đó không hạn chế<br>B. Được cho vay và bảo lãnh cho bất kỳ khoản vay nào, được thực hiện giao dịch ký quỹ bằng tài sản của quỹ<br>C. Không được đầu tư vào chứng chỉ quỹ của chính quỹ đó; tối đa 10% tổng giá trị chứng khoán đang lưu hành của 01 tổ chức (trừ trái phiếu Chính phủ); tối đa 20% giá trị tài sản ròng vào chứng khoán đang lưu hành của 01 tổ chức phát hành (trừ trái phiếu Chính phủ); tối đa 30% giá trị tài sản ròng vào nhóm có quan hệ sở hữu; không được cho vay, bảo lãnh khoản vay hay bảo lãnh phát hành chứng khoán; không được vay để đầu tư, trừ vay ngắn hạn cho chi phí cần thiết hoặc thanh toán giao dịch chứng chỉ quỹ<br>D. Quỹ mở được đầu tư toàn bộ vốn vào bất động sản</p>`,
    back: `<p class="tag">Đáp án: C</p><ul><li><strong>Cấm đầu tư:</strong> không đầu tư vào chứng chỉ quỹ của chính quỹ đó. Chỉ được đầu tư vào chứng chỉ quỹ đại chúng, cổ phiếu của công ty đầu tư chứng khoán đại chúng do công ty quản lý quỹ khác quản lý với hạn mức: tối đa 10% tổng số chứng chỉ quỹ/cổ phiếu của 01 quỹ/công ty đầu tư chứng khoán đại chúng; tối đa 20% giá trị tài sản ròng vào 01 quỹ/công ty đầu tư chứng khoán đại chúng; tối đa 30% giá trị tài sản ròng vào tổng các quỹ/công ty đầu tư chứng khoán đại chúng.</li><li><strong>Hạn mức danh mục:</strong> tối đa 10% tổng giá trị chứng khoán đang lưu hành của 01 tổ chức (trừ trái phiếu Chính phủ); tối đa 20% giá trị tài sản ròng vào chứng khoán đang lưu hành của 01 tổ chức phát hành (trừ trái phiếu Chính phủ); quỹ đóng tối đa 10% giá trị tài sản ròng vào bất động sản (trừ quỹ bất động sản); vốn của quỹ mở không đầu tư vào bất động sản; tối đa 30% giá trị tài sản ròng vào nhóm có quan hệ sở hữu (công ty mẹ, công ty con; các công ty sở hữu trên 35% cổ phần, phần vốn góp của nhau; nhóm công ty con có cùng một công ty mẹ).</li><li><strong>Không được cho vay, bảo lãnh</strong> cho bất kỳ khoản vay nào; không được bảo lãnh phát hành chứng khoán.</li><li><strong>Vay:</strong> quỹ đại chúng không được phép vay để đầu tư, trừ vay ngắn hạn để trang trải các chi phí cần thiết cho quỹ hoặc thực hiện thanh toán các giao dịch chứng chỉ quỹ; không được sử dụng tài sản của quỹ để thực hiện giao dịch ký quỹ; không được sử dụng tài sản của quỹ thực hiện giao dịch bán khống, cho vay chứng khoán. Quỹ thành viên được vay thế chấp, thấu chi hoặc các hình thức khác từ ngân hàng lưu ký và vay mua chứng khoán theo slide.</li></ul><p class="src">Nguồn: slide 28-31 · Thông tư 99/2020/TT-BTC (hoạt động và quản lý quỹ đầu tư chứng khoán)</p>`
  },
  {
    id: "cd5-18",
    front: `<p class="q">Quỹ hoán đổi danh mục (quỹ ETF) hình thành như thế nào và thành viên lập quỹ phải đáp ứng điều kiện gì?</p>`,
    back: `<p class="tag">1 · Hình thành và chỉ số tham chiếu</p><ul><li>Quỹ hoán đổi danh mục hình thành từ việc tiếp nhận, hoán đổi <strong>danh mục chứng khoán cơ cấu</strong> lấy chứng chỉ quỹ; được niêm yết. Đối tượng góp vốn là thành viên lập quỹ và nhà đầu tư; phương tiện góp vốn là danh mục chứng khoán cơ cấu, khác với quỹ mở góp vốn bằng tiền.</li><li><strong>Chỉ số tham chiếu</strong> do Sở giao dịch chứng khoán xây dựng và quản lý trên cơ sở các chứng khoán cơ cấu đang niêm yết, có mục tiêu cụ thể, rõ ràng, có tính đại diện cao thể hiện đặc trưng của thị trường hoặc nhóm ngành, lĩnh vực. Chỉ số cổ phiếu có tối thiểu 10 cổ phiếu, tỷ trọng của mỗi cổ phiếu tối đa 20% giá trị của chỉ số; chỉ số trái phiếu có tối thiểu 05 trái phiếu, tỷ trọng mỗi trái phiếu tối đa 20% giá trị của chỉ số, trừ trái phiếu Chính phủ, tín phiếu, trái phiếu được Chính phủ bảo lãnh và trái phiếu chính quyền địa phương.</li><li><strong>Danh mục chứng khoán cơ cấu:</strong> gồm tối thiểu 50% số chứng khoán cơ sở hình thành chỉ số tham chiếu; giá trị tối thiểu 95% giá trị của danh mục chứng khoán tương ứng của chỉ số tham chiếu.</li></ul><p class="tag">2 · Thành viên lập quỹ (AP)</p><ul><li><strong>Điều kiện:</strong> là công ty chứng khoán có nghiệp vụ môi giới và tự doanh hoặc ngân hàng lưu ký; tỷ lệ vốn khả dụng tối thiểu 220% trong 12 tháng gần nhất; ký hợp đồng tham gia lập quỹ hoán đổi danh mục với công ty quản lý quỹ.</li><li><strong>Quyền lợi:</strong> thực hiện dịch vụ môi giới (nếu là công ty chứng khoán), dịch vụ tự doanh, vay chứng khoán cơ cấu hoặc lô chứng chỉ quỹ, thực hiện giao dịch chứng chỉ quỹ hoán đổi danh mục và chứng khoán cơ cấu khi lệnh được khớp.</li><li><strong>Trách nhiệm:</strong> nhận lệnh giao dịch của nhà đầu tư (nếu là công ty chứng khoán), xử lý độc lập lệnh giao dịch, quản lý tách biệt tài sản của nhà đầu tư và của chính thành viên lập quỹ, lưu trữ thông tin về giao dịch của nhà đầu tư.</li><li><strong>Giá dịch vụ phát hành:</strong> thành viên lập quỹ tối đa 0,5% giá trị giao dịch; nhà đầu tư tối đa 1% giá trị giao dịch (quỹ mở tối đa 5% giá trị giao dịch phát hành, tối đa 3% giá trị giao dịch mua lại).</li></ul><p class="src">Nguồn: slide 27, 35, 36 · Luật Chứng khoán 2019 (quy định về quỹ hoán đổi danh mục) · Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "cd5-19",
    front: `<p class="q">Phân biệt quỹ bất động sản và công ty đầu tư chứng khoán với quỹ đầu tư chứng khoán thông thường?</p>`,
    back: `<p class="tag">1 · Quỹ bất động sản</p><ul><li>Đầu tư chủ yếu vào bất động sản và chứng khoán của tổ chức phát hành thuộc lĩnh vực kinh doanh bất động sản có doanh thu từ việc sở hữu và kinh doanh bất động sản tối thiểu 65% tổng doanh thu tính trên báo cáo tài chính năm gần nhất.</li><li>Cấu trúc gồm công ty quản lý quỹ, quỹ đầu tư bất động sản được niêm yết (tổ chức dạng quỹ đóng), tổ chức định giá, ngân hàng giám sát và tổ chức quản lý bất động sản. Công ty quản lý quỹ phải có tối thiểu 02 nhân viên nghiệp vụ có thẻ thẩm định viên về giá.</li></ul><p class="tag">2 · Công ty đầu tư chứng khoán đại chúng</p><ul><li>Được tổ chức theo loại hình công ty cổ phần để đầu tư chứng khoán, có <strong>tư cách pháp nhân</strong> khác với quỹ không có tư cách pháp nhân; vốn điều lệ thực góp tối thiểu <strong>50 tỷ đồng</strong>, toàn bộ tài sản lưu ký tại ngân hàng giám sát.</li><li>Tối thiểu <strong>100 cổ đông</strong> không phải là nhà đầu tư chứng khoán chuyên nghiệp; tối thiểu 2/3 thành viên Hội đồng quản trị độc lập với công ty quản lý quỹ, ngân hàng giám sát; Tổng Giám đốc đáp ứng điều kiện như Tổng Giám đốc công ty quản lý quỹ, tối thiểu 02 nhân viên có chứng chỉ hành nghề phân tích đầu tư/quản lý quỹ; được sử dụng trụ sở của công ty quản lý quỹ làm trụ sở chính.</li><li>Hoạt động đầu tư tương tự hoạt động đầu tư của quỹ đóng; không được kinh doanh, sản xuất và cung cấp dịch vụ; được đầu tư không hạn chế vào các loại chứng khoán, bất động sản và tài sản khác đáp ứng điều kiện để đưa vào kinh doanh theo quy định của pháp luật có liên quan; đầu tư vào bất động sản phải lựa chọn doanh nghiệp thẩm định giá độc lập.</li></ul><p class="tag">3 · Công ty đầu tư chứng khoán riêng lẻ</p><ul><li>Vốn điều lệ thực góp tối thiểu <strong>50 tỷ đồng</strong>; tối đa <strong>99 cổ đông</strong>; cổ đông là tổ chức góp tối thiểu 3 tỷ đồng, cá nhân góp tối thiểu 1 tỷ đồng.</li><li>Tự quản lý: có trụ sở làm việc cho hoạt động đầu tư chứng khoán, không được tuyển dụng nhân sự, Tổng Giám đốc/Phó Tổng Giám đốc là người điều hành quỹ do công ty quản lý quỹ chỉ định. Ủy thác vốn: ủy thác cho công ty quản lý quỹ quản lý.</li><li>Không được kinh doanh, sản xuất và cung cấp dịch vụ; không được thực hiện các hoạt động xây dựng, triển khai và phát triển dự án bất động sản; được vay thế chấp, thấu chi từ ngân hàng lưu ký, vay mua chứng khoán, vay/cho vay chứng khoán và giao dịch bán có cam kết mua lại theo slide.</li></ul><p class="src">Nguồn: slide 24, 37-39 · Luật Chứng khoán 2019 (quy định về quỹ bất động sản và công ty đầu tư chứng khoán) · Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "cd5-20",
    front: `<p class="q">Ngân hàng giám sát của quỹ đại chúng làm gì? Phân biệt với đại lý phân phối, đại lý chuyển nhượng và quản trị quỹ trong quỹ mở?</p>`,
    back: `<p class="tag">1 · Ngân hàng giám sát</p><ul><li><strong>Lưu ký tài sản của quỹ</strong> và thực hiện hoạt động <strong>giám sát</strong> đối với quỹ đại chúng và công ty đầu tư chứng khoán đại chúng; toàn bộ tài sản của công ty đầu tư chứng khoán đại chúng lưu ký tại ngân hàng giám sát.</li><li>Quỹ đại chúng phải được giám sát bởi ngân hàng giám sát; thay đổi ngân hàng giám sát của quỹ phải được Ủy ban Chứng khoán Nhà nước chấp thuận. Quỹ thành viên sử dụng ngân hàng lưu ký độc lập với công ty quản lý quỹ, giám sát bởi ngân hàng giám sát là không bắt buộc.</li></ul><p class="tag">2 · Tổ chức cung cấp dịch vụ cho quỹ mở</p><ul><li><strong>Công ty quản lý quỹ:</strong> huy động lập quỹ, quản lý danh mục đầu tư của quỹ, giám sát việc thực hiện của các tổ chức cung cấp dịch vụ và bảo đảm hoạt động của quỹ tuân thủ quy định.</li><li><strong>Đại lý phân phối:</strong> nhận và chuyển lệnh giao dịch của từng nhà đầu tư; tổng hợp thông tin về nhà đầu tư, người được hưởng lợi; hỗ trợ nhà đầu tư thực hiện thủ tục thay đổi thông tin tại sổ chính, xác nhận quyền, chuyển quyền sở hữu chứng chỉ quỹ.</li><li><strong>Đại lý chuyển nhượng:</strong> lập và quản lý sổ chính, xác nhận quyền, chuyển quyền sở hữu chứng chỉ quỹ.</li><li><strong>Quản trị quỹ:</strong> ghi nhận kế toán giao dịch của quỹ, lập báo cáo tài chính quỹ, xác định giá trị tài sản ròng của quỹ tuân thủ theo quy định hiện hành. Kèm theo là kiểm toán độc lập và đại lý ký danh mở, quản lý tiểu khoản giao dịch độc lập, tách biệt tới từng nhà đầu tư đăng ký giao dịch trên tài khoản ký danh.</li></ul><p class="src">Nguồn: slide 25, 32, 33, 37 · Luật Chứng khoán 2019 (quy định về ngân hàng giám sát) · Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "cd6-s3-he-thong-gd-thi-truong-gd",
    front: `<p class="q">Phân biệt "hệ thống giao dịch chứng khoán" và "thị trường giao dịch chứng khoán" theo Luật Chứng khoán 2019.</p>
<p class="q">a) Hai khái niệm đồng nhất, cùng do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam tổ chức<br>b) Hệ thống giao dịch gồm hệ thống giao dịch cho chứng khoán niêm yết và cho chứng khoán chưa niêm yết, do Sở giao dịch chứng khoán Việt Nam và công ty con tổ chức, vận hành; thị trường giao dịch chứng khoán là địa điểm hoặc hình thức trao đổi thông tin để tập hợp lệnh mua, bán và giao dịch chứng khoán<br>c) Hệ thống giao dịch chỉ dành cho chứng khoán niêm yết; thị trường giao dịch do các công ty chứng khoán tự lập<br>d) Hệ thống giao dịch do Ngân hàng Nhà nước vận hành; thị trường giao dịch do Ủy ban Chứng khoán Nhà nước vận hành</p>`,
    back: `<p class="tag">Đáp án: b</p>
<ul>
  <li><strong>b đúng:</strong> khoản 26 Điều 4 Luật Chứng khoán 2019 — hệ thống giao dịch chứng khoán bao gồm hệ thống giao dịch cho chứng khoán niêm yết và hệ thống giao dịch cho chứng khoán chưa niêm yết, do Sở giao dịch chứng khoán Việt Nam và công ty con của Sở giao dịch chứng khoán Việt Nam tổ chức, vận hành.</li>
  <li>Khoản 27 Điều 4: thị trường giao dịch chứng khoán là địa điểm hoặc hình thức trao đổi thông tin để tập hợp lệnh mua, bán và giao dịch chứng khoán.</li>
  <li><strong>a, c sai:</strong> cả hai khái niệm đều thuộc Sở giao dịch chứng khoán Việt Nam và công ty con, phục vụ cả chứng khoán chưa niêm yết (Upcom).</li>
  <li><strong>d sai:</strong> Ngân hàng Nhà nước và Ủy ban Chứng khoán Nhà nước không tổ chức, vận hành hệ thống giao dịch; Ủy ban chỉ quản lý, giám sát (khoản 3 Điều 43).</li>
</ul>
<p class="src">Nguồn: slide 3 · Luật Chứng khoán 2019 (khoản 26, 27 Điều 4; khoản 3 Điều 43)</p>`
  },
  {
    id: "cd6-s4-nguyen-tac-hoat-dong",
    front: `<p class="q">Nêu 4 nguyên tắc hoạt động về chứng khoán và thị trường chứng khoán theo Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">4 nguyên tắc — Điều 5 Luật Chứng khoán 2019</p>
<ul>
  <li><strong>1.</strong> Tôn trọng quyền sở hữu, quyền khác đối với tài sản trong hoạt động về chứng khoán và thị trường chứng khoán; quyền tự do giao dịch, đầu tư, kinh doanh và cung cấp dịch vụ về chứng khoán của tổ chức, cá nhân.</li>
  <li><strong>2.</strong> Công bằng, công khai, minh bạch.</li>
  <li><strong>3.</strong> Bảo vệ quyền và lợi ích hợp pháp của nhà đầu tư.</li>
  <li><strong>4.</strong> Tự chịu trách nhiệm về rủi ro.</li>
</ul>
<p class="src">Nguồn: slide 4 · Luật Chứng khoán 2019 (Điều 5)</p>`
  },
  {
    id: "cd6-s5-dieu42-to-chuc-thi-truong",
    front: `<p class="q">Ai được tổ chức thị trường giao dịch chứng khoán và cho những loại chứng khoán nào?</p>
<p class="q">a) Sở giao dịch chứng khoán Việt Nam và công ty con — cho chứng khoán đủ điều kiện niêm yết, chứng khoán doanh nghiệp nhà nước/cty TNHH MTV do DNNN nắm 100% vốn điều lệ chuyển đổi thành công ty cổ phần, chứng khoán doanh nghiệp khác chưa đủ điều kiện niêm yết, chứng khoán doanh nghiệp khởi nghiệp sáng tạo, chứng khoán phái sinh và loại khác theo Chính phủ<br>b) Bất kỳ công ty chứng khoán nào được Ủy ban Chứng khoán Nhà nước cấp phép<br>c) Sở giao dịch chứng khoán Việt Nam — chỉ cho chứng khoán niêm yết<br>d) Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam — cho mọi loại chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 42 Luật Chứng khoán 2019: Sở giao dịch chứng khoán Việt Nam và công ty con được tổ chức thị trường giao dịch chứng khoán cho: chứng khoán đủ điều kiện niêm yết; chứng khoán của doanh nghiệp nhà nước, công ty trách nhiệm hữu hạn một thành viên do doanh nghiệp nhà nước nắm giữ 100% vốn điều lệ chuyển đổi thành công ty cổ phần; chứng khoán của các doanh nghiệp khác chưa đủ điều kiện niêm yết; chứng khoán của doanh nghiệp khởi nghiệp sáng tạo; chứng khoán phái sinh và các loại chứng khoán khác theo quy định của Chính phủ.</li>
  <li>Khoản 2 Điều 42: ngoài Sở giao dịch chứng khoán Việt Nam và công ty con, không tổ chức, cá nhân nào được phép tổ chức và vận hành thị trường giao dịch chứng khoán.</li>
  <li><strong>b sai:</strong> công ty chứng khoán chỉ là thành viên giao dịch (Điều 47); <strong>c sai:</strong> thị trường còn bao gồm phần cho chứng khoán chưa niêm yết; <strong>d sai:</strong> Tổng công ty lưu ký và bù trừ làm nghiệp vụ lưu ký, bù trừ (Điều 52), không tổ chức thị trường.</li>
</ul>
<p class="src">Nguồn: slide 5 · Luật Chứng khoán 2019 (khoản 1, 2 Điều 42)</p>`
  },
  {
    id: "cd6-s6-dieu43-thanh-lap-sgdck",
    front: `<p class="q">Sở giao dịch chứng khoán Việt Nam được thành lập, vận hành và giám sát như thế nào?</p>
<p class="q">a) Doanh nghiệp theo Luật Chứng khoán và Luật Doanh nghiệp, Nhà nước nắm giữ trên 50% vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết; Thủ tướng Chính phủ quyết định thành lập, giải thể, mô hình hoạt động, hình thức sở hữu, chức năng, quyền, nghĩa vụ và việc thành lập công ty con theo đề nghị Bộ trưởng Bộ Tài chính; chịu quản lý, giám sát của Ủy ban Chứng khoán Nhà nước<br>b) Công ty đại chúng do Bộ Tài chính nắm 100% vốn, Bộ Tài chính trực tiếp giám sát<br>c) Tổ chức sự nghiệp nhà nước, không phải doanh nghiệp<br>d) Công ty cổ phần tư nhân, Ủy ban Chứng khoán Nhà nước nắm giữ trên 50% vốn</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 43 Luật Chứng khoán 2019: Sở giao dịch chứng khoán Việt Nam là doanh nghiệp được thành lập và hoạt động theo quy định của Luật này và Luật Doanh nghiệp, do Nhà nước nắm giữ trên 50% vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết.</li>
  <li>Khoản 2 Điều 43: Thủ tướng Chính phủ quyết định thành lập, giải thể, mô hình hoạt động, hình thức sở hữu, chức năng, quyền và nghĩa vụ của Sở giao dịch chứng khoán Việt Nam và việc thành lập công ty con theo đề nghị của Bộ trưởng Bộ Tài chính.</li>
  <li>Khoản 3 Điều 43: Sở giao dịch chứng khoán Việt Nam và công ty con chịu sự quản lý và giám sát của Ủy ban Chứng khoán Nhà nước.</li>
  <li><strong>b, c, d sai:</strong> đếm vốn sai (trên 50%, không nhất thiết 100%), sai bản chất (doanh nghiệp, không phải tổ chức sự nghiệp) và sai cơ quan nắm vốn (Nhà nước, không phải Ủy ban Chứng khoán Nhà nước).</li>
</ul>
<p class="src">Nguồn: slide 6 · Luật Chứng khoán 2019 (Điều 43)</p>`
  },
  {
    id: "cd6-s7-dieu44-co-cau-to-chuc",
    front: `<p class="q">Ai quyết định cơ cấu tổ chức quản lý của Sở giao dịch chứng khoán Việt Nam và ai phê chuẩn/bổ nhiệm Chủ tịch Hội đồng quản trị, Tổng giám đốc?</p>`,
    back: `<p class="tag">Điều 44 Luật Chứng khoán 2019</p>
<ul>
  <li>Khoản 1: Thủ tướng Chính phủ quyết định cơ cấu tổ chức quản lý của Sở giao dịch chứng khoán Việt Nam theo quy định của Luật này, Luật Doanh nghiệp và quy định khác của pháp luật có liên quan.</li>
  <li>Khoản 2: Chủ tịch Hội đồng thành viên hoặc Chủ tịch Hội đồng quản trị, Tổng giám đốc (Giám đốc) Sở giao dịch chứng khoán Việt Nam do <strong>Bộ trưởng Bộ Tài chính</strong> phê chuẩn hoặc bổ nhiệm, miễn nhiệm theo đề nghị của Hội đồng thành viên hoặc Hội đồng quản trị và ý kiến của Chủ tịch Ủy ban Chứng khoán Nhà nước.</li>
  <li>Khoản 3: quyền và nhiệm vụ của Hội đồng thành viên hoặc Hội đồng quản trị, Tổng giám đốc, Ban kiểm soát thực hiện theo quy định của pháp luật và Điều lệ Sở giao dịch chứng khoán Việt Nam.</li>
  <li>Dễ nhầm: cơ cấu tổ chức — Thủ tướng quyết; còn bổ nhiệm lãnh đạo chủ chốt — Bộ trưởng Bộ Tài chính phê chuẩn/bổ nhiệm (khác với Điều 45: Điều lệ do Bộ trưởng phê chuẩn hoặc ban hành theo đề nghị Hội đồng và ý kiến Chủ tịch Ủy ban Chứng khoán Nhà nước).</li>
</ul>
<p class="src">Nguồn: slide 7 · Luật Chứng khoán 2019 (Điều 44; khoản 1 Điều 45)</p>`
  },
  {
    id: "cd6-s8-dieu46-quyen-sgdck",
    front: `<p class="q">Nêu các quyền chủ yếu của Sở giao dịch chứng khoán Việt Nam theo Điều 46 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">Quyền của Sở giao dịch chứng khoán Việt Nam — khoản 1 Điều 46</p>
<ul>
  <li><strong>a)</strong> Ban hành các quy chế về niêm yết chứng khoán, giao dịch chứng khoán, công bố thông tin, thành viên và các quy chế nghiệp vụ khác sau khi được Ủy ban Chứng khoán Nhà nước chấp thuận.</li>
  <li><strong>b)</strong> Tổ chức, vận hành thị trường giao dịch chứng khoán.</li>
  <li><strong>c)</strong> Cảnh báo, kiểm soát, hạn chế giao dịch chứng khoán theo quy định của pháp luật và quy chế của Sở.</li>
  <li><strong>d)</strong> Tạm ngừng, đình chỉ giao dịch đối với một hoặc một số chứng khoán khi giá, khối lượng giao dịch biến động bất thường, tổ chức niêm yết/đăng ký giao dịch không khắc phục được nguyên nhân đưa chứng khoán vào diện cảnh báo, kiểm soát, hạn chế giao dịch, hoặc khi cần bảo vệ quyền, lợi ích hợp pháp của nhà đầu tư và bảo đảm ổn định, an toàn thị trường.</li>
  <li><strong>đ)</strong> Chấp thuận, thay đổi, hủy bỏ niêm yết, đăng ký giao dịch và giám sát việc duy trì điều kiện niêm yết của tổ chức niêm yết. <strong>e)</strong> Chấp thuận, hủy bỏ tư cách thành viên. <strong>i)</strong> Kiểm tra, xử lý vi phạm đối với thành viên, tổ chức niêm yết, tổ chức đăng ký giao dịch theo quy chế.</li>
  <li>Có thêm: cung cấp dịch vụ đấu giá, đấu thầu, thông tin thị trường, hạ tầng công nghệ (g); làm trung gian hòa giải tranh chấp giao dịch theo yêu cầu thành viên (h).</li>
</ul>
<p class="src">Nguồn: slide 8 · Luật Chứng khoán 2019 (khoản 1 Điều 46)</p>`
  },
  {
    id: "cd6-s9-dieu46-nghia-vu-sgdck",
    front: `<p class="q">Nêu các nghĩa vụ chủ yếu của Sở giao dịch chứng khoán Việt Nam theo Điều 46 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">Nghĩa vụ của Sở giao dịch chứng khoán Việt Nam — khoản 2 Điều 46</p>
<ul>
  <li><strong>a)</strong> Bảo đảm hoạt động giao dịch chứng khoán trên thị trường được tiến hành công khai, công bằng, trật tự, an toàn và hiệu quả.</li>
  <li><strong>b)</strong> Thực hiện chế độ kế toán, kiểm toán, thống kê, nghĩa vụ tài chính, báo cáo, công bố thông tin theo quy định của pháp luật.</li>
  <li><strong>c)</strong> Giám sát hoạt động giao dịch, việc tuân thủ nghĩa vụ của thành viên, hoạt động công bố thông tin của tổ chức niêm yết, tổ chức đăng ký giao dịch và nhà đầu tư thuộc đối tượng công bố thông tin (Điều 118).</li>
  <li><strong>d)</strong> Ban hành tiêu chí giám sát giao dịch, chỉ tiêu báo cáo giám sát giao dịch áp dụng cho thành viên sau khi được Ủy ban Chứng khoán Nhà nước chấp thuận.</li>
  <li><strong>đ)</strong> Báo cáo, kiến nghị Ủy ban Chứng khoán Nhà nước các biện pháp ứng phó, khắc phục sự cố, sự kiện, biến động ảnh hưởng an toàn, ổn định, tính toàn vẹn thị trường; vi phạm của nhà đầu tư, thành viên, tổ chức niêm yết, tổ chức đăng ký giao dịch.</li>
  <li>Có thêm: phối hợp tuyên truyền, phổ biến kiến thức về chứng khoán (e); cung cấp thông tin, phối hợp với Tổng công ty lưu ký và bù trừ và cơ quan có thẩm quyền trong điều tra, phòng chống vi phạm (g).</li>
  <li>Khoản 3: cán bộ, nhân viên khi thực thi nhiệm vụ phải tuân thủ pháp luật chứng khoán, quy tắc đạo đức nghề nghiệp, bảo mật thông tin.</li>
</ul>
<p class="src">Nguồn: slide 9 · Luật Chứng khoán 2019 (khoản 2, 3 Điều 46; Điều 118)</p>`
  },
  {
    id: "cd6-s10-dieu47-thanh-vien",
    front: `<p class="q">Thành viên của Sở giao dịch chứng khoán Việt Nam gồm những loại nào?</p>
<p class="q">a) Thành viên giao dịch (công ty chứng khoán được chấp thuận) và thành viên giao dịch đặc biệt (ngân hàng thương mại, chi nhánh ngân hàng nước ngoài và các tổ chức khác được chấp thuận)<br>b) Thành viên giao dịch và thành viên lưu ký<br>c) Thành viên giao dịch, thành viên bù trừ và thành viên lưu ký<br>d) Chỉ công ty chứng khoán có vốn điều lệ từ 100 tỷ đồng trở lên</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 47 Luật Chứng khoán 2019: thành viên của Sở giao dịch chứng khoán Việt Nam gồm <strong>thành viên giao dịch</strong> — công ty chứng khoán được Sở giao dịch chứng khoán Việt Nam chấp thuận trở thành thành viên giao dịch; và <strong>thành viên giao dịch đặc biệt</strong> — ngân hàng thương mại, chi nhánh ngân hàng nước ngoài và các tổ chức khác được Sở giao dịch chứng khoán Việt Nam chấp thuận trở thành thành viên giao dịch đặc biệt.</li>
  <li><strong>b, c sai:</strong> thành viên lưu ký, thành viên bù trừ thuộc hệ thống Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam (Chương V), không phải thành viên của Sở giao dịch chứng khoán Việt Nam.</li>
  <li>Quyền của thành viên: dùng hệ thống giao dịch và dịch vụ, nhận thông tin thị trường, đề nghị hòa giải, kiến nghị (khoản 2). Nghĩa vụ: chịu giám sát, công bố thông tin, hỗ trợ thành viên khác khi được yêu cầu (khoản 3).</li>
  <li>Khoản 4: Chính phủ quy định điều kiện, hồ sơ, trình tự, thủ tục trở thành thành viên.</li>
</ul>
<p class="src">Nguồn: slide 10 · Luật Chứng khoán 2019 (Điều 47)</p>`
  },
  {
    id: "cd6-s11-dieu48-niem-yet-dang-ky",
    front: `<p class="q">Những chứng khoán nào bắt buộc phải niêm yết, đăng ký giao dịch trên hệ thống giao dịch chứng khoán?</p>
<p class="q">a) Chứng khoán đã chào bán ra công chúng, cổ phiếu của công ty đại chúng, chứng chỉ quỹ đóng, chứng chỉ quỹ hoán đổi danh mục, chứng quyền có bảo đảm, hợp đồng tương lai, hợp đồng quyền chọn do Ủy ban Chứng khoán Nhà nước chấp thuận<br>b) Mọi chứng khoán của công ty cổ phần<br>c) Chỉ cổ phiếu của công ty đại chúng có vốn hóa trên 1.000 tỷ đồng<br>d) Công cụ nợ của Chính phủ — bắt buộc niêm yết khi phát hành</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 48 Luật Chứng khoán 2019: chứng khoán đã chào bán ra công chúng, cổ phiếu của công ty đại chúng, chứng chỉ quỹ đóng, chứng chỉ quỹ hoán đổi danh mục, chứng quyền có bảo đảm, hợp đồng tương lai, hợp đồng quyền chọn do Ủy ban Chứng khoán Nhà nước chấp thuận phải được niêm yết, đăng ký giao dịch trên hệ thống giao dịch chứng khoán.</li>
  <li>Khoản 2 Điều 48: công cụ nợ của Chính phủ, trái phiếu được Chính phủ bảo lãnh và trái phiếu chính quyền địa phương được niêm yết theo <strong>đề nghị</strong> của tổ chức phát hành hoặc tổ chức được ủy quyền — không bắt buộc từ thời điểm phát hành.</li>
  <li>Khoản 3 Điều 48: tổ chức phát hành nộp hồ sơ chịu trách nhiệm trước pháp luật về tính chính xác, trung thực, đầy đủ của hồ sơ; tổ chức tư vấn, tổ chức kiểm toán, người ký báo cáo kiểm toán và bất kỳ tổ chức, cá nhân xác nhận hồ sơ chịu trách nhiệm trong phạm vi liên quan.</li>
  <li>Khoản 4 Điều 48: Chính phủ quy định các loại chứng khoán khác phải niêm yết, đăng ký giao dịch; phân bảng niêm yết; điều kiện niêm yết; hồ sơ, thủ tục; thay đổi, hủy bỏ niêm yết (thực hiện tại Nghị định 155/2020/NĐ-CP).</li>
</ul>
<p class="src">Nguồn: slide 11 · Luật Chứng khoán 2019 (Điều 48) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd6-s12-dieu49-tam-ngung-toan-thi-truong",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước tạm ngừng, đình chỉ một phần hoặc toàn bộ hoạt động giao dịch của Sở giao dịch chứng khoán Việt Nam và công ty con trong những trường hợp nào? Khi nào khôi phục?</p>`,
    back: `<p class="tag">Tạm ngừng, đình chỉ — Điều 49 Luật Chứng khoán 2019</p>
<ul>
  <li><strong>Khoản 1 — hai nhóm trường hợp:</strong></li>
  <li><strong>điểm a:</strong> xảy ra chiến tranh, thảm họa tự nhiên, biến động lớn của nền kinh tế, sự cố hệ thống giao dịch hoặc các sự kiện bất khả kháng khác làm ảnh hưởng đến hoạt động giao dịch bình thường của thị trường giao dịch chứng khoán.</li>
  <li><strong>điểm b:</strong> thị trường giao dịch chứng khoán có biến động bất thường hoặc trong trường hợp cần thiết để bảo vệ quyền, lợi ích hợp pháp của nhà đầu tư và bảo đảm ổn định, an toàn, tính toàn vẹn của thị trường chứng khoán.</li>
  <li><strong>Khoản 2 — khôi phục:</strong> Ủy ban Chứng khoán Nhà nước khôi phục một phần hoặc toàn bộ hoạt động giao dịch khi những nguyên nhân dẫn đến tạm ngừng, đình chỉ được khắc phục.</li>
  <li>Phân biệt thẩm quyền: <strong>Ủy ban Chứng khoán Nhà nước</strong> tạm ngừng toàn bộ hoạt động của Sở (Điều 49); <strong>Sở giao dịch chứng khoán Việt Nam</strong> tạm ngừng, đình chỉ giao dịch một hoặc một số chứng khoán (điểm d khoản 1 Điều 46).</li>
</ul>
<p class="src">Nguồn: slide 12 · Luật Chứng khoán 2019 (Điều 49; điểm d khoản 1 Điều 46)</p>`
  },
  {
    id: "cd6-s13-dieu50-giao-dich-ck",
    front: `<p class="q">Cổ phiếu niêm yết có được giao dịch ngoài hệ thống giao dịch chứng khoán không? Việc tổ chức giao dịch loại chứng khoán mới, phương thức mới, hệ thống giao dịch mới cần điều kiện gì?</p>`,
    back: `<p class="tag">Điều 50 Luật Chứng khoán 2019</p>
<ul>
  <li><strong>Khoản 1:</strong> chứng khoán niêm yết, đăng ký giao dịch được tổ chức giao dịch theo phương thức khớp lệnh tập trung, phương thức giao dịch thỏa thuận và phương thức giao dịch khác quy định tại Quy chế giao dịch chứng khoán của Sở giao dịch chứng khoán Việt Nam.</li>
  <li><strong>Khoản 2:</strong> chứng khoán niêm yết, đăng ký giao dịch <strong>không được giao dịch bên ngoài</strong> hệ thống giao dịch chứng khoán do Sở giao dịch chứng khoán Việt Nam và công ty con tổ chức, <strong>trừ</strong> trường hợp giao dịch không mang tính chất mua bán hoặc giao dịch khác không thể thực hiện được thông qua hệ thống giao dịch chứng khoán.</li>
  <li><strong>Khoản 3:</strong> việc tổ chức giao dịch loại chứng khoán mới, thay đổi và áp dụng phương thức giao dịch mới, đưa vào vận hành hệ thống giao dịch mới phải được <strong>Ủy ban Chứng khoán Nhà nước chấp thuận</strong>.</li>
  <li><strong>Khoản 4:</strong> Bộ trưởng Bộ Tài chính quy định chi tiết về giao dịch chứng khoán, giám sát giao dịch và các trường hợp giao dịch không mang tính chất mua bán, không thể thực hiện qua hệ thống giao dịch (hướng dẫn tại Thông tư 120/2020/TT-BTC).</li>
  <li>Bổ sung khoản 5: việc kết nối giao dịch chứng khoán với Sở giao dịch chứng khoán nước ngoài do Thủ tướng Chính phủ quyết định theo đề nghị Bộ trưởng Bộ Tài chính.</li>
</ul>
<p class="src">Nguồn: slide 13 · Luật Chứng khoán 2019 (Điều 50) · Thông tư 120/2020/TT-BTC</p>`
  },
  {
    id: "cd6-s14-dieu51-ndt-nuoc-ngoai",
    front: `<p class="q">Nhà đầu tư nước ngoài, tổ chức kinh tế có vốn đầu tư nước ngoài tham gia thị trường chứng khoán Việt Nam theo quy định nào?</p>`,
    back: `<p class="tag">Điều 51 Luật Chứng khoán 2019</p>
<ul>
  <li><strong>Khoản 1:</strong> nhà đầu tư nước ngoài, tổ chức kinh tế có vốn đầu tư nước ngoài khi tham gia đầu tư, hoạt động trên thị trường chứng khoán Việt Nam tuân thủ quy định về <strong>tỷ lệ sở hữu nước ngoài</strong>, điều kiện, trình tự, thủ tục đầu tư theo quy định của pháp luật về chứng khoán và thị trường chứng khoán.</li>
  <li><strong>Khoản 2:</strong> Chính phủ quy định chi tiết tỷ lệ sở hữu nước ngoài, điều kiện, trình tự, thủ tục đầu tư, việc tham gia của nhà đầu tư nước ngoài, tổ chức kinh tế có vốn đầu tư nước ngoài trên thị trường chứng khoán Việt Nam (Nghị định 155/2020/NĐ-CP).</li>
</ul>
<p class="src">Nguồn: slide 14 · Luật Chứng khoán 2019 (Điều 51) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "cd6-s15-d109-khoan-a-b-dieu-kien-ny",
    front: `<p class="q">Điều kiện niêm yết cổ phiếu về vốn, giá trị vốn hóa, thời gian giao dịch trên Upcom và kết quả hoạt động theo Điều 109 Nghị định 155/2020/NĐ-CP?</p>
<p class="q">a) Vốn điều lệ đã góp từ 30 tỷ đồng trở lên và giá trị vốn hóa tối thiểu 30 tỷ đồng; đã giao dịch trên Upcom tối thiểu 02 năm (trừ đã chào bán ra công chúng, doanh nghiệp cổ phần hóa); ROE năm liền trước năm đăng ký niêm yết tối thiểu 5%, 02 năm liền trước có lãi, không có nợ phải trả quá hạn trên 01 năm, không có lỗ lũy kế<br>b) Vốn điều lệ từ 50 tỷ đồng trở lên; giao dịch trên Upcom tối thiểu 01 năm; ROE tối thiểu 10%<br>c) Chỉ cần vốn điều lệ 30 tỷ đồng hoặc chỉ cần vốn hóa 30 tỷ đồng; không yêu cầu giao dịch trên Upcom<br>d) Vốn điều lệ 30 tỷ đồng trở lên; ROE 03 năm liên tiếp tối thiểu 5%; không yêu cầu không có lỗ lũy kế</p>`,
    back: `<p class="tag">Đáp án: a — Điều 109 Nghị định 155/2020/NĐ-CP</p>
<ul>
  <li><strong>Vốn và vốn hóa:</strong> là công ty cổ phần có vốn điều lệ đã góp tại thời điểm đăng ký niêm yết từ 30 tỷ đồng trở lên, đồng thời giá trị vốn hóa tối thiểu 30 tỷ đồng. Vốn hóa được tính theo bình quân gia quyền giá thanh toán trong đợt chào bán ra công chúng gần nhất, hoặc giá tham chiếu bình quân 30 phiên Upcom liền trước khi nộp hồ sơ, hoặc bình quân gia quyền giá thanh toán trong đợt bán cổ phần lần đầu của doanh nghiệp cổ phần hóa.</li>
  <li><strong>Giao dịch Upcom:</strong> phải được Đại hội đồng cổ đông thông qua niêm yết và đã giao dịch tối thiểu 02 năm, trừ tổ chức đã chào bán cổ phiếu ra công chúng hoặc doanh nghiệp cổ phần hóa.</li>
  <li><strong>Kết quả hoạt động:</strong> ROE năm liền trước tối thiểu 5%; hoạt động kinh doanh của 02 năm liền trước có lãi; không có khoản nợ phải trả quá hạn trên 01 năm; không có lỗ lũy kế theo báo cáo tài chính gần nhất áp dụng.</li>
  <li><strong>b, c, d sai:</strong> các mốc 50 tỷ, 100 tỷ, ROE 10%, 01 năm Upcom, ROE 3 năm không đúng; vốn 30 tỷ và vốn hóa 30 tỷ đều phải đồng thời đạt, không phải lựa chọn thay thế nhau.</li>
</ul>
<p class="src">Nguồn: slide 15 · Nghị định 155/2020/NĐ-CP (điểm a, b, c khoản 1 Điều 109)</p>`
  },
  {
    id: "cd6-s16-d109-khoan-d-e-g",
    front: `<p class="q">Nêu các điều kiện niêm yết cổ phiếu về cơ cấu cổ đông không phải cổ đông lớn, cam kết nắm giữ của người quản lý và điều kiện pháp lý theo Điều 109 Nghị định 155/2020/NĐ-CP.</p>`,
    back: `<p class="tag">Các điều kiện còn lại — Điều 109 Nghị định 155/2020/NĐ-CP</p>
<ul>
  <li><strong>điểm d (cơ cấu cổ đông):</strong> trừ doanh nghiệp cổ phần hóa, tổ chức đăng ký niêm yết phải có tối thiểu 15% số cổ phiếu có quyền biểu quyết do ít nhất 100 cổ đông không phải cổ đông lớn nắm giữ; trường hợp vốn điều lệ từ 1.000 tỷ đồng trở lên, tỷ lệ tối thiểu là 10% số cổ phiếu có quyền biểu quyết.</li>
  <li><strong>điểm đ (cam kết nắm giữ):</strong> cổ đông là cá nhân, tổ chức có đại diện sở hữu là Chủ tịch Hội đồng quản trị, thành viên Hội đồng quản trị, Trưởng Ban kiểm soát và thành viên Ban kiểm soát (Kiểm soát viên), Tổng giám đốc (Giám đốc), Phó Tổng giám đốc (Phó Giám đốc), Kế toán trưởng, Giám đốc tài chính và các chức danh quản lý tương đương do Đại hội đồng cổ đông bầu hoặc Hội đồng quản trị bổ nhiệm và cổ đông lớn là người có liên quan của các đối tượng trên phải cam kết tiếp tục nắm giữ 100% số cổ phiếu do mình sở hữu trong 06 tháng kể từ ngày giao dịch đầu tiên của cổ phiếu trên Sở giao dịch chứng khoán và 50% số cổ phiếu này trong 06 tháng tiếp theo, không tính số cổ phiếu thuộc sở hữu nhà nước do các cá nhân trên đại diện nắm giữ.</li>
  <li><strong>điểm e (pháp lý):</strong> công ty, người đại diện theo pháp luật của công ty không bị xử lý vi phạm trong thời hạn 02 năm tính đến thời điểm đăng ký niêm yết do thực hiện hành vi bị nghiêm cấm trong hoạt động về chứng khoán và thị trường chứng khoán quy định tại Điều 12 Luật Chứng khoán.</li>
  <li><strong>điểm g:</strong> có công ty chứng khoán tư vấn hồ sơ, trừ trường hợp tổ chức đăng ký niêm yết là công ty chứng khoán.</li>
  <li>Ngoài ra khoản 2 Điều 108: việc phân loại, sắp xếp cổ phiếu niêm yết căn cứ tiêu chí tại quy chế niêm yết của Sở giao dịch chứng khoán Việt Nam — vốn điều lệ, giá trị vốn hóa, thời gian hoạt động, tình hình tài chính, cơ cấu cổ đông không phải cổ đông lớn, quản trị công ty.</li>
</ul>
<p class="src">Nguồn: slide 16 · Nghị định 155/2020/NĐ-CP (điểm d, đ, e, g khoản 1 Điều 109; khoản 2 Điều 108) · Luật Chứng khoán 2019 (Điều 12)</p>`
  },
  {
    id: "cd6-s17-d110-d111-ho-so-thu-tuc",
    front: `<p class="q">Trong bao lâu Sở giao dịch chứng khoán phải quyết định chấp thuận niêm yết và tổ chức đăng ký niêm yết phải đưa chứng khoán vào giao dịch?</p>
<p class="q">a) Chấp thuận trong 30 ngày kể từ ngày nhận hồ sơ đầy đủ, hợp lệ; đưa vào giao dịch trong 90 ngày kể từ ngày được chấp thuận<br>b) Chấp thuận trong 45 ngày; đưa vào giao dịch trong 60 ngày<br>c) Chấp thuận trong 90 ngày; đưa vào giao dịch trong 30 ngày<br>d) Chấp thuận ngay, không giới hạn thời hạn đưa vào giao dịch</p>`,
    back: `<p class="tag">Đáp án: a — Điều 111 Nghị định 155/2020/NĐ-CP</p>
<ul>
  <li>Khoản 1 Điều 111: trong thời hạn 30 ngày kể từ ngày nhận được hồ sơ đăng ký niêm yết đầy đủ và hợp lệ, Sở giao dịch chứng khoán có quyết định chấp thuận niêm yết; trường hợp từ chối, phải trả lời bằng văn bản và nêu rõ lý do.</li>
  <li>Khoản 2 Điều 111: trong thời hạn 90 ngày kể từ ngày được chấp thuận niêm yết, tổ chức đăng ký niêm yết phải đưa chứng khoán vào giao dịch.</li>
  <li>Đối chiếu hủy niêm yết: cổ phiếu không đưa vào giao dịch trong thời hạn 90 ngày kể từ ngày Sở giao dịch chứng khoán chấp thuận đăng ký niêm yết là một trường hợp hủy bỏ niêm yết bắt buộc (điểm đ khoản 1 Điều 120).</li>
  <li>Hồ sơ đăng ký niêm yết cổ phiếu gồm: giấy đăng ký niêm yết (Mẫu số 28 Phụ lục), bản cáo bạch niêm yết (Mẫu số 29), sổ đăng ký cổ đông lập trong 01 tháng trước khi nộp hồ sơ, cam kết nắm giữ của người quản lý, hợp đồng tư vấn niêm yết, giấy chứng nhận đăng ký chứng khoán tập trung của Tổng công ty lưu ký và bù trừ, giấy chứng nhận đăng ký doanh nghiệp, báo cáo tài chính 02 năm liền trước theo Điều 107 (khoản 1 Điều 110).</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (Điều 111; khoản 1 Điều 110; điểm đ khoản 1 Điều 120)</p>`
  },
  {
    id: "cd6-d120-huy-niem-yet-bat-buoc",
    front: `<p class="q">Nêu một số trường hợp hủy bỏ niêm yết bắt buộc cổ phiếu công ty đại chúng theo Điều 120 Nghị định 155/2020/NĐ-CP và nghĩa vụ của công ty sau khi bị hủy niêm yết.</p>`,
    back: `<p class="tag">Hủy bỏ niêm yết bắt buộc — Điều 120 Nghị định 155/2020/NĐ-CP</p>
<ul>
  <li>Cổ phiếu công ty đại chúng bị hủy bỏ niêm yết khi xảy ra một trong các trường hợp (khoản 1), ví dụ:</li>
  <li><strong>điểm b:</strong> tổ chức niêm yết ngừng hoặc bị ngừng các hoạt động sản xuất, kinh doanh chính từ 01 năm trở lên; <strong>điểm c:</strong> bị thu hồi Giấy chứng nhận đăng ký doanh nghiệp hoặc Giấy phép hoạt động trong lĩnh vực chuyên ngành.</li>
  <li><strong>điểm d:</strong> cổ phiếu không có giao dịch tại Sở giao dịch chứng khoán trong thời hạn 12 tháng; <strong>điểm đ:</strong> cổ phiếu không đưa vào giao dịch trong thời hạn 90 ngày kể từ ngày Sở giao dịch chứng khoán chấp thuận đăng ký niêm yết.</li>
  <li><strong>điểm e:</strong> kết quả sản xuất, kinh doanh bị thua lỗ trong 03 năm liên tục hoặc tổng số lỗ lũy kế vượt quá số vốn điều lệ thực góp hoặc vốn chủ sở hữu âm trong báo cáo tài chính kiểm toán năm gần nhất trước thời điểm xem xét.</li>
  <li><strong>điểm h:</strong> tổ chức kiểm toán không chấp nhận thực hiện kiểm toán, có ý kiến kiểm toán trái ngược hoặc từ chối cho ý kiến với báo cáo tài chính năm gần nhất hoặc với báo cáo tài chính năm trong 03 năm liên tiếp.</li>
  <li><strong>điểm k:</strong> Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán phát hiện tổ chức niêm yết giả mạo hồ sơ niêm yết; <strong>điểm l:</strong> bị xử lý vi phạm về các hành vi bị nghiêm cấm quy định tại khoản 1, 2, 3, 7 Điều 12 Luật Chứng khoán.</li>
  <li><strong>Khoản 2:</strong> cổ phiếu của công ty hủy bỏ niêm yết nhưng vẫn đáp ứng điều kiện là công ty đại chúng phải đăng ký giao dịch trên hệ thống giao dịch Upcom theo Điều 133 Nghị định.</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (khoản 1, 2 Điều 120) · Luật Chứng khoán 2019 (Điều 12)</p>`
  },
  {
    id: "cd6-d121-huy-niem-yet-tu-nguyen",
    front: `<p class="q">Điều kiện hủy bỏ niêm yết tự nguyện cổ phiếu, chứng chỉ quỹ theo Điều 121 Nghị định 155/2020/NĐ-CP?</p>
<p class="q">a) Đại hội đồng cổ đông/Đại hội nhà đầu tư thông qua với trên 50% số phiếu biểu quyết của các cổ đông không phải là cổ đông lớn; chỉ thực hiện sau tối thiểu 02 năm kể từ ngày có quyết định chấp thuận niêm yết trên Sở giao dịch chứng khoán<br>b) Được Hội đồng quản trị thông qua và thực hiện bất kỳ lúc nào<br>c) Chỉ cần báo cáo Ủy ban Chứng khoán Nhà nước trước 30 ngày<br>d) Sau tối thiểu 01 năm niêm yết và được 100% cổ đông đồng ý</p>`,
    back: `<p class="tag">Đáp án: a — Điều 121 Nghị định 155/2020/NĐ-CP</p>
<ul>
  <li><strong>điểm a khoản 1:</strong> quyết định hủy bỏ niêm yết tự nguyện được Đại hội đồng cổ đông (cổ phiếu) hoặc Đại hội nhà đầu tư (chứng chỉ quỹ) thông qua theo quy định pháp luật doanh nghiệp, Điều lệ quỹ, trong đó phải được <strong>trên 50% số phiếu biểu quyết của các cổ đông không phải là cổ đông lớn</strong> thông qua.</li>
  <li><strong>điểm b khoản 1:</strong> việc hủy bỏ niêm yết tự nguyện chỉ được thực hiện <strong>sau tối thiểu 02 năm</strong> kể từ ngày có quyết định chấp thuận niêm yết trên Sở giao dịch chứng khoán.</li>
  <li><strong>Khoản 3:</strong> hồ sơ đề nghị gồm giấy đề nghị hủy bỏ niêm yết tự nguyện theo Mẫu số 32 Phụ lục, quyết định Đại hội đồng cổ đông/Đại hội nhà đầu tư/Hội đồng quản trị (chứng quyền có bảo đảm), phương án giải quyết quyền lợi cho cổ đông sau khi hủy niêm yết đã được Đại hội đồng cổ đông thông qua.</li>
  <li><strong>Khoản 4:</strong> trong thời hạn 07 ngày làm việc kể từ ngày nhận hồ sơ đầy đủ, hợp lệ, Sở giao dịch chứng khoán ban hành quyết định chấp thuận hủy niêm yết tự nguyện; trường hợp từ chối phải trả lời bằng văn bản và nêu rõ lý do.</li>
  <li>Chứng quyền có bảo đảm: tổ chức phát hành được hủy niêm yết tự nguyện một phần hoặc toàn bộ chứng quyền chưa lưu hành sau ngày niêm yết tối thiểu 30 ngày; số chứng quyền còn lại (trừ phần dự kiến hủy) phải đạt tối thiểu 10% số chứng quyền đã phát hành, hoặc tổ chức phát hành đã sở hữu toàn bộ số chứng quyền đã phát hành (khoản 2).</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (Điều 121)</p>`
  },
  {
    id: "cd6-d122-dang-ky-niem-yet-lai",
    front: `<p class="q">Công ty có cổ phiếu bị hủy bỏ niêm yết theo Điều 120, Điều 121 Nghị định 155/2020/NĐ-CP khi nào được đăng ký niêm yết lại?</p>
<p class="q">a) Chỉ được đăng ký niêm yết lại sau khi giao dịch tối thiểu 02 năm trên hệ thống giao dịch Upcom; điều kiện, hồ sơ, thủ tục thực hiện theo Điều 110, Điều 111 của Nghị định<br>b) Được niêm yết lại ngay nếu khắc phục được nguyên nhân<br>c) Sau 06 tháng giao dịch trên Upcom<br>d) Không được niêm yết lại</p>`,
    back: `<p class="tag">Đáp án: a — Điều 122 Nghị định 155/2020/NĐ-CP</p>
<ul>
  <li>Khoản 1 Điều 122: tổ chức có cổ phiếu bị hủy niêm yết theo Điều 120, Điều 121 của Nghị định chỉ được đăng ký niêm yết lại sau khi <strong>giao dịch tối thiểu 02 năm trên hệ thống giao dịch Upcom</strong>.</li>
  <li>Khoản 2 Điều 122: điều kiện, hồ sơ và thủ tục đăng ký niêm yết lại thực hiện theo quy định tại Điều 110 (hồ sơ đăng ký niêm yết cổ phiếu, chứng chỉ quỹ), Điều 111 (thủ tục đăng ký niêm yết) của Nghị định.</li>
  <li>Kết hợp với Điều 109: vẫn phải đáp ứng đầy đủ các điều kiện niêm yết cổ phiếu (vốn, vốn hóa, ROE, cơ cấu cổ đông, cam kết nắm giữ, không vi phạm hành vi bị cấm, tư vấn niêm yết).</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (Điều 122; Điều 109, 110, 111)</p>`
  },
  {
    id: "cd6-s17-tt120-khop-lenh-tap-trung",
    front: `<p class="q">Phương thức giao dịch trên hệ thống giao dịch chứng khoán theo Điều 3 Thông tư 120/2020/TT-BTC và nguyên tắc khớp lệnh?</p>
<p class="q">a) Khớp lệnh tập trung (ưu tiên giá và thời gian) và giao dịch thỏa thuận (các bên tự thỏa thuận, thống nhất nội dung giao dịch)<br>b) Chỉ khớp lệnh liên tục, không có giao dịch thỏa thuận<br>c) Chỉ giao dịch thỏa thuận trên Upcom, khớp lệnh trên sàn niêm yết<br>d) Do công ty chứng khoán tự chọn phương thức cho từng lệnh</p>`,
    back: `<p class="tag">Đáp án: a — Điều 3 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li>Khoản 1: Sở giao dịch chứng khoán tổ chức giao dịch chứng khoán theo phương thức <strong>khớp lệnh tập trung</strong> và phương thức <strong>giao dịch thỏa thuận</strong>; khớp lệnh tập trung phải bảo đảm nguyên tắc <strong>ưu tiên về giá và thời gian</strong>; giao dịch thỏa thuận thực hiện theo nguyên tắc các bên tham gia tự thỏa thuận, thống nhất các nội dung giao dịch.</li>
  <li>Khớp lệnh tập trung gồm khớp lệnh định kỳ và khớp lệnh liên tục (khoản 4 Điều 2); khớp lệnh định kỳ gồm khớp lệnh mở cửa, khớp lệnh đóng cửa, khớp lệnh định kỳ phiên giao dịch lưu động.</li>
  <li>Khoản 2: chứng khoán quy định tại khoản 1 Điều 1 được giao dịch trên hệ thống không bao gồm các trường hợp chuyển quyền sở hữu ngoài hệ thống giao dịch theo pháp luật đăng ký, lưu ký, bù trừ, thanh toán; Sở giao dịch chứng khoán được tổ chức các phiên giao dịch mua bắt buộc (buy in).</li>
  <li>Khoản 3: Sở giao dịch chứng khoán Việt Nam ban hành quy chế giao dịch gồm phương thức giao dịch, thời gian giao dịch, giá tham chiếu, biên độ dao động giá, cơ chế ngắt mạch thị trường (nếu có), các loại lệnh, sửa lệnh/hủy lệnh, tạm ngừng, đình chỉ một phần hoặc toàn bộ giao dịch của một mã chứng khoán.</li>
  <li>Phân biệt với Luật Chứng khoán: Điều 50 cho phép thêm "phương thức giao dịch khác" theo Quy chế giao dịch chứng khoán của Sở giao dịch chứng khoán Việt Nam.</li>
</ul>
<p class="src">Nguồn: slide 17 · Thông tư 120/2020/TT-BTC (Điều 2, Điều 3) · Luật Chứng khoán 2019 (Điều 50)</p>`
  },
  {
    id: "cd6-s18-tt120-bien-do-ngat-mach",
    front: `<p class="q">Ai quyết định biên độ dao động giá và cơ chế ngắt mạch thị trường (circuit breaker)? Khi nào Ủy ban Chứng khoán Nhà nước can thiệp?</p>`,
    back: `<p class="tag">Biên độ dao động giá và ngắt mạch thị trường — Điều 4, Điều 5 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li><strong>Biên độ dao động giá (Điều 4):</strong> Sở giao dịch chứng khoán Việt Nam quyết định sau khi được Ủy ban Chứng khoán Nhà nước chấp thuận; trong trường hợp cần thiết để ổn định thị trường, Ủy ban Chứng khoán Nhà nước quyết định điều chỉnh biên độ dao động giá và công bố trên cổng thông tin điện tử của Ủy ban.</li>
  <li><strong>Ngắt mạch thị trường (Điều 5):</strong> Sở giao dịch chứng khoán Việt Nam quyết định cơ chế ngắt mạch thị trường sau khi được Ủy ban Chứng khoán Nhà nước chấp thuận; căn cứ điều kiện thực tiễn của thị trường, Ủy ban Chứng khoán Nhà nước quyết định áp dụng cơ chế ngắt mạch thị trường hoặc cơ chế ngắt mạch thị trường kết hợp với biên độ dao động giá.</li>
  <li><strong>Khái niệm (Điều 2):</strong> biên độ dao động giá là giới hạn dao động giá chứng khoán trong ngày giao dịch tính theo tỷ lệ phần trăm (%) so với giá tham chiếu; ngắt mạch thị trường (circuit breaker) là cơ chế tạm dừng giao dịch tự động trong phiên giao dịch khi giá chứng khoán hoặc chỉ số chứng khoán biến động chạm các ngưỡng xác định trên hệ thống giao dịch chứng khoán; giá tham chiếu là mức giá do Sở giao dịch chứng khoán xác định làm cơ sở xác định giá trần, giá sàn trong ngày giao dịch.</li>
  <li>Chúng thuộc quy chế giao dịch Sở giao dịch chứng khoán Việt Nam phải ban hành (điểm b khoản 3 Điều 3).</li>
</ul>
<p class="src">Nguồn: slide 18 · Thông tư 120/2020/TT-BTC (khoản 1, 2, 3 Điều 2; Điều 4; Điều 5; điểm b khoản 3 Điều 3)</p>`
  },
  {
    id: "cd6-s19-tt120-dat-lenh-co-du-tien",
    front: `<p class="q">Nhà đầu tư đặt lệnh mua, lệnh bán trên thị trường giao dịch chứng khoán phải tuân thủ nguyên tắc nào theo Điều 7 Thông tư 120/2020/TT-BTC?</p>`,
    back: `<p class="tag">Nguyên tắc đặt lệnh — Điều 7 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li><strong>Lệnh mua (khoản 1):</strong> nhà đầu tư chỉ được đặt lệnh mua chứng khoán khi có đủ tiền trên tài khoản giao dịch chứng khoán, ngoại trừ giao dịch ký quỹ theo Điều 9; trường hợp mở tài khoản lưu ký tại ngân hàng lưu ký và tài khoản giao dịch tại công ty chứng khoán, nhà đầu tư được đặt lệnh mua và công ty chứng khoán được thực hiện lệnh mua khi có bảo lãnh thanh toán hoặc xác nhận của ngân hàng lưu ký về việc chấp nhận yêu cầu thanh toán giao dịch của nhà đầu tư.</li>
  <li><strong>Lệnh bán (khoản 3):</strong> nhà đầu tư chỉ được đặt lệnh bán đối với chứng khoán được phép giao dịch đã có sẵn trên tài khoản lưu ký của nhà đầu tư tại ngày giao dịch, ngoại trừ: thành viên lập quỹ hoán đổi danh mục được bán chứng chỉ quỹ hoán đổi danh mục; bán chứng khoán cơ cấu khi bảo đảm có đủ chứng chỉ quỹ hoán đổi danh mục, chứng khoán cơ cấu để chuyển giao trước thời hạn thanh toán; giao dịch trong ngày theo Điều 10; bán chứng khoán chờ về (do Ủy ban Chứng khoán Nhà nước triển khai tùy tình hình thị trường).</li>
  <li><strong>Cấm lệnh cùng mua, cùng bán (khoản 4):</strong> nhà đầu tư không được đặt các lệnh giao dịch cùng mua, cùng bán đồng thời cùng một mã chứng khoán trong cùng một đợt khớp lệnh định kỳ, trừ các lệnh đã nhập vào hệ thống tại đợt giao dịch trước đó, chưa được khớp nhưng vẫn còn hiệu lực.</li>
  <li>Khoản 5: công ty chứng khoán có trách nhiệm kiểm soát việc đặt lệnh cùng mua, cùng bán trong cùng một đợt khớp lệnh định kỳ của nhà đầu tư.</li>
  <li>Công ty chứng khoán theo dõi số dư chứng khoán, số dư tiền, kiểm tra tính hợp lệ, hợp pháp các lệnh của nhà đầu tư (điểm b khoản 1).</li>
</ul>
<p class="src">Nguồn: slide 19 · Thông tư 120/2020/TT-BTC (khoản 1, 3, 4, 5 Điều 7)</p>`
  },
  {
    id: "cd6-s20-tt120-ban-khong-co-bao-dam",
    front: `<p class="q">Điều kiện thực hiện giao dịch bán khống có bảo đảm theo Điều 11 Thông tư 120/2020/TT-BTC?</p>
<p class="q">a) Nhà đầu tư mở tài khoản giao dịch bán khống có bảo đảm tại công ty chứng khoán được cung cấp dịch vụ cho vay chứng khoán; hợp đồng vay chứng khoán trên hệ thống vay và cho vay chứng khoán tại Tổng công ty lưu ký và bù trừ phải ghi tài sản bảo đảm, lãi suất vay, thời hạn vay, gia hạn vay, xử lý tài sản bảo đảm; chứng khoán được phép là cổ phiếu, chứng chỉ quỹ niêm yết, đăng ký giao dịch đáp ứng tiêu chí do Ủy ban Chứng khoán Nhà nước hướng dẫn; cấm bán khống trong 05 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông<br>b) Chỉ tổ chức được bán khống; không cần tài khoản riêng<br>c) Mọi chứng khoán trên sàn đều được bán khống, không cần hợp đồng vay<br>d) Bán khống tự do, chỉ cần ký hợp đồng với ngân hàng thương mại</p>`,
    back: `<p class="tag">Đáp án: a — Điều 11 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li>Khoản 1: hợp đồng giao dịch vay chứng khoán trên hệ thống vay và cho vay chứng khoán tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam để thực hiện bán khống có bảo đảm tối thiểu phải bao gồm nội dung về tài sản bảo đảm, lãi suất vay, thời hạn vay, gia hạn vay, xử lý tài sản bảo đảm khi nhà đầu tư không hoàn trả chứng khoán, phương thức giải quyết tranh chấp, nêu rõ rủi ro, thiệt hại và chi phí.</li>
  <li>Khoản 2: nhà đầu tư mở tài khoản giao dịch bán khống có bảo đảm tại công ty chứng khoán được cung cấp dịch vụ cho vay chứng khoán; tài khoản riêng biệt hoặc hạch toán tiểu khoản, tách biệt với tài khoản ký quỹ, tài khoản giao dịch trong ngày và tài khoản thông thường.</li>
  <li>Khoản 3: chứng khoán được phép là cổ phiếu, chứng chỉ quỹ niêm yết, đăng ký giao dịch đáp ứng tiêu chí về thời gian niêm yết, quy mô vốn, kết quả kinh doanh, tính thanh khoản, biến động giá, minh bạch thông tin theo hướng dẫn của Ủy ban Chứng khoán Nhà nước; Sở giao dịch chứng khoán công bố danh sách chứng khoán được hoặc không được bán khống có bảo đảm.</li>
  <li>Khoản 4: không được bán khống có bảo đảm trong khoảng thời gian 05 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông gắn với mã chứng khoán đó.</li>
  <li>Khoản 5, 6: Ủy ban Chứng khoán Nhà nước triển khai theo tình hình thị trường, ban hành quy chế hướng dẫn; khi cần bảo đảm an toàn thị trường có thể yêu cầu công ty chứng khoán tạm ngừng hoạt động bán khống có bảo đảm.</li>
</ul>
<p class="src">Nguồn: slide 20 · Thông tư 120/2020/TT-BTC (Điều 11)</p>`
  },
  {
    id: "cd6-s21-tt120-giao-dich-trong-ngay",
    front: `<p class="q">Điều kiện thực hiện giao dịch trong ngày (T+0) theo Điều 10 Thông tư 120/2020/TT-BTC?</p>
<p class="q">a) Ký hợp đồng giao dịch trong ngày với công ty chứng khoán được cung cấp dịch vụ cho vay chứng khoán; chỉ mở 01 tài khoản giao dịch trong ngày tại mỗi công ty chứng khoán; tổng số chứng khoán bán bằng tổng số chứng khoán mua cùng mã trong cùng ngày; không áp dụng cho lô lẻ và giao dịch thỏa thuận; cấm trong 05 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông<br>b) Không cần hợp đồng, chỉ cần có đủ tiền trong tài khoản<br>c) Chỉ áp dụng cho cổ phiếu niêm yết trên HOSE, mọi mã đều được<br>d) Không giới hạn số tiền giao dịch trong ngày so với vốn chủ sở hữu công ty chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a — Điều 10 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li>Khoản 1: nhà đầu tư được thực hiện giao dịch trong ngày sau khi đã ký hợp đồng giao dịch trong ngày với công ty chứng khoán được cung cấp dịch vụ cho vay chứng khoán; hợp đồng phải có điều khoản cho phép công ty chứng khoán thực hiện giao dịch vay, giao dịch mua bắt buộc để hỗ trợ thanh toán khi thiếu hụt chứng khoán chuyển giao và nêu rõ rủi ro, thiệt hại, chi phí nhà đầu tư phải thanh toán.</li>
  <li>Điểm a, b khoản 2: tại mỗi công ty chứng khoán chỉ được mở 01 tài khoản giao dịch trong ngày (riêng biệt hoặc tiểu khoản, hạch toán tách biệt); phải tuân thủ khoản 4 Điều 7 (cấm lệnh cùng mua, cùng bán trong cùng một đợt khớp lệnh định kỳ), không giao dịch trong ngày với lô lẻ và giao dịch thỏa thuận.</li>
  <li>Điểm đ khoản 2: tổng số chứng khoán trên các lệnh bán phải bằng tổng số chứng khoán cùng mã trên các lệnh mua trong cùng ngày giao dịch và ngược lại; thiếu hụt thì công ty chứng khoán thanh toán thay và đòi nhà đầu tư bồi thường, chi phí mua bắt buộc, vay chứng khoán, vay tiền.</li>
  <li>Khoản 3: không thực hiện giao dịch trong ngày trong khoảng 05 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông gắn với mã chứng khoán đó.</li>
  <li>Điểm h khoản 2: tổng giá trị giao dịch trong ngày tại mỗi công ty chứng khoán không vượt quá tỷ lệ theo quy định so với vốn chủ sở hữu của công ty; khối lượng không vượt quá tỷ lệ so với khối lượng chứng khoán đang lưu hành.</li>
</ul>
<p class="src">Nguồn: slide 21 · Thông tư 120/2020/TT-BTC (Điều 10)</p>`
  },
  {
    id: "cd6-s22-tt120-giao-dich-ky-quy",
    front: `<p class="q">Điều kiện thực hiện giao dịch ký quỹ theo Điều 9 Thông tư 120/2020/TT-BTC và trường hợp gọi ký quỹ bổ sung?</p>`,
    back: `<p class="tag">Giao dịch ký quỹ — Điều 9 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li><strong>Khoản 1:</strong> nhà đầu tư trước khi thực hiện giao dịch ký quỹ phải ký hợp đồng giao dịch ký quỹ với công ty chứng khoán được phép cung cấp dịch vụ cho khách hàng vay tiền mua chứng khoán; hợp đồng giao dịch ký quỹ đồng thời là hợp đồng cho các khoản vay trên tài khoản giao dịch ký quỹ, tối thiểu gồm: tài sản bảo đảm cho giao dịch ký quỹ, thời hạn bổ sung ký quỹ, xử lý tài sản bảo đảm khi nhà đầu tư không bổ sung ký quỹ, phương thức giải quyết tranh chấp, rủi ro, thiệt hại và chi phí khách hàng phải thanh toán.</li>
  <li><strong>Khoản 2:</strong> nhà đầu tư nước ngoài không được thực hiện giao dịch ký quỹ.</li>
  <li><strong>Khoản 3:</strong> tại mỗi công ty chứng khoán, nhà đầu tư chỉ được mở 01 tài khoản giao dịch ký quỹ — tài khoản riêng biệt, được quản lý riêng biệt hoặc hạch toán dưới hình thức tiểu khoản; công ty chứng khoán phải hạch toán tách biệt với tài khoản giao dịch thông thường của từng nhà đầu tư và giữa các nhà đầu tư.</li>
  <li><strong>Khoản 4, 5:</strong> chứng khoán được giao dịch ký quỹ là cổ phiếu niêm yết, đăng ký giao dịch, chứng chỉ quỹ niêm yết đáp ứng tiêu chí (thời gian niêm yết, quy mô vốn, kết quả kinh doanh, thanh khoản, biến động giá, minh bạch thông tin); Sở giao dịch chứng khoán công bố danh sách, công ty chứng khoán lựa chọn danh sách áp dụng tại công ty và công bố.</li>
  <li><strong>Khoản 6 (gọi ký quỹ):</strong> nhà đầu tư có nghĩa vụ bảo đảm tỷ lệ ký quỹ ban đầu, tỷ lệ ký quỹ duy trì theo hợp đồng; khi tỷ lệ ký quỹ giảm xuống thấp hơn tỷ lệ ký quỹ duy trì, công ty chứng khoán phát hành <strong>lệnh gọi ký quỹ bổ sung</strong>; chứng khoán không được phép giao dịch ký quỹ không tính vào tài sản bảo đảm; nếu không bổ sung, công ty chứng khoán có quyền bán chứng khoán là tài sản bảo đảm theo điều khoản hợp đồng, sau khi công bố thông tin và thông báo kết quả cho nhà đầu tư.</li>
  <li><strong>Khoản 7, 9:</strong> công ty chứng khoán không còn đáp ứng điều kiện cung cấp dịch vụ phải ngừng ngay ký mới, gia hạn hợp đồng, ngừng cho vay và báo cáo Ủy ban Chứng khoán Nhà nước trong 48 giờ; khi cần ổn định thị trường, Ủy ban có quyền yêu cầu tạm ngừng giao dịch ký quỹ.</li>
</ul>
<p class="src">Nguồn: slide 22 · Thông tư 120/2020/TT-BTC (Điều 9)</p>`
  },
  {
    id: "cd6-s23-tt120-tao-lap-thi-truong",
    front: `<p class="q">Nguyên tắc giao dịch tạo lập thị trường của thành viên giao dịch theo Điều 12 Thông tư 120/2020/TT-BTC?</p>
<p class="q">a) Trung thực, thiện chí; được yết giá hai chiều hoặc một chiều theo quy chế Sở giao dịch chứng khoán Việt Nam và hợp đồng tạo lập thị trường; chỉ được đặt lệnh giới hạn cho giao dịch tạo lập thị trường; giao dịch trên tài khoản tạo lập thị trường; được đồng thời tự doanh nhưng phải bảo đảm nguyên tắc về giá<br>b) Được đặt mọi loại lệnh, giao dịch trên tài khoản tự doanh thông thường<br>c) Không được đồng thời tự doanh<br>d) Chỉ yết giá hai chiều, mọi mã đều được tạo lập</p>`,
    back: `<p class="tag">Đáp án: a — Điều 12 Thông tư 120/2020/TT-BTC</p>
<ul>
  <li>Điểm a khoản 1: thành viên giao dịch tham gia tạo lập thị trường phải <strong>trung thực và thiện chí</strong> khi thực hiện chức năng tạo lập thị trường vì mục tiêu bảo đảm thị trường hoạt động hiệu quả, ổn định.</li>
  <li>Điểm b khoản 1: tùy điều kiện thị trường, được yết giá hai chiều hoặc yết giá một chiều đối với mã chứng khoán đã đăng ký tạo lập thị trường theo quy chế của Sở giao dịch chứng khoán Việt Nam và hợp đồng tạo lập thị trường; mã chứng khoán cần tạo thanh khoản, thời hạn, phương thức yết giá, giới hạn chênh lệch giá chào mua/chào bán, tỷ lệ báo giá, thời gian duy trì báo giá, trường hợp được tạm ngừng thực hiện theo quy chế và hợp đồng.</li>
  <li>Điểm c khoản 1: chỉ được đặt <strong>lệnh giới hạn</strong> cho các giao dịch tạo lập thị trường; được đồng thời thực hiện giao dịch tạo lập thị trường và tự doanh nhưng phải bảo đảm nguyên tắc về giá theo quy chế của Sở giao dịch chứng khoán Việt Nam.</li>
  <li>Khoản 2: được yết giá để đồng thời mua, bán mã chứng khoán mà thành viên đó được chỉ định là nhà tạo lập thị trường trong cùng đợt khớp lệnh; các giao dịch thực hiện trên <strong>tài khoản tạo lập thị trường</strong>.</li>
  <li>Khoản 3: Sở giao dịch chứng khoán Việt Nam xây dựng, ban hành quy chế hướng dẫn sau khi Ủy ban Chứng khoán Nhà nước chấp thuận.</li>
  <li>Khoản 4: Sở giao dịch chứng khoán Việt Nam có quyền chấm dứt hoặc đình chỉ hoạt động tạo lập thị trường của thành viên đối với một hoặc một số chứng khoán khi thành viên không thực hiện đầy đủ nghĩa vụ, quy chế và vi phạm điều khoản hợp đồng.</li>
</ul>
<p class="src">Nguồn: slide 23 · Thông tư 120/2020/TT-BTC (Điều 12)</p>`
  },
  {
    id: "cd6-d12-hanh-vi-bi-cam",
    front: `<p class="q">Điều 12 Luật Chứng khoán quy định những hành vi nào bị nghiêm cấm? Vì sao giao dịch khối lượng lớn hoặc đặt lệnh ảo không thể tự động kết luận là thao túng?</p>`,
    back: `<p class="tag">Nguyên tắc ôn tập</p>
<p>Thẻ CD1 đã liệt kê đầy đủ 07 nhóm hành vi bị nghiêm cấm theo Điều 12; thẻ này chỉ nhấn mạnh cách phân tích câu hỏi thao túng, tránh học lặp danh sách.</p>
<ul>
  <li>Giao dịch khối lượng lớn không tự thân là thao túng nếu là giao dịch thực sự; phải xem có hành vi và mục đích tạo cung, cầu hoặc giá giả tạo theo định nghĩa thao túng hiện hành tại khoản 49 Điều 4 Luật Chứng khoán hay không.</li>
  <li>Đặt lệnh mua, bán không dẫn đến chuyển nhượng thực sự quyền sở hữu, hoặc quyền sở hữu chỉ luân chuyển giữa các thành viên trong nhóm để tạo giá, cung cầu giả tạo, là một dấu hiệu thao túng cụ thể; không suy rộng rằng mọi lệnh bị hủy đều cấu thành vi phạm.</li>
  <li>Chậm công bố thông tin được xử lý theo nghĩa vụ và chế tài công bố thông tin; bản thân hành vi chậm công bố không đồng nhất với thao túng.</li>
</ul>
<p class="src">Nguồn: slide 29–31, 52 (slide 52 trùng slide 31) · Luật Chứng khoán 2019, đã sửa đổi bởi Luật 56/2024/QH15 (khoản 49 Điều 4; khoản 3 Điều 12)</p>`
  },
  {
    id: "cd7-01",
    front: `<p class="q">Hệ thống đăng ký chứng khoán, lưu ký chứng khoán, bù trừ và thanh toán giao dịch chứng khoán là gì? Vì sao không thể thiếu đối với thị trường chứng khoán? Nêu mục tiêu của từng khối nghiệp vụ.</p>`,
    back: `<p class="tag">Bản chất — hạ tầng trước và sau giao dịch</p>
<ul>
  <li>Hệ thống xử lý trước và sau giao dịch gồm đăng ký chứng khoán, lưu ký chứng khoán, bù trừ và thanh toán các giao dịch chứng khoán, bảo đảm giao dịch chứng khoán diễn ra suôn sẻ.</li>
  <li>Nếu không có hệ thống này, việc trao đổi chứng khoán chỉ còn trao đổi trực tiếp (song phương), tự phát; hệ thống giúp quản lý tập trung chứng khoán theo từng loại, từng nhà đầu tư, cập nhật thông tin người sở hữu và thực hiện các quyền phát sinh từ sở hữu chứng khoán.</li>
</ul>
<p class="tag">Mục tiêu từng khối</p>
<ul>
  <li><strong>Đăng ký:</strong> chính xác về số lượng chứng khoán và người sở hữu đối với từng mã chứng khoán; bảo vệ quyền lợi của nhà đầu tư.</li>
  <li><strong>Lưu ký:</strong> an toàn, rõ ràng, bảo mật và thuận tiện giao dịch chứng khoán cho nhà đầu tư.</li>
  <li><strong>Bù trừ, thanh toán:</strong> chính xác, nhanh và hướng tới mọi giao dịch đều được thanh toán đầy đủ, đúng hạn.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 1 và ghi chú slide 1 · bản Anh Dũng 09.2025 slide 6 · bản rà soát TT145 slide 6, 36-37 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP · Thông tư 119/2020/TT-BTC, 68/2024/TT-BTC, 18/2025/TT-BTC; Thông tư 145/2026/TT-BTC (hiệu lực 16/11/2026; thay thế TT119)</p>`
  },
  {
    id: "cd7-02",
    front: `<p class="q">Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC) do cơ quan nào quyết định thành lập, giải thể? Nhà nước nắm giữ bao nhiêu vốn? Điều lệ VSDC do ai phê chuẩn hoặc ban hành?</p>`,
    back: `<p class="tag">Thành lập và sở hữu</p>
<ul>
  <li>VSDC là doanh nghiệp thành lập và hoạt động theo Luật Chứng khoán và Luật Doanh nghiệp, do Nhà nước nắm giữ <strong>trên 50%</strong> vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết.</li>
  <li><strong>Thủ tướng Chính phủ</strong> quyết định thành lập, giải thể, mô hình hoạt động, hình thức sở hữu, chức năng, quyền và nghĩa vụ của VSDC theo đề nghị của Bộ trưởng Bộ Tài chính; Thủ tướng Chính phủ cũng quyết định cơ cấu tổ chức quản lý của VSDC.</li>
  <li>VSDC chịu sự quản lý và giám sát của Ủy ban Chứng khoán Nhà nước (UBCKNN).</li>
</ul>
<p class="tag">Điều lệ và nhân sự chủ chốt</p>
<ul>
  <li>Điều lệ do <strong>Bộ trưởng Bộ Tài chính</strong> phê chuẩn hoặc ban hành, sửa đổi, bổ sung theo đề nghị của Hội đồng thành viên hoặc Hội đồng quản trị VSDC và ý kiến của Chủ tịch UBCKNN.</li>
  <li>Chủ tịch Hội đồng thành viên hoặc Chủ tịch Hội đồng quản trị, Tổng giám đốc (Giám đốc) VSDC do Bộ trưởng Bộ Tài chính phê chuẩn hoặc bổ nhiệm, miễn nhiệm theo đề nghị của Hội đồng thành viên hoặc Hội đồng quản trị VSDC và ý kiến của Chủ tịch UBCKNN.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 4-6 · Luật Chứng khoán 2019 (quy định về VSDC)</p>`
  },
  {
    id: "cd7-03",
    front: `<p class="q">Quyền và nghĩa vụ cốt lõi nào thuộc về Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC)? Quy chế nghiệp vụ của VSDC có nhiệm vụ gì và phải qua thủ tục nào?</p>`,
    back: `<p class="tag">Quyền của VSDC</p>
<ul>
  <li>Ban hành quy chế về đăng ký, lưu ký, bù trừ và thanh toán chứng khoán và quy chế nghiệp vụ khác <strong>sau khi được UBCKNN chấp thuận</strong>; cung cấp dịch vụ đăng ký, lưu ký, bù trừ, thanh toán; đăng ký biện pháp bảo đảm đối với chứng khoán đã đăng ký tập trung tại VSDC theo yêu cầu.</li>
  <li>Cấp mã chứng khoán trong nước và mã định danh chứng khoán quốc tế (ISIN); chấp thuận, thay đổi, hủy bỏ đăng ký chứng khoán; chấp thuận, hủy bỏ tư cách thành viên; đình chỉ hoạt động lưu ký của thành viên lưu ký; sử dụng các nguồn hỗ trợ thanh toán khi thành viên tạm thời mất khả năng thanh toán.</li>
</ul>
<p class="tag">Nghĩa vụ của VSDC</p>
<ul>
  <li>Giám sát đăng ký, lưu ký, bù trừ, thanh toán; giám sát tỷ lệ sở hữu của nhà đầu tư nước ngoài và việc tuân thủ nghĩa vụ của thành viên (khoản 2 Điều 55 Luật Chứng khoán) — thành viên lưu ký phải tuân thủ các điểm b, d, đ, g, h, i, l, m khoản 2 Điều 55.</li>
  <li>Bảo mật thông tin sở hữu của khách hàng; từ chối phong tỏa, cầm giữ, trích chuyển, trích lục khi không có sự đồng ý của khách hàng, trừ trường hợp có yêu cầu của cơ quan có thẩm quyền hoặc yêu cầu cung cấp thông tin của kiểm toán viên kiểm toán báo cáo tài chính theo quy định.</li>
  <li>Quản lý tách biệt tài sản của khách hàng với tài sản của VSDC và tách biệt các quỹ hỗ trợ thanh toán, quỹ bù trừ, quỹ phòng ngừa rủi ro nghiệp vụ. Theo khoản 3 Điều 3 Thông tư 145/2026/TT-BTC, VSDC và Công ty Bù trừ chịu trách nhiệm về thiệt hại do lỗi của chính mình gây ra, trừ bất khả kháng; không chịu trách nhiệm cho thiệt hại do lỗi của tổ chức phát hành, công ty đại chúng, thành viên hoặc bên liên quan.</li>
</ul>
<p class="tag">Nhiệm vụ của quy chế</p>
<p>Cụ thể hóa quy trình, thủ tục thực hiện các hoạt động nghiệp vụ giữa VSDC với thành viên lưu ký và tổ chức phát hành trên cơ sở các quy định tại Thông tư hướng dẫn.</p>
<p class="src">Nguồn: bản 2024 slide 7-11 · bản Anh Dũng 09.2025 slide 9 · Luật Chứng khoán 2019 (Điều 55); Thông tư 145/2026/TT-BTC (khoản 3 Điều 3)</p>`
  },
  {
    id: "cd7-04",
    front: `<p class="q">Thành viên lưu ký (TVLK) là ai? Điều kiện đăng ký hoạt động lưu ký chứng khoán khác nhau thế nào giữa công ty chứng khoán và ngân hàng thương mại? Thời hạn cấp giấy chứng nhận và đình chỉ hoạt động lưu ký là bao lâu?</p>`,
    back: `<p class="tag">Khái niệm TVLK</p>
<ul>
  <li>TVLK là công ty chứng khoán, ngân hàng thương mại, chi nhánh ngân hàng nước ngoài được UBCKNN cấp Giấy chứng nhận đăng ký hoạt động lưu ký chứng khoán và được VSDC chấp thuận trở thành TVLK (khoản 1 Điều 56 Luật Chứng khoán).</li>
</ul>
<p class="tag">Điều kiện đăng ký hoạt động lưu ký</p>
<ul>
  <li><strong>Công ty chứng khoán:</strong> được đăng ký hoạt động lưu ký khi được cấp phép thực hiện nghiệp vụ môi giới chứng khoán.</li>
  <li><strong>Ngân hàng thương mại, chi nhánh ngân hàng nước ngoài:</strong> có giấy phép thành lập và hoạt động tại Việt Nam, trong đó có hoạt động lưu ký chứng khoán; đáp ứng tỷ lệ an toàn vốn tối thiểu theo pháp luật ngân hàng và hoạt động kinh doanh có lãi trong năm gần nhất; có địa điểm, trang bị, thiết bị phục vụ lưu ký, thanh toán.</li>
</ul>
<p class="tag">Thời hạn và xử lý</p>
<ul>
  <li>Trong <strong>15 ngày</strong> kể từ ngày nhận hồ sơ đầy đủ, hợp lệ, UBCKNN cấp Giấy chứng nhận đăng ký hoạt động lưu ký; từ chối phải trả lời bằng văn bản và nêu rõ lý do. Trong <strong>12 tháng</strong> từ ngày cấp giấy chứng nhận, tổ chức phải làm thủ tục đăng ký TVLK tại VSDC và tiến hành hoạt động lưu ký.</li>
  <li>VSDC đình chỉ hoạt động lưu ký của TVLK <strong>tối đa 90 ngày</strong> khi thường xuyên vi phạm nghĩa vụ thành viên hoặc để xảy ra thiếu sót gây thiệt hại nghiêm trọng cho khách hàng.</li>
  <li>UBCKNN thu hồi giấy chứng nhận khi hết thời hạn đình chỉ mà không khắc phục, không hoạt động lưu ký trong 12 tháng, bị thu hồi giấy phép thành lập và hoạt động, chấm dứt tồn tại hoặc chuyển đổi loại hình doanh nghiệp, tự nguyện chấm dứt được UBCKNN chấp thuận, hoặc không đáp ứng điều kiện tại Điều 57 Luật Chứng khoán.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 10-11, 14-18 · Luật Chứng khoán 2019 (khoản 1 Điều 56; Điều 57)</p>`
  },
  {
    id: "cd7-05",
    front: `<p class="q">Thành viên bù trừ (TVBT) trực tiếp và thành viên bù trừ chung khác nhau thế nào? Vốn điều lệ, vốn chủ sở hữu tối thiểu và tỷ lệ an toàn tài chính để cung cấp dịch vụ bù trừ, thanh toán là bao nhiêu? UBCKNN cấp giấy chứng nhận trong bao lâu, đình chỉ tối đa bao lâu?</p>`,
    back: `<p class="tag">Hai loại TVBT</p>
<ul>
  <li><strong>TVBT trực tiếp:</strong> bù trừ, thanh toán giao dịch chứng khoán của chính mình và khách hàng của mình.</li>
  <li><strong>TVBT chung:</strong> bù trừ, thanh toán cho chính mình, khách hàng của mình và cho thành viên giao dịch không bù trừ cùng khách hàng của thành viên đó. TVBT là công ty chứng khoán, ngân hàng thương mại, chi nhánh ngân hàng nước ngoài được UBCKNN cấp Giấy chứng nhận đủ điều kiện cung cấp dịch vụ bù trừ, thanh toán và được VSDC chấp thuận.</li>
</ul>
<p class="tag">Điều kiện vốn và an toàn tài chính</p>
<ul>
  <li>Vốn điều lệ, vốn chủ sở hữu tối thiểu: TVBT trực tiếp từ <strong>1.000 tỷ đồng</strong> (ngân hàng thương mại, chi nhánh ngân hàng nước ngoài) hoặc <strong>250 tỷ đồng</strong> (công ty chứng khoán); TVBT chung từ <strong>7.000 tỷ đồng</strong> (ngân hàng) hoặc <strong>900 tỷ đồng</strong> (công ty chứng khoán).</li>
  <li>Công ty chứng khoán: trích lập đầy đủ dự phòng, hệ số nợ trên vốn chủ sở hữu trên báo cáo tài chính năm gần nhất <strong>không quá 05 lần</strong>, tỷ lệ vốn khả dụng tối thiểu <strong>260%</strong> liên tục trong 12 tháng gần nhất trước tháng nộp hồ sơ. Ngân hàng thương mại, chi nhánh ngân hàng nước ngoài: đáp ứng tỷ lệ an toàn vốn tối thiểu theo pháp luật tổ chức tín dụng trong 12 tháng gần nhất.</li>
  <li>Hoạt động phải được Đại hội đồng cổ đông hoặc Hội đồng thành viên hoặc chủ sở hữu thông qua; tổ chức không đang trong tổ chức lại, giải thể, phá sản, kiểm soát, kiểm soát đặc biệt, đình chỉ hoặc tạm ngừng hoạt động.</li>
</ul>
<p class="tag">Hồ sơ, thời hạn, đình chỉ — chấm dứt</p>
<ul>
  <li>UBCKNN cấp giấy chứng nhận trong <strong>15 ngày</strong> kể từ hồ sơ đầy đủ, hợp lệ; từ chối phải bằng văn bản nêu rõ lý do. Tổ chức phải đăng ký TVBT trong <strong>12 tháng</strong> kể từ ngày cấp giấy chứng nhận, nếu không bị chấm dứt hoạt động.</li>
  <li>UBCKNN đình chỉ tối đa <strong>12 tháng</strong> khi hồ sơ có tài liệu giả mạo, thông tin sai sự thật; hoạt động sai mục đích; hoặc không đáp ứng điều kiện tại khoản 2, khoản 3 Điều 151 Nghị định 155/2020/NĐ-CP trong 06 tháng liên tiếp (khoản 5 Điều 151 về các trường hợp khác).</li>
  <li>Lưu ý: TVBT là ngân hàng thương mại, chi nhánh ngân hàng nước ngoài chỉ được bù trừ, thanh toán giao dịch chứng khoán phái sinh cho chính mình.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 10, 12, 19-24 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP (Điều 151)</p>`
  },
  {
    id: "cd7-06",
    front: `<p class="q">Đăng ký chứng khoán tại Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC) là gì? Chứng khoán nào phải đăng ký, ai thực hiện đăng ký và đăng ký những thông tin gì?</p>`,
    back: `<p class="tag">Bản chất đăng ký chứng khoán</p>
<ul>
  <li>Là việc ghi nhận thông tin về tổ chức phát hành, công ty đại chúng; thông tin về chứng khoán và người sở hữu chứng khoán trên hệ thống của VSDC. VSDC lập và quản lý tập trung Sổ đăng ký người sở hữu chứng khoán đối với chứng khoán đã đăng ký tập trung.</li>
  <li>Chứng khoán đăng ký tập trung tại VSDC dưới hình thức chứng khoán ghi sổ; VSDC cấp mã chứng khoán trong nước và mã ISIN theo Điều 5 Thông tư 145/2026/TT-BTC.</li>
</ul>
<p class="tag">Chứng khoán phải đăng ký và chủ thể thực hiện</p>
<ul>
  <li>Nhóm chứng khoán đăng ký tập trung thực hiện theo các khoản 1–3 Điều 149 Nghị định 155/2020/NĐ-CP. Với công cụ nợ của Chính phủ, trái phiếu được Chính phủ bảo lãnh, trái phiếu chính quyền địa phương và trái phiếu doanh nghiệp riêng lẻ, Thông tư 145 không điều chỉnh; phải áp dụng văn bản chuyên ngành tương ứng, không suy ra là mọi loại này đều đăng ký theo TT145.</li>
  <li>Tổ chức phát hành, công ty đại chúng đăng ký thông tin của mình, chứng khoán và người sở hữu theo Điều 4 Thông tư 145; trách nhiệm chính về tính chính xác, đầy đủ, kịp thời thuộc tổ chức đăng ký.</li>
</ul>
<p class="tag">Thông tin phải đăng ký</p>
<ul>
  <li>Thông tin về tổ chức phát hành, công ty đại chúng; thông tin về chứng khoán; thông tin người sở hữu theo Điều 4 Thông tư 145.</li>
  <li>Thông tư 145 có hiệu lực ngày 16/11/2026; quy định phạm vi tại Điều 1, không điều chỉnh bù trừ và thanh toán chứng khoán phái sinh, trái phiếu doanh nghiệp riêng lẻ, công cụ nợ của Chính phủ, trái phiếu được Chính phủ bảo lãnh, trái phiếu chính quyền địa phương.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 13-15, 49 · bản rà soát TT145 slide 10, 12-14 · bản 2024 slide 30-31 · Nghị định 155/2020/NĐ-CP (khoản 1–3 Điều 149) · Thông tư 145/2026/TT-BTC (Điều 1, Điều 4, Điều 5; hiệu lực 16/11/2026)</p>`
  },
  {
    id: "cd7-07",
    front: `<p class="q">Thời gian xử lý hồ sơ đăng ký chứng khoán lần đầu tại VSDC là bao lâu? VSDC cấp mã và giấy chứng nhận đăng ký gồm những gì? Khi nào phải điều chỉnh thông tin đã đăng ký?</p>`,
    back: `<p class="tag">Thời gian xử lý</p>
<ul>
  <li>Quy chế của VSDC: cổ phiếu, chứng chỉ quỹ đóng, trái phiếu doanh nghiệp phát hành ra công chúng xử lý trong <strong>05 ngày làm việc</strong>; công cụ nợ của Chính phủ trong <strong>01 ngày làm việc</strong>.</li>
  <li>Theo Thông tư 145/2026/TT-BTC, thời gian thực hiện trong thời hạn quy định tại quy chế nghiệp vụ của VSDC kể từ ngày nhận hồ sơ hợp lệ từ tổ chức phát hành, công ty đại chúng (theo quy chế: 05 ngày làm việc).</li>
</ul>
<p class="tag">Mã chứng khoán và giấy chứng nhận đăng ký</p>
<ul>
  <li>VSDC cấp mã chứng khoán trong nước và mã định danh chứng khoán quốc tế (ISIN) cho chứng khoán đăng ký tập trung.</li>
  <li>Giấy chứng nhận đăng ký chứng khoán gồm các thông tin cơ yếu: tên chứng khoán, mã chứng khoán, số lượng chứng khoán đăng ký, thời gian bắt đầu nhận lưu ký.</li>
</ul>
<p class="tag">Điều chỉnh thông tin đã đăng ký</p>
<ul>
  <li>Khi thay đổi số lượng chứng khoán đăng ký (phát hành bổ sung, hủy một phần hoặc toàn bộ, trả cổ tức bằng cổ phiếu, chia tách, hoán đổi), đổi tên, địa chỉ, trụ sở, mã số thuế, người đại diện theo pháp luật, hoặc thay đổi thông tin nhà đầu tư về tên, số định danh, địa chỉ.</li>
  <li>Tổ chức đăng ký chứng khoán chịu trách nhiệm về tính chính xác, đầy đủ, hợp lệ của thông tin đăng ký; công ty chứng khoán tư vấn chịu trách nhiệm trong phạm vi liên quan.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 16, 54-57 · bản rà soát TT145 slide 15 · bản 2024 slide 7 · Thông tư 145/2026/TT-BTC (quy chế nghiệp vụ của VSDC)</p>`
  },
  {
    id: "cd7-08",
    front: `<p class="q">Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC) thực hiện quyền của người sở hữu chứng khoán như thế nào? Ai mới được nhận các quyền phát sinh liên quan đến chứng khoán?</p>`,
    back: `<p class="tag">Quy trình thực hiện quyền</p>
<ul>
  <li>VSDC lập danh sách người sở hữu chứng khoán, tính toán và phân bổ quyền theo tỷ lệ do công ty đại chúng, tổ chức phát hành thông báo; thay mặt tổ chức phát hành chi trả cổ tức, trái tức.</li>
  <li>Quyền được phân bổ gồm cổ tức tiền, trái tức, quyền họp và biểu quyết tại Đại hội đồng cổ đông, quyền mua thêm cổ phiếu phát hành thêm và các quyền khác theo thông báo.</li>
  <li><strong>Chỉ người có tên trên Sổ đăng ký người sở hữu chứng khoán lập tại ngày đăng ký cuối cùng</strong> theo thông báo của công ty đại chúng, tổ chức phát hành mới được nhận các quyền phát sinh liên quan đến chứng khoán mình sở hữu.</li>
</ul>
<p class="tag">Các quyền tổ chức phát hành ủy quyền cho VSDC thực hiện</p>
<ul>
  <li>Quyền bỏ phiếu; quyền nhận lãi, vốn gốc trái phiếu và cổ tức cổ phiếu bằng tiền; quyền nhận cổ tức bằng cổ phiếu, cổ phiếu thưởng; quyền mua cổ phiếu phát hành thêm.</li>
  <li>Quyền chuyển đổi trái phiếu chuyển đổi; quyền thay đổi tên, tách, gộp cổ phiếu; các quyền khác theo quy định pháp luật.</li>
</ul>
<p class="tag">Ý nghĩa</p>
<p>Đăng ký tập trung bảo vệ quyền và lợi ích hợp pháp của người sở hữu (thực hiện quyền cổ đông, nhận cổ tức, họp và biểu quyết) và tạo tiền đề bắt buộc để chứng khoán có thể lưu ký tại VSDC.</p>
<p class="src">Nguồn: bản 2024 slide 30, 32 · bản Anh Dũng 09.2025 slide 17 · bản rà soát TT145 slide 16 · Luật Chứng khoán 2019</p>`
  },
  {
    id: "cd7-09",
    front: `<p class="q">Chuyển quyền sở hữu chứng khoán đã đăng ký tập trung tại VSDC có hiệu lực khi nào? Phân biệt chuyển quyền qua Sở giao dịch chứng khoán và ngoài hệ thống giao dịch chứng khoán, cho ví dụ.</p>`,
    back: `<p class="tag">Thời điểm có hiệu lực</p>
<ul>
  <li>Chứng khoán <strong>đã lưu ký</strong> tại VSDC: chuyển quyền sở hữu có hiệu lực vào ngày thực hiện bút toán ghi sổ trên tài khoản lưu ký chứng khoán tại VSDC.</li>
  <li>Chứng khoán thuộc khoản 1 Điều 61 Luật Chứng khoán nhưng <strong>chưa lưu ký</strong> tại VSDC: có hiệu lực vào ngày ghi Sổ đăng ký người sở hữu chứng khoán do VSDC quản lý.</li>
</ul>
<p class="tag">Hai nguyên tắc chuyển quyền</p>
<ul>
  <li><strong>Qua hệ thống:</strong> mua bán qua Sở giao dịch chứng khoán; căn cứ kết quả giao dịch do Sở giao dịch chứng khoán cung cấp, hệ thống của VSDC tự động ghi giảm số lượng của người bán và ghi tăng cho người mua.</li>
  <li><strong>Ngoài hệ thống:</strong> giao dịch không mang tính chất mua bán hoặc không thể thực hiện được qua Sở giao dịch chứng khoán, như cho tặng, thừa kế; vay và cho vay chứng khoán; xử lý tài sản thế chấp; mua bán vượt biên độ giá; chuyển nhượng vượt tỷ lệ sở hữu cho nhà đầu tư nước ngoài.</li>
</ul>
<p class="tag">Ví dụ ngoài hệ thống</p>
<ul>
  <li>Cho tặng, thừa kế theo Bộ luật Dân sự; giao dịch lô lẻ; chuyển quyền theo bản án, quyết định của tòa án, trọng tài hoặc quyết định thi hành án; chia, tách, hợp nhất, sáp nhập doanh nghiệp, góp vốn bằng cổ phần.</li>
  <li>Chuyển quyền để hoán đổi chứng chỉ quỹ hoán đổi danh mục (ETF), phát hành hoặc hủy chứng chỉ lưu ký ở nước ngoài; chào mua công khai; chuyển quyền xử lý tài sản bảo đảm.</li>
  <li>Trường hợp khác phải sau khi có ý kiến chấp thuận của Ủy ban Chứng khoán Nhà nước; chuyển quyền liên quan nhà đầu tư nước ngoài dẫn đến thay đổi tỷ lệ sở hữu tại tổ chức chỉ thực hiện sau khi có ý kiến chấp thuận của Ủy ban Chứng khoán Nhà nước.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 33-39 · bản Anh Dũng 09.2025 slide 18-19, 58-59 · Luật Chứng khoán 2019 (khoản 1 Điều 61)</p>`
  },
  {
    id: "cd7-10",
    front: `<p class="q">Mô hình lưu ký chứng khoán 2 cấp hoạt động thế nào? Tài khoản lưu ký chứng khoán khác tài khoản giao dịch chứng khoán ở đâu? Việc lưu ký chứng khoán tại VSDC có hiệu lực khi nào?</p>`,
    back: `<p class="tag">Mô hình 2 cấp</p>
<ul>
  <li><strong>Cấp 1 — khách hàng với thành viên lưu ký:</strong> nhà đầu tư, người sở hữu chứng khoán mở tài khoản và ký gửi chứng khoán tại thành viên lưu ký (công ty chứng khoán hoặc ngân hàng lưu ký); để lưu ký, khách hàng phải ký hợp đồng mở tài khoản lưu ký chứng khoán với thành viên lưu ký.</li>
  <li><strong>Cấp 2 — thành viên lưu ký với VSDC:</strong> thành viên lưu ký tái mở tài khoản và tái lưu ký chứng khoán của khách hàng tại VSDC; thành viên lưu ký nhận lưu ký với tư cách người được khách hàng ủy quyền thực hiện các nghiệp vụ lưu ký.</li>
  <li>Nhà đầu tư không mở tài khoản trực tiếp với VSDC, trừ một số trường hợp đặc biệt như Tổng công ty Đầu tư và Kinh doanh vốn Nhà nước, ngân hàng thương mại và công ty bảo hiểm khi đầu tư trái phiếu, trung tâm lưu ký nước ngoài.</li>
</ul>
<p class="tag">Lưu ký gồm những việc gì</p>
<p>Mở và quản lý tài khoản lưu ký, ký gửi, rút, chuyển khoản chứng khoán, phong tỏa và giải tỏa, cầm cố và giải tỏa cầm cố, vay và cho vay chứng khoán. Chứng khoán của công ty đại chúng và chứng khoán niêm yết, đăng ký giao dịch phải được lưu ký tập trung tại VSDC trước khi thực hiện giao dịch, trừ trường hợp khác theo quy định của Bộ trưởng Bộ Tài chính.</p>
<p class="tag">Hiệu lực lưu ký</p>
<ul>
  <li>Lưu ký chứng khoán tại VSDC có hiệu lực kể từ thời điểm VSDC thực hiện hạch toán trên tài khoản lưu ký chứng khoán của thành viên lưu ký, tổ chức mở tài khoản trực tiếp mở tại VSDC.</li>
  <li>Hạch toán, chuyển khoản bằng bút toán ghi sổ có hiệu lực pháp lý như đối với chuyển giao chứng khoán chứng chỉ và được pháp luật thừa nhận. Tài khoản lưu ký chứng khoán khác tài khoản giao dịch chứng khoán.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 40-41, 47 · bản Anh Dũng 09.2025 slide 4, 24, 62-64 · bản rà soát TT145 slide 19-21 · Thông tư 119/2020/TT-BTC</p>`
  },
  {
    id: "cd7-11",
    front: `<p class="q">Tại mỗi thành viên lưu ký, nhà đầu tư được mở bao nhiêu tài khoản lưu ký chứng khoán? Nêu các ngoại lệ đối với thành viên lưu ký, công ty quản lý quỹ, quỹ đầu tư nước ngoài, doanh nghiệp bảo hiểm.</p>`,
    back: `<p class="tag">Nguyên tắc chung</p>
<ul>
  <li>Mỗi nhà đầu tư (trong nước, nước ngoài) chỉ được mở <strong>01 tài khoản lưu ký</strong> tại mỗi thành viên lưu ký; nhà đầu tư nước ngoài mở tài khoản sau khi được cấp mã số giao dịch chứng khoán.</li>
  <li>Phân loại tài khoản của thành viên lưu ký tại VSDC: tài khoản của chính thành viên lưu ký (tự doanh), tài khoản cho khách hàng trong nước, tài khoản cho khách hàng nước ngoài.</li>
</ul>
<p class="tag">Thành viên lưu ký</p>
<ul>
  <li>Mỗi thành viên lưu ký chỉ mở <strong>01 tài khoản lưu ký tại VSDC</strong> và không được mở tài khoản lưu ký tại thành viên lưu ký khác, trừ: mở tại thành viên lập quỹ để thực hiện giao dịch quỹ hoán đổi danh mục; công ty chứng khoán là thành viên lưu ký đã chấm dứt tư cách thành viên giao dịch Sở giao dịch chứng khoán mở để xử lý chứng khoán tự doanh còn lại; thành viên lưu ký không phải thành viên bù trừ mở tại thành viên bù trừ để quản lý ký quỹ bù trừ và thanh toán; công ty chứng khoán phát hành chứng quyền có bảo đảm mở thêm 01 tài khoản phòng ngừa rủi ro; nhà tạo lập thị trường mở thêm 01 tài khoản tạo lập thị trường.</li>
</ul>
<p class="tag">Các chủ thể mở nhiều tài khoản</p>
<ul>
  <li><strong>Công ty quản lý quỹ:</strong> tách biệt tài khoản cho công ty và từng quỹ đầu tư do công ty quản lý (quỹ mở tại ngân hàng lưu ký); quản lý danh mục ủy thác tại mỗi ngân hàng lưu ký được mở 02 tài khoản đứng tên công ty quản lý quỹ thay mặt nhà đầu tư ủy thác (01 trong nước, 01 nước ngoài). Chi nhánh công ty quản lý quỹ nước ngoài tại Việt Nam mở 02 tài khoản (cho chính mình và cho danh mục nhà đầu tư nước ngoài).</li>
  <li><strong>Quỹ đầu tư chứng khoán, công ty đầu tư chứng khoán:</strong> chỉ mở 01 tài khoản tại 01 ngân hàng lưu ký, ngân hàng giám sát duy nhất. Quỹ đầu tư nước ngoài, tổ chức đầu tư nước ngoài được quản lý bởi nhiều công ty quản lý quỹ: cứ mỗi mã số giao dịch được cấp mở 01 tài khoản tại ngân hàng lưu ký.</li>
  <li><strong>Công ty chứng khoán nước ngoài:</strong> 02 tài khoản tách biệt (cho chính mình, cho khách hàng). <strong>Doanh nghiệp bảo hiểm:</strong> 02 tài khoản (vốn chủ sở hữu, phí bảo hiểm); nếu nhà đầu tư nước ngoài nắm giữ trên 50% vốn điều lệ, chứng khoán từ nguồn vốn chủ sở hữu chịu quy định về sở hữu nước ngoài.</li>
  <li>Ngân hàng lưu ký nơi nhà đầu tư mở tài khoản không phải là thành viên bù trừ: nhà đầu tư phải mở tài khoản lưu ký tại thành viên bù trừ để quản lý tài sản ký quỹ bù trừ và thực hiện thanh toán.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 27-30, 65-68 · bản 2024 slide 42-46 · Thông tư 119/2020/TT-BTC (Điều 14) · bản rà soát TT145 slide 22</p>`
  },
  {
    id: "cd7-12",
    front: `<p class="q">Ký gửi, rút, chuyển khoản chứng khoán không qua giao dịch và phong tỏa, giải tỏa chứng khoán thực hiện trong bao lâu? Người sở hữu chỉ được rút chứng khoán trong phạm vi nào?</p>`,
    back: `<p class="tag">Ký gửi chứng khoán</p>
<ul>
  <li>Chỉ chứng khoán đã đăng ký tại VSDC mới được ký gửi, gồm chứng khoán tự do chuyển nhượng và hạn chế chuyển nhượng. Khách hàng ký gửi thông qua thành viên lưu ký nơi mở tài khoản.</li>
  <li>Thành viên lưu ký tái ký gửi vào VSDC trong <strong>01 ngày làm việc</strong> kể từ nhận hồ sơ hợp lệ của khách hàng; VSDC xử lý sau khi nhận hồ sơ hợp lệ của thành viên lưu ký (theo quy chế: 01 ngày làm việc).</li>
</ul>
<p class="tag">Rút chứng khoán</p>
<ul>
  <li>Người sở hữu chỉ được yêu cầu rút trong phạm vi số lượng trên các tài khoản lưu ký, <strong>trừ chứng khoán đang bị tạm giữ, phong tỏa</strong>.</li>
  <li>Nhà đầu tư thông qua thành viên lưu ký gửi đề nghị lên VSDC; VSDC xác nhận rút trên tài khoản của thành viên lưu ký, ghi tên chủ sở hữu sang danh sách sở hữu chưa lưu ký; thành viên lưu ký hỗ trợ nhận lại giấy chứng nhận sở hữu do tổ chức phát hành cấp.</li>
</ul>
<p class="tag">Chuyển khoản không qua giao dịch và phong tỏa</p>
<ul>
  <li>Chuyển khoản gắn với chuyển quyền sở hữu (giao dịch lô lẻ, hoán đổi quỹ chứng chỉ quỹ hoán đổi danh mục) và chuyển khoản không gắn chuyển quyền sở hữu (chuyển giữa các tài khoản của cùng nhà đầu tư): thời gian xử lý tại VSDC <strong>01 ngày làm việc</strong>.</li>
  <li>Phong tỏa, giải tỏa theo yêu cầu của cơ quan nhà nước có thẩm quyền, phong tỏa chứng khoán cơ cấu để góp vốn lập quỹ hoán đổi danh mục, theo yêu cầu nhà đầu tư, chuyển khoản xử lý chứng khoán làm tài sản bảo đảm: thời hạn xử lý <strong>01 ngày làm việc</strong>.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 73-77 · bản rà soát TT145 slide 20 · Thông tư 119/2020/TT-BTC; Thông tư 18/2025/TT-BTC (hồ sơ chứng từ điện tử tương đương hồ sơ giấy, thành viên lưu ký chịu trách nhiệm về tính chính xác, slide 32 bản Anh Dũng 09.2025)</p>`
  },
  {
    id: "cd7-13",
    front: `<p class="q">Bù trừ song phương và bù trừ đa phương khác nhau thế nào? Nguyên tắc bù trừ chứng khoán, bù trừ tiền và thanh toán chuyển giao chứng khoán đồng thời với thanh toán tiền (DVP) là gì?</p>`,
    back: `<p class="tag">Song phương — đa phương — nghĩa vụ ròng</p>
<ul>
  <li><strong>Bù trừ song phương:</strong> các giao dịch khớp trong cùng ngày theo từng cặp đối tác giao dịch và theo từng loại chứng khoán để xác định nghĩa vụ thanh toán ròng về tiền và chứng khoán của mỗi bên.</li>
  <li><strong>Bù trừ đa phương:</strong> các giao dịch khớp trong cùng ngày giữa tất cả bên tham gia theo từng loại chứng khoán để xác định nghĩa vụ thanh toán ròng; thanh toán đa phương không xác định đối tác cụ thể của bên mua, bên bán như thanh toán song phương.</li>
  <li>Nghĩa vụ thanh toán ròng là số tiền, chứng khoán mà bên tham gia giao dịch có nghĩa vụ phải thanh toán thực căn cứ vào kết quả bù trừ.</li>
</ul>
<p class="tag">Nguyên tắc bù trừ</p>
<ul>
  <li>Bù trừ chứng khoán thực hiện theo từng chứng khoán, tách biệt theo tài khoản môi giới khách hàng trong nước, tài khoản môi giới khách hàng nước ngoài và tài khoản tự doanh của thành viên.</li>
  <li>Bù trừ tiền thực hiện cho từng thành viên trên cơ sở bù trừ chung giữa số tiền được nhận và số tiền phải trả cho các giao dịch có cùng thời gian, phương thức thanh toán tại Sở giao dịch chứng khoán, tách biệt theo các loại tài khoản trên.</li>
  <li>Thanh toán giao dịch căn cứ kết quả giao dịch do Sở giao dịch chứng khoán cung cấp, thực hiện theo nguyên tắc <strong>chuyển giao chứng khoán đồng thời với thanh toán tiền (DVP)</strong>: chuyển giao chứng khoán tại VSDC đồng thời chuyển tiền tại ngân hàng thanh toán để hoàn tất nghĩa vụ.</li>
  <li>Thành viên bù trừ chịu trách nhiệm thực hiện đầy đủ nghĩa vụ của khách hàng đối với VSDC với tư cách đại diện theo ủy quyền, kể cả giao dịch của thành viên giao dịch không bù trừ và khách hàng của thành viên đó.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 48-51 và ghi chú slide 51 · bản Anh Dũng 09.2025 slide 35-37, 82 · bản rà soát TT145 slide 25-27</p>`
  },
  {
    id: "cd7-14",
    front: `<p class="q">Chu kỳ thanh toán giao dịch cổ phiếu, chứng chỉ quỹ so với trái phiếu doanh nghiệp niêm yết là T+2 hay T+1? Vào những giờ nào thành viên lưu ký phải xác nhận đủ tiền, đủ chứng khoán thanh toán?</p>`,
    back: `<p class="tag">Chu kỳ thanh toán</p>
<ul>
  <li>Cổ phiếu, chứng chỉ quỹ: ngày thanh toán là <strong>T+2</strong> (11h00-11h30 ngày T+2); chứng quyền có bảo đảm cũng theo T+2 theo quy chế — tiền và chứng khoán về tài khoản nhà đầu tư vào ngày T+2.</li>
  <li>Trái phiếu doanh nghiệp niêm yết: hiện hành <strong>T+1</strong> (14h00-14h30 ngày T+1); sau này chuyển sang thanh toán tức thời cho từng giao dịch khi hai bên đủ tiền và chứng khoán.</li>
  <li>Lưu ý tính ngày: giao dịch ngày T+0 có ngày thanh toán T+2; ngày đăng ký cuối cùng để hưởng quyền (ví dụ cổ tức) có thể rơi vào chính ngày thanh toán, ngày giao dịch không hưởng quyền tính từ trước ngày đăng ký cuối cùng theo quy chế giao dịch.</li>
</ul>
<p class="tag">Hai phương thức thanh toán</p>
<ul>
  <li><strong>Bù trừ đa phương (hiện hành VSDC; khi có CCP là VSC):</strong> tính nghĩa vụ ròng (netting), tiết kiệm thanh khoản tiền và chứng khoán, nhưng có rủi ro lan truyền nên cần quỹ hỗ trợ thanh toán trước CCP, quỹ bù trừ khi có CCP.</li>
  <li><strong>Thanh toán tức thời từng giao dịch:</strong> thanh toán từng giao dịch (gross DVP), đòi hỏi có sẵn đầy đủ tiền và chứng khoán ngay, rủi ro tách biệt theo từng giao dịch; áp dụng cho trái phiếu doanh nghiệp niêm yết sau này.</li>
</ul>
<p class="tag">Giờ xác nhận tiền, chứng khoán</p>
<ul>
  <li><strong>10h45 ngày thanh toán (T+2):</strong> thành viên lưu ký phải có đủ tiền; không đủ phải dùng biện pháp hỗ trợ (vay quỹ hỗ trợ thanh toán, vay ngân hàng thanh toán), nếu không vay được sẽ bị lùi thanh toán.</li>
  <li>Thiếu chứng khoán: thành viên lưu ký phải đi vay, chậm nhất <strong>14h45 ngày T+1</strong> phải vay xong; không vay được theo thời hạn sẽ bị lùi thanh toán.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 83-84 · bản rà soát TT145 slide 26-28 · bản 2024 slide 65</p>`
  },
  {
    id: "cd7-15",
    front: `<p class="q">Đối chiếu, xác nhận giao dịch sau khi khớp lệnh thực hiện khi nào? Sửa lỗi sau giao dịch xử lý thế nào khi thành viên lưu ký là công ty chứng khoán có tài khoản tự doanh và khi không có tài khoản tự doanh?</p>`,
    back: `<p class="tag">Đối chiếu và xác nhận giao dịch</p>
<ul>
  <li>Sau khi nhận kết quả giao dịch từ Sở giao dịch chứng khoán, VSDC thông báo cho thành viên lưu ký, tổ chức mở tài khoản trực tiếp vào <strong>cuối ngày T+0</strong> (thông báo tổng hợp kết quả giao dịch, cập nhật thông tin tài khoản nhà đầu tư, tài khoản bán chứng khoán nhưng không đủ số dư).</li>
  <li>Thành viên đối chiếu chi tiết giữa lệnh gốc lưu tại thành viên với thông báo của VSDC và xác nhận lại; có sai sót phải gửi xác nhận kèm hồ sơ đề nghị sửa lỗi, xử lý lỗi. Thời gian xác nhận: <strong>T+1 16h30</strong> đối với cổ phiếu, chứng chỉ quỹ; <strong>T+1 08h30</strong> đối với trái phiếu doanh nghiệp. Hồ sơ sửa lỗi: 14h30 ngày T+1 (cổ phiếu, chứng chỉ quỹ), 08h30 ngày T+1 (trái phiếu doanh nghiệp).</li>
</ul>
<p class="tag">Các trường hợp được sửa lỗi</p>
<ul>
  <li>Công ty chứng khoán là thành viên bù trừ đặt nhầm, sai lệnh khách hàng (sai tài khoản khách hàng, sai mã chứng khoán, sai mức giá, thừa lệnh, nhầm lệnh mua thành lệnh bán và ngược lại, sai số lượng); không kiểm soát số dư tiền, chứng khoán dẫn đến thiếu để thanh toán; lỗi xác nhận số dư giữa ngân hàng lưu ký và công ty chứng khoán.</li>
</ul>
<p class="tag">Nguyên tắc xử lý sửa lỗi</p>
<ul>
  <li>Thành viên sửa lỗi <strong>có tài khoản tự doanh:</strong> lệnh giao dịch của khách hàng được VSDC điều chỉnh thành lệnh giao dịch tự doanh của thành viên đó.</li>
  <li>Thành viên sửa lỗi <strong>không có tài khoản tự doanh:</strong> VSDC mở tài khoản chứng khoán sửa lỗi (tài khoản tự doanh) để hạch toán tạm thời số chứng khoán được nhận hoặc phải trả; khi được nhận chứng khoán từ sửa lỗi, thành viên có nghĩa vụ bán ngay vào phiên giao dịch gần nhất để đóng tài khoản.</li>
  <li>Lỗi do ngân hàng lưu ký: công ty chứng khoán đặt lệnh cho khách hàng của ngân hàng lưu ký khi chưa có xác nhận hoặc sai so với xác nhận của ngân hàng lưu ký, VSDC điều chỉnh về tài khoản tự doanh của công ty chứng khoán sau khi ngân hàng lưu ký từ chối xác nhận thanh toán; theo bản TT145, điều chỉnh sang tài khoản tự doanh của công ty chứng khoán có thỏa thuận với ngân hàng lưu ký.</li>
  <li>Sửa lỗi dẫn tới vượt tỷ lệ sở hữu nước ngoài tối đa: thành viên bù trừ phải bán một phần hoặc toàn bộ số chứng khoán nhận về vào phiên giao dịch gần nhất để giảm tỷ lệ xuống mức quy định. Lỗi ngoài các trường hợp đã liệt kê, VSDC xem xét, xử lý sau khi có ý kiến chấp thuận của Ủy ban Chứng khoán Nhà nước.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 38-39, 85-86 · bản 2024 slide 66-69 · bản rà soát TT145 slide 29</p>`
  },
  {
    id: "cd7-16",
    front: `<p class="q">Theo Thông tư 145/2026/TT-BTC hiện hành, thành viên lưu ký được hỗ trợ thế nào khi thiếu tiền hoặc chứng khoán? Khi nào giao dịch bị lùi hay loại bỏ thanh toán, và bồi thường được xác định ra sao?</p>`,
    back: `<p class="tag">Hỗ trợ khi thiếu tiền, thiếu chứng khoán — trước CCP</p>
<ul>
  <li><strong>Thiếu tiền:</strong> áp dụng quỹ hỗ trợ thanh toán theo Điều 54 và quy chế của Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam; khi thiếu tiền trong một số giao dịch, thành viên còn có thể cần vay ngân hàng thanh toán theo thỏa thuận và quy chế.</li>
  <li><strong>Thiếu chứng khoán:</strong> sử dụng hệ thống vay và cho vay chứng khoán theo quy chế; giao dịch chỉ được lùi khi đủ điều kiện theo Thông tư, các trường hợp bị loại bỏ thanh toán được quy định tại Điều 29.</li>
</ul>
<p class="tag">Lùi thời hạn thanh toán — Điều 28</p>
<ul>
  <li>Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam lùi thanh toán đối với số chứng khoán thiếu được xác định tại thời điểm thanh toán, trừ các ngoại lệ dẫn tới loại bỏ thanh toán theo Điều 29.</li>
  <li>Thời hạn lùi tối đa <strong>03 ngày giao dịch</strong> kể từ ngày thanh toán; giao dịch bị lùi được thanh toán theo bù trừ chung với giao dịch có ngày thanh toán kế tiếp.</li>
  <li>Thành viên lưu ký có giao dịch bị lùi bồi thường cho tổ chức, cá nhân đối ứng <strong>theo thỏa thuận giữa các bên</strong>. Mức 5% mỗi ngày trong slide/tài liệu cũ không phải quy tắc chung hiện hành của Thông tư 145.</li>
</ul>
<p class="tag">Loại bỏ thanh toán — Điều 29</p>
<ul>
  <li>Các trường hợp gồm giao dịch bán chứng khoán không có sẵn (trừ khi có hướng dẫn của Bộ Tài chính); giao dịch bán trước khi xác nhận hoàn tất thanh toán; giao dịch sau khi thành viên bị đình chỉ thanh toán; thông tin giao dịch không hợp lệ hoặc trùng; thiếu chứng khoán thuộc trường hợp không được vay, hoặc hết thời hạn lùi vẫn thiếu; không có xác nhận phong tỏa tiền theo quy định.</li>
  <li>Chỉ các nhóm trường hợp được liệt kê tại khoản 2 Điều 29 mới phát sinh nghĩa vụ bồi thường, và mức bồi thường theo thỏa thuận giữa các bên (có ngoại lệ cho một số giao dịch NPF). Mức 20% trong slide cũ không phải mức ấn định chung tại Thông tư 145.</li>
</ul>
<p class="tag">NPF và chuyển tiếp</p>
<p>Giao dịch mua cổ phiếu không yêu cầu có đủ tiền của nhà đầu tư nước ngoài là tổ chức được điều chỉnh riêng tại Điều 30; các thời hạn T+5, 5%/ngày hoặc 20% của tài liệu nghiệp vụ cũ không được nhập chung với quy tắc hiện hành nêu trên.</p>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 40-44, 88-89 · bản rà soát TT145 slide 31-32 · Thông tư 145/2026/TT-BTC (Điều 24, Điều 28–30)</p>`
  },
  {
    id: "cd7-17",
    front: `<p class="q">Quỹ hỗ trợ thanh toán (trước CCP) và Quỹ bù trừ (khi triển khai CCP) khác nhau thế nào về chủ thể đóng góp, mức đóng góp và mục đích? Khi thành viên bù trừ thiếu tiền theo cơ chế CCP, thứ tự sử dụng các nguồn bảo đảm thanh toán là gì?</p>`,
    back: `<p class="tag">Quỹ hỗ trợ thanh toán — giai đoạn trước CCP</p>
<ul>
  <li>Do <strong>thành viên lưu ký</strong> đóng góp bằng tiền: mức cố định ban đầu <strong>120 triệu đồng</strong>; hằng năm <strong>0,01% giá trị giao dịch thanh toán (tối đa 2,5 tỷ đồng/năm)</strong>; lũy kế tối đa 15-20 tỷ đồng. Mục đích: hỗ trợ thanh toán khi thành viên lưu ký tạm thời mất khả năng thanh toán tiền giao dịch.</li>
  <li>Tiền đóng góp thuộc sở hữu của thành viên lưu ký, VSDC quản lý tách biệt với tài sản của VSDC; thành viên lưu ký chỉ được hoàn trả khi bị thu hồi Giấy chứng nhận thành viên lưu ký (và, trong giai đoạn chuyển tiếp 12 tháng đầu triển khai CCP, khi không được cấp Giấy chứng nhận thành viên bù trừ sau 12 tháng); trong 12 tháng chuyển tiếp này VSDC được sử dụng quỹ hỗ trợ thanh toán như quỹ bù trừ.</li>
</ul>
<p class="tag">Quỹ bù trừ — khi triển khai CCP</p>
<ul>
  <li>Do <strong>thành viên bù trừ</strong> đóng góp bằng tiền; mức tối thiểu ban đầu <strong>20 tỷ đồng (thành viên bù trừ trực tiếp), 30 tỷ đồng (thành viên bù trừ chung)</strong>, đánh giá lại hằng tháng. Quỹ hình thành để bồi thường thiệt hại và hoàn tất giao dịch, nghĩa vụ thanh toán đứng tên thành viên bù trừ, nhà đầu tư mất khả năng thanh toán.</li>
</ul>
<p class="tag">Thứ tự sử dụng nguồn khi thiếu tiền theo CCP</p>
<ul>
  <li><strong>B1:</strong> tiền ký quỹ của chính thành viên bù trừ mất khả năng thanh toán → <strong>B2:</strong> khoản đóng góp quỹ bù trừ của chính thành viên đó → <strong>B3:</strong> khoản đóng góp quỹ bù trừ của các thành viên bù trừ khác → <strong>B4:</strong> nguồn vốn hợp pháp của tổ chức bù trừ trung tâm (quỹ phòng ngừa rủi ro nghiệp vụ, vốn vay). Phải dùng hết nguồn này mới dùng nguồn tiếp theo.</li>
  <li>Thành viên bù trừ mất khả năng thanh toán hoàn trả số tiền đã dùng (kèm lãi, chi phí) vào ngày làm việc liền sau; nếu trả một phần, phân bổ theo thứ tự nguồn của tổ chức bù trừ trung tâm, đóng góp của thành viên khác, đóng góp của chính mình. Quỹ bị dùng hết mà vẫn thiếu: các thành viên bù trừ đóng góp bổ sung bất thường.</li>
</ul>
<p class="src">Nguồn: bản rà soát TT145 slide 32-34 · bản 2024 slide 71, 74-76 · Thông tư 119/2020/TT-BTC (Điều 35 về cơ chế bảo đảm thanh toán)</p>`
  },
  {
    id: "cd7-18",
    front: `<p class="q">Cơ chế đối tác bù trừ trung tâm (CCP) là gì, áp dụng cho chứng khoán nào? Ký quỹ bù trừ của nhà đầu tư và của thành viên bù trừ khác nhau thế nào về tỷ lệ tiền, chứng khoán và tài sản đủ điều kiện làm ký quỹ?</p>`,
    back: `<p class="tag">Bản chất CCP và thế vị</p>
<ul>
  <li>CCP là cơ chế bù trừ, thanh toán do tổ chức bù trừ trung tâm thực hiện, trong đó tổ chức này thông qua hoạt động <strong>thế vị</strong> trở thành một đối tác của giao dịch chứng khoán, thành viên bù trừ là đối tác còn lại; bên thay thế kế thừa tất cả quyền lợi và nghĩa vụ liên quan đến giao dịch của bên bị thay thế.</li>
  <li>Khi triển khai CCP, tổ chức bù trừ trung tâm bù trừ đa phương cho <strong>cổ phiếu, chứng chỉ quỹ, chứng quyền có bảo đảm</strong>; trước CCP, VSDC bù trừ đa phương giữa các thành viên lưu ký theo từng mã chứng khoán, cùng ngày thanh toán.</li>
</ul>
<p class="tag">Ký quỹ của nhà đầu tư</p>
<ul>
  <li>Trước khi giao dịch, nhà đầu tư phải có đầy đủ tài sản ký quỹ bù trừ theo yêu cầu của thành viên bù trừ; khi triển khai CCP, nhà đầu tư ký quỹ ban đầu <strong>100% giá trị mua</strong> (một số tổ chức do thành viên bù trừ tự quyết định mức ký quỹ).</li>
  <li>Khi ký quỹ ban đầu hoặc bổ sung, thành viên bù trừ được yêu cầu nhà đầu tư ký toàn bộ bằng tiền hoặc cho phép một phần bằng chứng khoán được chấp nhận nhưng <strong>không vượt quá 40% giá trị tài sản ký quỹ bù trừ</strong>; nhà đầu tư phải bổ sung khi giá trị tài sản thấp hơn yêu cầu, có thể ngay trong phiên giao dịch.</li>
  <li>Ứng với mỗi tài khoản giao dịch, nhà đầu tư mở 01 tài khoản ký quỹ bù trừ; công ty chứng khoán không phải là thành viên bù trừ và khách hàng của mình phải mở tài khoản ký quỹ tại một thành viên bù trừ chung theo hợp đồng ủy thác bù trừ, thanh toán. Tiền, chứng khoán ký quỹ thuộc sở hữu của nhà đầu tư, không thuộc sở hữu của thành viên bù trừ.</li>
</ul>
<p class="tag">Ký quỹ của thành viên bù trừ và tài sản đủ điều kiện</p>
<ul>
  <li>Thành viên bù trừ phải nộp ký quỹ đầy đủ, kịp thời cho tổ chức bù trừ trung tâm đối với mọi giao dịch chưa hoàn tất thanh toán (của mình và khách hàng), bổ sung khi không đáp ứng yêu cầu; tỷ lệ ký quỹ bằng tiền của thành viên bù trừ <strong>không thấp hơn 90% giá trị tài sản ký quỹ bù trừ</strong> (theo quy chế). Việc không nộp bổ sung đầy đủ, kịp thời có thể dẫn tới bị yêu cầu Sở giao dịch chứng khoán đình chỉ giao dịch và bị từ chối thế vị đối với giao dịch thực hiện sau đó.</li>
  <li>Chứng khoán được chấp nhận làm tài sản ký quỹ phải: không bị cảnh báo, kiểm soát, tạm ngừng giao dịch, không thuộc tổ chức phát hành đang giải thể, phá sản, hợp nhất, sáp nhập; không phải tài sản bảo đảm, đang bị phong tỏa hoặc tạm giữ; thuộc loại tự do chuyển nhượng, đã lưu ký trên tài khoản chứng khoán giao dịch và thuộc quyền sở hữu của bên ký quỹ. Trong thời gian ký quỹ, nhà đầu tư, thành viên bù trừ vẫn được nhận quyền, lợi ích phát sinh từ chứng khoán ký quỹ nhưng không được chuyển nhượng, tặng cho, thế chấp, ký quỹ hoặc dùng vào mục đích khác.</li>
</ul>
<p class="src">Nguồn: bản 2024 slide 49-50, 53-64 · bản rà soát TT145 slide 26, 33 · Thông tư 119/2020/TT-BTC (Điều 29, Điều 30)</p>`
  },
  {
    id: "cd7-19",
    front: `<p class="q">Mua cổ phiếu không yêu cầu đủ tiền (NPF) áp dụng cho đối tượng nào và cơ chế trách nhiệm của công ty chứng khoán, nhà đầu tư tổ chức nước ngoài khi thiếu tiền thanh toán là gì? Thông tư 18/2025/TT-BTC và Thông tư 145/2026/TT-BTC có điểm mới nào trong lĩnh vực đăng ký, lưu ký, bù trừ, thanh toán?</p>`,
    back: `<p class="tag">Cơ chế NPF (mua không đủ tiền)</p>
<ul>
  <li>Đối tượng: <strong>nhà đầu tư tổ chức nước ngoài</strong> được đặt lệnh mua cổ phiếu mà không yêu cầu có đủ 100% tiền tại thời điểm đặt lệnh (non-prefunding theo Thông tư 68/2024/TT-BTC); công ty chứng khoán đánh giá rủi ro thanh toán của nhà đầu tư để xác định mức tiền phải có khi đặt lệnh (nếu có).</li>
  <li>Nếu nhà đầu tư tổ chức nước ngoài thiếu tiền thanh toán mua cổ phiếu, công ty chứng khoán nơi đặt lệnh phải thanh toán thay bằng tiền của mình (kể cả vay quỹ hỗ trợ thanh toán trong phạm vi đóng góp) và phong tỏa số cổ phiếu mua tương ứng.</li>
  <li>Nghĩa vụ của nhà đầu tư: xác nhận trước hết phiên chiều ngày công ty chứng khoán thanh toán thay và thanh toán đủ chậm nhất hết phiên chiều ngày liền kề; nếu không, cổ phiếu được chuyển về tài khoản tự doanh của công ty chứng khoán để xử lý. Về thủ tục: ngân hàng lưu ký gửi đề nghị từ chối thanh toán giao dịch thiếu tiền mua cổ phiếu chậm nhất <strong>9h30 ngày T+2</strong>; công ty chứng khoán đề nghị VSDC cho chuyển nghĩa vụ thanh toán từ nhà đầu tư tổ chức nước ngoài sang công ty chứng khoán.</li>
</ul>
<p class="tag">Điểm mới Thông tư 18/2025/TT-BTC</p>
<ul>
  <li>Hồ sơ, chứng từ điện tử tương đương hồ sơ giấy theo quy chế của VSDC; thành viên lưu ký chịu trách nhiệm về tính chính xác của thông tin nhà đầu tư và chứng từ điện tử gửi đến VSDC.</li>
  <li>Thông tư 18/2025/TT-BTC sửa đổi Thông tư 119/2020/TT-BTC, bao gồm quy định chuyển tiếp về lùi thanh toán và hỗ trợ thanh toán khi hệ thống mới vận hành; không gộp các mốc chuyển tiếp này với quy tắc thường xuyên của Thông tư 145.</li>
</ul>
<p class="tag">Điểm mới Thông tư 145/2026/TT-BTC — hiệu lực 16/11/2026</p>
<ul>
  <li>Thay thế Thông tư 119/2020/TT-BTC. Phạm vi không bao gồm bù trừ, thanh toán chứng khoán phái sinh, trái phiếu doanh nghiệp riêng lẻ, công cụ nợ của Chính phủ, trái phiếu được Chính phủ bảo lãnh và trái phiếu chính quyền địa phương.</li>
  <li>Với thiếu chứng khoán trước cơ chế CCP, thời hạn lùi thanh toán tối đa là <strong>03 ngày giao dịch</strong> kể từ ngày thanh toán; giao dịch bị lùi được thanh toán theo phương thức bù trừ chung với giao dịch có ngày thanh toán kế tiếp. Thành viên phải bồi thường cho bên đối ứng theo thỏa thuận giữa các bên.</li>
  <li>Quỹ hỗ trợ thanh toán trước CCP: mức đóng góp cố định ban đầu 120 triệu đồng; hằng năm 0,01% tổng giá trị giao dịch được thanh toán (không tính tự doanh), tối đa 2,5 tỷ đồng/năm; mức lũy kế tối đa 15 tỷ đồng với thành viên lưu ký là ngân hàng hoặc công ty chứng khoán chỉ có môi giới, 20 tỷ đồng với công ty chứng khoán có môi giới và tự doanh.</li>
  <li>Khi triển khai CCP, mức đóng góp tối thiểu ban đầu vào quỹ bù trừ là 20 tỷ đồng cho thành viên bù trừ trực tiếp và 30 tỷ đồng cho thành viên bù trừ chung. Phân biệt đây là giai đoạn CCP; không suy ra rằng mọi quy trình thanh toán hiện hành đã chuyển sang CCP.</li>
</ul>
<p class="src">Nguồn: bản Anh Dũng 09.2025 slide 32, 43-44, 87 · bản rà soát TT145 slide 10, 26, 28, 30, 32-33 · Thông tư 68/2024/TT-BTC; Thông tư 18/2025/TT-BTC; Thông tư 145/2026/TT-BTC (Điều 1, 28, 53–54 và quy định về CCP)</p>`
  },
  {
    id: "cd8-01",
    front: `<p class="q">Mục tiêu của công bố thông tin trên thị trường chứng khoán là gì? Bốn nguyên tắc công bố thông tin là gì?</p>`,
    back: `<p class="tag">Mục tiêu</p>
<ul>
  <li>Thúc đẩy giao dịch chứng khoán diễn ra trôi chảy, có trật tự; bảo đảm hình thành giá công bằng thông qua việc cung cấp thông tin quan trọng, tức thời trên hệ thống cung cấp thông tin hiện đại — giá cổ phiếu được xác định chính xác nhất nhờ thông tin công bố tức thời và chính xác.</li>
</ul>
<p class="tag">1 · Đầy đủ và chính xác</p>
<ul>
  <li><strong>Đầy đủ:</strong> cung cấp mọi thông tin có thể ảnh hưởng nhận định, đánh giá của nhà đầu tư về giá trị và triển vọng của chứng khoán.</li>
  <li><strong>Chính xác:</strong> trung thực, không xuyên tạc, bóp méo thông tin, không cố ý gây hiểu nhầm; một số thông tin quan trọng công bố định kỳ phải được kiểm toán.</li>
  <li>Thông tin phải công bố ngay cả khi bất lợi cho tổ chức công bố thông tin; nếu sai lệch, người liên quan chịu trách nhiệm về thiệt hại gây ra.</li>
</ul>
<p class="tag">2 · Kịp thời và liên tục</p>
<ul>
  <li>Công bố ngay khi có tài liệu, càng sớm càng tốt, đồng thời trên các phương tiện công bố thông tin — tránh hiểu lầm, tin đồn, sai lệch hình thành giá; giảm giao dịch của người nội bộ.</li>
  <li>Liên tục theo thời gian: bao gồm cả thông tin tức thời (bất thường) và thông tin định kỳ.</li>
</ul>
<p class="tag">3 · Bảo đảm công bằng đối với người nhận thông tin</p>
<ul>
  <li>Cổ đông và công chúng đầu tư tiếp cận công bằng, đồng thời; không công bố trước cho một vài cổ đông đặc biệt hoặc cá nhân có lợi ích liên quan.</li>
  <li>Ngoại lệ: cung cấp cho nhà tư vấn, tổ chức định mức tín nhiệm, đối tác dự định hợp tác trong hoạt động đầu tư — bên nhận phải bảo mật thông tin.</li>
  <li>Thường phải dùng nhiều phương tiện công bố để tiếp cận nhanh chóng, dễ dàng.</li>
</ul>
<p class="tag">4 · Quy trách nhiệm đối với bên công bố thông tin</p>
<ul>
  <li>Trách nhiệm thuộc tổ chức cung cấp thông tin: phải tôn trọng đầy đủ, chính xác, liên tục, kịp thời; giải thích được thông tin đã công bố; chịu trách nhiệm hoàn toàn về thông tin do mình công bố.</li>
</ul>
<p class="src">Nguồn: slide 2, 3, 4, 5, 6 · Thông tư số 96/2020/TT-BTC hướng dẫn công bố thông tin trên thị trường chứng khoán</p>`
  },
  {
    id: "cd8-02",
    front: `<p class="q">Những đối tượng nào là đối tượng công bố thông tin? Đối tượng công bố thông tin phải tuân thủ yêu cầu nào?</p>`,
    back: `<p class="tag">Đối tượng công bố thông tin</p>
<ul>
  <li>Công ty đại chúng; tổ chức phát hành trái phiếu doanh nghiệp ra công chúng; tổ chức niêm yết trái phiếu doanh nghiệp.</li>
  <li>Công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán, chi nhánh công ty chứng khoán và chi nhánh công ty quản lý quỹ nước ngoài tại Việt Nam.</li>
  <li>Sở Giao dịch Chứng khoán Việt Nam và công ty con; Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam.</li>
  <li>Cổ đông lớn, nhóm người có liên quan sở hữu từ 5% trở lên số cổ phiếu có quyền biểu quyết của công ty đại chúng; nhà đầu tư, nhóm người có liên quan sở hữu từ 5% trở lên chứng chỉ quỹ của quỹ đóng; nhóm nhà đầu tư nước ngoài có liên quan sở hữu từ 5% trở lên số cổ phiếu có quyền biểu quyết của một tổ chức phát hành hoặc từ 5% trở lên chứng chỉ quỹ của quỹ đóng.</li>
  <li>Cổ đông sáng lập trong thời gian bị hạn chế chuyển nhượng của công ty đại chúng, công ty đầu tư chứng khoán đại chúng.</li>
  <li>Người nội bộ của công ty đại chúng, người nội bộ của quỹ đại chúng, người nội bộ của công ty đầu tư chứng khoán đại chúng và người có liên quan của người nội bộ.</li>
</ul>
<p class="tag">Yêu cầu khi thực hiện công bố thông tin</p>
<ul>
  <li>Đầy đủ, chính xác, kịp thời; chịu trách nhiệm trước pháp luật về nội dung thông tin công bố.</li>
  <li>Có thay đổi nội dung đã công bố: công bố kịp thời, đầy đủ nội dung thay đổi và lý do thay đổi so với thông tin đã công bố trước đó.</li>
  <li>Đối tượng quy định tại Điều 118 Luật Chứng khoán 2019 khi công bố thông tin phải đồng thời báo cáo Ủy ban Chứng khoán Nhà nước và tổ chức nơi chứng khoán được niêm yết, đăng ký giao dịch về nội dung thông tin công bố.</li>
  <li>Có trách nhiệm bảo quản, lưu giữ thông tin đã công bố, báo cáo theo quy định của pháp luật.</li>
</ul>
<p class="src">Nguồn: slide 8, 9, 10 · Luật Chứng khoán 2019 (Điều 118) · Thông tư số 96/2020/TT-BTC</p>`
  },
  {
    id: "cd8-03",
    front: `<p class="q">Công bố thông tin thực hiện qua những phương tiện nào? Công ty đại chúng, tổ chức niêm yết phải công bố trên phương tiện nào? Nghĩa vụ phát sinh ngày nghỉ, ngày lễ xử lý thế nào?</p>`,
    back: `<p class="tag">Năm phương tiện công bố thông tin</p>
<ul>
  <li>(1) Trang thông tin điện tử của tổ chức là đối tượng công bố thông tin; (2) hệ thống công bố thông tin của Ủy ban Chứng khoán Nhà nước; (3) trang thông tin điện tử của Sở giao dịch chứng khoán và phương tiện khác theo Quy chế của Sở giao dịch chứng khoán; (4) trang thông tin điện tử của Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam; (5) phương tiện thông tin đại chúng khác theo pháp luật (báo in, báo điện tử…).</li>
  <li><strong>Bắt buộc (1) + (2):</strong> công ty đại chúng, tổ chức phát hành, tổ chức kinh doanh chứng khoán.</li>
  <li><strong>Bắt buộc (1) + (2) + (3):</strong> tổ chức niêm yết, đăng ký giao dịch; tổ chức kinh doanh chứng khoán; quỹ đại chúng niêm yết, công ty đầu tư chứng khoán đại chúng.</li>
</ul>
<p class="tag">Ngày nghỉ, ngày lễ; bản giấy</p>
<ul>
  <li>Nghĩa vụ phát sinh ngày nghỉ, ngày lễ: công ty đại chúng, tổ chức phát hành, tổ chức niêm yết/đăng ký giao dịch, tổ chức kinh doanh chứng khoán công bố trên trang thông tin điện tử của mình và thực hiện đầy đủ nghĩa vụ vào ngày làm việc liền sau; các đối tượng khác công bố vào ngày làm việc liền sau.</li>
  <li>Đã công bố trên tất cả phương tiện và bảo đảm quy định về văn bản điện tử: không phải gửi bản giấy để báo cáo Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán.</li>
</ul>
<p class="tag">Hình thức và trang thông tin điện tử</p>
<ul>
  <li>Tài liệu, báo cáo gửi Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán: văn bản và dữ liệu điện tử có sử dụng chữ ký số theo hướng dẫn của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán.</li>
  <li>Công ty đại chúng, tổ chức phát hành trái phiếu doanh nghiệp ra công chúng, tổ chức kinh doanh chứng khoán phải lập trang thông tin điện tử: có nội dung ngành nghề kinh doanh và nội dung phải công khai trên Cổng thông tin quốc gia về đăng ký doanh nghiệp; có chuyên mục riêng về quan hệ cổ đông (nhà đầu tư) gồm Điều lệ công ty, Quy chế quản trị nội bộ (nếu có), Bản cáo bạch (nếu có), các thông tin định kỳ, bất thường và theo yêu cầu.</li>
  <li>Thông báo với Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán và công khai địa chỉ trang thông tin điện tử, mọi thay đổi trong 03 ngày làm việc kể từ ngày hoàn tất việc lập, thay đổi trang thông tin điện tử.</li>
</ul>
<p class="src">Nguồn: slide 11, 12, 13 · Thông tư số 96/2020/TT-BTC</p>`
  },
  {
    id: "cd8-04",
    front: `<p class="q">Việc công bố thông tin của tổ chức, cá nhân do ai thực hiện? Cán bộ chuyên trách công bố thông tin phải đáp ứng tiêu chuẩn gì?</p>`,
    back: `<p class="tag">Người thực hiện công bố thông tin</p>
<ul>
  <li><strong>Tổ chức:</strong> người đại diện theo pháp luật hoặc người được ủy quyền công bố thông tin thực hiện.</li>
  <li><strong>Cá nhân:</strong> tự thực hiện hoặc ủy quyền cho tổ chức, cá nhân khác thực hiện.</li>
</ul>
<p class="tag">Bộ máy công bố thông tin và quy chế</p>
<ul>
  <li>Tổ chức công bố thông tin phải thiết lập bộ máy công bố thông tin, xây dựng và ban hành quy định về công bố thông tin, bổ nhiệm cán bộ được ủy quyền công bố thông tin.</li>
  <li>Công ty đại chúng phải có quy chế công bố thông tin.</li>
</ul>
<p class="tag">Tiêu chuẩn cán bộ chuyên trách về công bố thông tin</p>
<ul>
  <li>Có kiến thức kế toán, tài chính; có kỹ năng tin học.</li>
  <li>Có đủ thời gian thực hiện chức trách: liên hệ với cổ đông, ghi nhận ý kiến của cổ đông, định kỳ trả lời ý kiến của cổ đông và các vấn đề quản trị công ty theo quy định.</li>
  <li>Chịu trách nhiệm về công bố thông tin của công ty tới công chúng đầu tư theo quy định của pháp luật và Điều lệ công ty.</li>
  <li>Phải công khai tên, số điện thoại làm việc để cổ đông dễ dàng liên hệ.</li>
</ul>
<p class="src">Nguồn: slide 6, 10 · Phụ lục bổ sung slide 8 · Thông tư số 96/2020/TT-BTC (điểm c khoản 2 Điều 7 — quy chế công bố thông tin của công ty đại chúng)</p>`
  },
  {
    id: "cd8-05",
    front: `<p class="q">Khi nào đối tượng công bố thông tin được tạm hoãn công bố thông tin? Vi phạm quy định về công bố thông tin bị xử lý thế nào?</p>`,
    back: `<p class="tag">Tạm hoãn công bố thông tin</p>
<ul>
  <li>Được tạm hoãn trong trường hợp bất khả kháng (thiên tai, hỏa hoạn…).</li>
  <li>Phải báo cáo Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán ngay khi xảy ra sự kiện, nêu rõ lý do tạm hoãn; đồng thời công bố về việc tạm hoãn công bố thông tin.</li>
  <li>Ngay sau khi khắc phục được tình trạng bất khả kháng: công bố đầy đủ các thông tin trước đó chưa công bố theo quy định.</li>
</ul>
<p class="tag">Xử lý vi phạm</p>
<ul>
  <li>Tùy tính chất, mức độ vi phạm: xử lý kỷ luật, xử phạt hành chính hoặc truy cứu trách nhiệm hình sự.</li>
  <li>Gây thiệt hại thì phải bồi thường theo quy định của pháp luật.</li>
</ul>
<p class="src">Nguồn: slide 14, 15 · Thông tư số 96/2020/TT-BTC</p>`
  },
  {
    id: "cd8-06",
    front: `<p class="q">Công ty đại chúng phải công bố báo cáo tài chính năm đã kiểm toán trong thời hạn nào? Là công ty mẹ hoặc đơn vị kế toán cấp trên thì công bố mấy báo cáo?</p>`,
    back: `<p class="tag">Thời hạn</p>
<ul>
  <li>Chậm nhất 10 ngày kể từ ngày tổ chức kiểm toán được chấp thuận thực hiện kiểm toán cho đơn vị có lợi ích công chúng ký báo cáo kiểm toán.</li>
  <li>Không quá 90 ngày kể từ ngày kết thúc năm tài chính; quy định về gia hạn đã bị bỏ.</li>
</ul>
<p class="tag">Nội dung và số lượng báo cáo</p>
<ul>
  <li>Báo cáo tài chính năm gồm đầy đủ báo cáo, phụ lục, thuyết minh theo quy định pháp luật về kế toán doanh nghiệp.</li>
  <li>Đầy đủ nội dung thông tin về báo cáo tài chính năm đã kiểm toán (kể cả báo cáo kiểm toán) trên trang thông tin điện tử của công ty và phương tiện công bố thông tin của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (trường hợp là tổ chức niêm yết, đăng ký giao dịch).</li>
  <li><strong>Là công ty mẹ:</strong> 02 báo cáo — riêng của đơn vị mình và hợp nhất.</li>
  <li><strong>Là đơn vị kế toán cấp trên có đơn vị trực thuộc tổ chức bộ máy kế toán riêng:</strong> báo cáo tài chính năm tổng hợp.</li>
  <li><strong>Vừa là công ty mẹ, vừa là đơn vị cấp trên:</strong> 02 báo cáo — tổng hợp và hợp nhất.</li>
</ul>
<p class="src">Nguồn: slide 18 · Thông tư số 96/2020/TT-BTC (công bố thông tin định kỳ của công ty đại chúng)</p>`
  },
  {
    id: "cd8-07",
    front: `<p class="q">Thời hạn công bố báo cáo thường niên, tài liệu họp Đại hội đồng cổ đông thường niên và báo cáo tình hình quản trị công ty của công ty đại chúng?</p>`,
    back: `<p class="tag">Báo cáo thường niên</p>
<ul>
  <li>Chậm nhất 20 ngày sau ngày công bố báo cáo tài chính năm đã kiểm toán, nhưng không vượt quá 110 ngày kể từ ngày kết thúc năm tài chính (trước đây 120 ngày).</li>
  <li>Thông tin tài chính trong báo cáo thường niên phải phù hợp với báo cáo tài chính năm đã kiểm toán.</li>
</ul>
<p class="tag">Họp Đại hội đồng cổ đông thường niên</p>
<ul>
  <li>Công bố định kỳ về nghị quyết Đại hội đồng cổ đông thường niên.</li>
  <li>Tối thiểu 21 ngày trước ngày khai mạc (trước đây 10 ngày) nếu Điều lệ công ty không quy định thời hạn dài hơn: công bố trên trang thông tin điện tử của công ty và của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (trường hợp là tổ chức niêm yết, đăng ký giao dịch) về việc họp, nêu rõ đường dẫn đến toàn bộ tài liệu họp gồm thông báo mời họp, chương trình họp, phiếu biểu quyết, tài liệu sử dụng trong cuộc họp, dự thảo nghị quyết đối với từng vấn đề trong chương trình họp.</li>
  <li>Tài liệu họp phải được cập nhật các nội dung sửa đổi, bổ sung (nếu có).</li>
</ul>
<p class="tag">Báo cáo tình hình quản trị công ty</p>
<ul>
  <li>Theo mẫu tại Phụ lục Thông tư số 96/2020/TT-BTC, trong 30 ngày kể từ ngày kết thúc 06 tháng đầu năm và kết thúc năm đương lịch.</li>
</ul>
<p class="src">Nguồn: slide 19 · Thông tư số 96/2020/TT-BTC (công bố thông tin định kỳ của công ty đại chúng)</p>`
  },
  {
    id: "cd8-08",
    front: `<p class="q">Ngoài báo cáo tài chính và báo cáo thường niên, công ty đại chúng còn phải công bố định kỳ thông tin gì? Mua lại cổ phiếu của chính mình có nghĩa vụ thêm gì?</p>`,
    back: `<p class="tag">Trở thành công ty đại chúng</p>
<ul>
  <li>Trong 07 ngày kể từ ngày Ủy ban Chứng khoán Nhà nước xác nhận hoàn tất việc đăng ký công ty đại chúng: công bố về việc trở thành công ty đại chúng kèm bản công bố thông tin về công ty đại chúng trên trang thông tin điện tử của công ty và hệ thống công bố thông tin của Ủy ban Chứng khoán Nhà nước.</li>
</ul>
<p class="tag">Thông tin định kỳ khác</p>
<ul>
  <li>Chào bán chứng khoán (riêng lẻ, ra công chúng) và tiến độ sử dụng vốn thu được từ đợt chào bán: theo quy định về công bố thông tin trong chào bán chứng khoán.</li>
  <li>Tỷ lệ sở hữu nước ngoài tối đa và các thay đổi liên quan trên trang thông tin điện tử của công ty, Sở giao dịch chứng khoán, Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam và hệ thống công bố thông tin của Ủy ban Chứng khoán Nhà nước.</li>
  <li>Mua lại cổ phiếu của chính mình, bán cổ phiếu quỹ: theo quy định về mua lại cổ phiếu của chính mình, bán cổ phiếu quỹ.</li>
</ul>
<p class="tag">Mua lại cổ phiếu làm giảm tài sản trên 10%</p>
<ul>
  <li>Sau khi thanh toán hết số cổ phiếu mua lại, nếu tổng giá trị tài sản ghi trong sổ kế toán giảm hơn 10%: thông báo cho tất cả chủ nợ và công bố thông tin trong 15 ngày kể từ ngày hoàn tất nghĩa vụ thanh toán việc mua lại cổ phiếu.</li>
</ul>
<p class="src">Nguồn: slide 17, 20, 21 · Thông tư số 96/2020/TT-BTC</p>`
  },
  {
    id: "cd8-09",
    front: `<p class="q">Công ty đại chúng phải công bố thông tin bất thường trong 24 giờ khi xảy ra các sự kiện nào về tài khoản, hoạt động kinh doanh, Đại hội đồng cổ đông bất thường, cổ tức, tổ chức lại doanh nghiệp?</p>`,
    back: `<p class="tag">Thời hạn: 24 giờ kể từ khi xảy ra sự kiện</p>
<ul>
  <li>Tài khoản tại ngân hàng bị phong tỏa, hoặc được phép hoạt động trở lại; tổ chức cung ứng dịch vụ thanh toán phát hiện dấu hiệu gian lận, vi phạm pháp luật liên quan đến tài khoản thanh toán.</li>
  <li>Nhận văn bản của cơ quan nhà nước có thẩm quyền hoặc có quyết định tạm ngừng một phần/toàn bộ hoạt động kinh doanh; thay đổi nội dung đăng ký doanh nghiệp; thu hồi Giấy chứng nhận đăng ký doanh nghiệp; sửa đổi, bổ sung hoặc bị đình chỉ, thu hồi Giấy phép thành lập và hoạt động, Giấy phép hoạt động.</li>
  <li>Thông qua quyết định của Đại hội đồng cổ đông bất thường: công bố nghị quyết, biên bản họp và tài liệu kèm theo biên bản, nghị quyết hoặc biên bản kiểm phiếu (lấy ý kiến cổ đông bằng văn bản); hủy niêm yết kèm tỷ lệ thông qua của cổ đông không phải cổ đông lớn.</li>
  <li>Quyết định mua lại cổ phiếu của công ty hoặc bán cổ phiếu quỹ; ngày thực hiện quyền mua cổ phần của người sở hữu trái phiếu kèm quyền mua cổ phần hoặc ngày chuyển đổi trái phiếu chuyển đổi thành cổ phiếu; quyết định chào bán ra nước ngoài và các quyết định liên quan đến chào bán, phát hành chứng khoán.</li>
  <li>Mức cổ tức, hình thức trả cổ tức, thời gian trả cổ tức; tách, gộp cổ phiếu.</li>
  <li>Tổ chức lại doanh nghiệp (chia, tách, hợp nhất, sáp nhập, chuyển đổi loại hình), giải thể, phá sản; thay đổi mã số thuế, tên công ty, con dấu, địa điểm; thành lập mới hoặc đóng cửa trụ sở chính, chi nhánh, nhà máy, văn phòng đại diện; ban hành, sửa đổi, bổ sung Điều lệ; chiến lược, kế hoạch phát triển trung hạn và kế hoạch kinh doanh hằng năm.</li>
  <li>Thay đổi kỳ kế toán, chính sách kế toán áp dụng (trừ thay đổi do thay đổi quy định pháp luật); thông báo đã ký hợp đồng kiểm toán báo cáo tài chính năm hoặc thay đổi doanh nghiệp kiểm toán (sau khi đã ký hợp đồng); hủy hợp đồng kiểm toán đã ký.</li>
</ul>
<p class="src">Nguồn: slide 22, 23 · Thông tư số 96/2020/TT-BTC (khoản 1 Điều 11 — công bố thông tin bất thường của công ty đại chúng)</p>`
  },
  {
    id: "cd8-10",
    front: `<p class="q">Công ty đại chúng phải công bố thông tin bất thường trong 24 giờ khi xảy ra các sự kiện nào về giao dịch với người nội bộ, số cổ phiếu có quyền biểu quyết, nhân sự người nội bộ, giao dịch lớn, khởi tố, bản án?</p>`,
    back: `<p class="tag">Thời hạn: 24 giờ kể từ khi xảy ra sự kiện (trừ ngoại lệ ghi rõ)</p>
<ul>
  <li>Đại hội đồng cổ đông hoặc Hội đồng quản trị thông qua hợp đồng, giao dịch giữa công ty với người nội bộ, người có liên quan của người nội bộ hoặc người có liên quan của công ty đại chúng.</li>
  <li>Góp vốn thành lập, mua để tăng sở hữu trở thành công ty con, công ty liên kết; bán để giảm sở hữu không còn là công ty con, công ty liên kết; giải thể công ty con, công ty liên kết.</li>
  <li>Mua, bán tài sản hoặc giao dịch có giá trị lớn hơn 15% tổng tài sản căn cứ báo cáo tài chính năm gần nhất đã kiểm toán hoặc báo cáo tài chính 06 tháng gần nhất đã soát xét; công ty đại chúng là công ty mẹ căn cứ báo cáo tài chính hợp nhất.</li>
  <li>Nhận quyết định khởi tố đối với công ty, người nội bộ; tạm giam, truy cứu trách nhiệm hình sự đối với người nội bộ.</li>
  <li>Bản án, quyết định đã có hiệu lực pháp luật của Tòa án liên quan đến hoạt động của công ty; quyết định xử phạt vi phạm pháp luật về thuế; thông báo Tòa án thụ lý đơn yêu cầu mở thủ tục phá sản doanh nghiệp.</li>
  <li>Nhận biết sự kiện, thông tin làm ảnh hưởng đến giá chứng khoán của chính công ty: xác nhận hoặc đính chính; sự kiện khác ảnh hưởng lớn đến sản xuất, kinh doanh hoặc quản trị công ty; được chấp thuận hoặc hủy bỏ niêm yết tại Sở giao dịch chứng khoán nước ngoài.</li>
</ul>
<p class="tag">Thay đổi số cổ phiếu có quyền biểu quyết — tính từ khi nào?</p>
<ul>
  <li>Phát hành thêm cổ phiếu hoặc chuyển đổi trái phiếu, cổ phiếu ưu đãi thành cổ phiếu: tính từ thời điểm báo cáo Ủy ban Chứng khoán Nhà nước về kết quả phát hành, kết quả chuyển đổi.</li>
  <li>Mua lại cổ phiếu của chính mình hoặc bán cổ phiếu quỹ: tính từ thời điểm báo cáo kết quả giao dịch.</li>
  <li>Ngoại lệ thời hạn: mua lại cổ phiếu của người lao động theo quy chế phát hành cổ phiếu cho người lao động, mua lại cổ phiếu lô lẻ theo yêu cầu cổ đông, công ty chứng khoán mua lại cổ phiếu của chính mình để sửa lỗi giao dịch hoặc mua lại cổ phiếu lô lẻ — công bố trong 10 ngày đầu tiên của tháng trên cơ sở giao dịch đã hoàn tất và cập nhật đến ngày công bố.</li>
</ul>
<p class="tag">Thay đổi người nội bộ</p>
<ul>
  <li>Thay đổi, bổ nhiệm mới, bổ nhiệm lại, bãi nhiệm người nội bộ; nhận đơn xin từ chức của người nội bộ (nêu rõ thời điểm hiệu lực theo Luật Doanh nghiệp và Điều lệ công ty); đồng thời gửi Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán Bản cung cấp thông tin của người nội bộ mới theo mẫu tại Phụ lục Thông tư số 96/2020/TT-BTC.</li>
</ul>
<p class="src">Nguồn: slide 24, 25, 26 · Thông tư số 96/2020/TT-BTC (khoản 1 Điều 11)</p>`
  },
  {
    id: "cd8-11",
    front: `<p class="q">Công bố thông tin theo yêu cầu của công ty đại chúng thực hiện khi nào, trong hạn bao lâu, nội dung phải nêu gì?</p>`,
    back: `<p class="tag">Thời hạn và trường hợp</p>
<ul>
  <li>Trong 24 giờ kể từ khi nhận được yêu cầu của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (trường hợp là tổ chức niêm yết, đăng ký giao dịch), khi: xảy ra sự kiện ảnh hưởng nghiêm trọng đến lợi ích hợp pháp của nhà đầu tư; có thông tin liên quan ảnh hưởng lớn đến giá chứng khoán và cần phải xác nhận thông tin đó.</li>
</ul>
<p class="tag">Nội dung phải nêu rõ</p>
<ul>
  <li>Sự kiện được Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán yêu cầu công bố; nguyên nhân và đánh giá của công ty về tính xác thực của sự kiện; giải pháp khắc phục (nếu có).</li>
</ul>
<p class="tag">Phân biệt với công bố bất thường</p>
<ul>
  <li>Bất thường: công ty tự phát hiện sự kiện thuộc danh mục phải công bố trong 24 giờ. Theo yêu cầu: cơ quan quản lý yêu cầu xác nhận, giải thích trong 24 giờ.</li>
</ul>
<p class="src">Nguồn: slide 27 · Thông tư số 96/2020/TT-BTC (công bố thông tin theo yêu cầu của công ty đại chúng)</p>`
  },
  {
    id: "cd8-12",
    front: `<p class="q">Tổ chức niêm yết và công ty đại chúng quy mô lớn phải công bố báo cáo tài chính bán niên, báo cáo tài chính quý trong thời hạn nào? Khi nào phải giải trình biến động lợi nhuận sau thuế?</p>`,
    back: `<p class="tag">Báo cáo tài chính bán niên đã soát xét</p>
<ul>
  <li>Dạng đầy đủ báo cáo tài chính giữa niên độ theo Chuẩn mực kế toán “Báo cáo tài chính giữa niên độ”, số liệu 06 tháng đầu năm tài chính; soát xét theo Chuẩn mực về công tác soát xét báo cáo tài chính.</li>
  <li>Công bố toàn văn kèm kết luận soát xét và văn bản giải trình nếu kết luận không phải chấp nhận toàn phần.</li>
  <li>Hạn: 05 ngày kể từ ngày tổ chức kiểm toán ký báo cáo soát xét, nhưng không quá 45 ngày kể từ ngày kết thúc 06 tháng đầu năm tài chính; là công ty mẹ hoặc đơn vị kế toán cấp trên có đơn vị trực thuộc tổ chức bộ máy kế toán riêng: tối đa không quá 60 ngày.</li>
</ul>
<p class="tag">Báo cáo tài chính quý (hoặc đã được soát xét nếu có)</p>
<ul>
  <li>Dạng đầy đủ giữa niên độ; công bố toàn văn kèm kết luận soát xét và giải trình nếu kết luận không phải chấp nhận toàn phần.</li>
  <li>Hạn bản quý: 20 ngày kể từ ngày kết thúc quý; bản đã soát xét (nếu có): 05 ngày kể từ ngày ký báo cáo soát xét nhưng không quá 45 ngày kể từ ngày kết thúc quý; là công ty mẹ/đơn vị cấp trên: 30 ngày kể từ ngày kết thúc quý.</li>
  <li>Đã công bố bản quý đã soát xét trong hạn của bản quý thì không phải công bố bản quý.</li>
</ul>
<p class="tag">Giải trình khi công bố báo cáo tài chính</p>
<ul>
  <li>Lợi nhuận sau thuế tại báo cáo kết quả hoạt động kinh doanh thay đổi từ 10% trở lên so với cùng kỳ năm trước; lợi nhuận sau thuế kỳ báo cáo bị lỗ, chuyển từ lãi cùng kỳ năm trước sang lỗ kỳ này hoặc ngược lại; chênh lệch lợi nhuận sau thuế trước và sau kiểm toán hoặc soát xét từ 5% trở lên, chuyển từ lỗ sang lãi hoặc ngược lại.</li>
  <li>Công ty mẹ/đơn vị cấp trên giải trình trên cơ sở báo cáo của công ty mẹ hoặc báo cáo tổng hợp và báo cáo hợp nhất.</li>
</ul>
<p class="tag">Khi nào là công ty đại chúng quy mô lớn?</p>
<ul>
  <li>Bắt đầu thực hiện nghĩa vụ của công ty đại chúng quy mô lớn kể từ thời điểm có vốn góp của chủ sở hữu từ 120 tỷ đồng trở lên tại báo cáo tài chính năm gần nhất đã kiểm toán.</li>
  <li>Trong 01 năm kể từ ngày không còn là công ty đại chúng quy mô lớn theo danh sách do Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam công bố, thực hiện nghĩa vụ công bố thông tin như công ty đại chúng hoặc tổ chức niêm yết.</li>
</ul>
<p class="src">Nguồn: slide 28, 29, 30, 33 · Thông tư số 96/2020/TT-BTC (tổ chức niêm yết và công ty đại chúng quy mô lớn)</p>`
  },
  {
    id: "cd8-13",
    front: `<p class="q">Ngoài các sự kiện bất thường như công ty đại chúng, tổ chức niêm yết và công ty đại chúng quy mô lớn phải công bố thông tin bất thường trong trường hợp nào?</p>`,
    back: `<p class="tag">Bổ sung so với công ty đại chúng (24 giờ)</p>
<ul>
  <li>Quyết định tăng, giảm vốn điều lệ.</li>
  <li>Quyết định góp vốn đầu tư vào một tổ chức, dự án, vay, cho vay hoặc giao dịch khác với giá trị từ 10% trở lên trên tổng tài sản tại báo cáo tài chính năm gần nhất đã kiểm toán hoặc báo cáo tài chính bán niên gần nhất đã soát xét (công ty mẹ căn cứ báo cáo tài chính hợp nhất) — lưu ý ngưỡng 10% này khác ngưỡng lớn hơn 15% của công ty đại chúng.</li>
  <li>Quyết định góp vốn có giá trị từ 50% trở lên vốn điều lệ của một tổ chức, xác định theo vốn điều lệ của tổ chức nhận vốn trước thời điểm góp vốn.</li>
</ul>
<p class="tag">Công bố theo yêu cầu</p>
<ul>
  <li>Như công ty đại chúng.</li>
</ul>
<p class="src">Nguồn: slide 31, 32 · Thông tư số 96/2020/TT-BTC (tổ chức niêm yết và công ty đại chúng quy mô lớn)</p>`
  },
  {
    id: "cd8-14",
    front: `<p class="q">Tổ chức phát hành trái phiếu doanh nghiệp ra công chúng phải công bố thông tin định kỳ, bất thường và về sử dụng vốn như thế nào?</p>`,
    back: `<p class="tag">Thời gian và định kỳ</p>
<ul>
  <li>Thời gian: từ khi kết thúc đợt chào bán trái phiếu ra công chúng cho đến khi hoàn tất thanh toán trái phiếu.</li>
  <li>Định kỳ: báo cáo tài chính năm đã kiểm toán, báo cáo thường niên và nghị quyết Đại hội đồng cổ đông thường niên (đối với tổ chức phát hành là công ty cổ phần) như công ty đại chúng.</li>
  <li>Tình hình thanh toán gốc, lãi trái phiếu: theo mẫu tại Phụ lục Thông tư số 96/2020/TT-BTC trong 30 ngày kể từ ngày kết thúc 06 tháng đầu năm và kết thúc năm đương lịch.</li>
</ul>
<p class="tag">Sử dụng vốn từ đợt chào bán (dự án đầu tư)</p>
<ul>
  <li>Thuyết minh chi tiết việc sử dụng vốn trong báo cáo tài chính năm được kiểm toán xác nhận, hoặc công bố đồng thời báo cáo sử dụng vốn đã kiểm toán xác nhận cùng báo cáo tài chính năm và báo cáo tại Đại hội đồng cổ đông thường niên hoặc Hội đồng thành viên thường niên — đến khi hoàn tất thanh toán trái phiếu hoặc giải ngân hết số tiền đã huy động, tùy thời điểm nào đến trước.</li>
  <li>Tiến độ sử dụng vốn định kỳ 06 tháng: trong 05 ngày làm việc kể từ ngày kết thúc kỳ báo cáo.</li>
</ul>
<p class="tag">Bất thường, theo yêu cầu và trái phiếu chuyển đổi không bắt buộc</p>
<ul>
  <li>Bất thường và theo yêu cầu như công ty đại chúng.</li>
  <li>Phát hành trái phiếu chuyển đổi không bắt buộc: gửi thư thông báo tới từng trái chủ và công bố thông tin về thời gian, tỷ lệ, giá, địa điểm đăng ký chuyển đổi tối thiểu 01 tháng trước ngày chuyển đổi trái phiếu.</li>
</ul>
<p class="src">Nguồn: slide 34, 35, 46 · Thông tư số 96/2020/TT-BTC (tổ chức phát hành trái phiếu doanh nghiệp ra công chúng)</p>`
  },
  {
    id: "cd8-15",
    front: `<p class="q">Cổ đông lớn, nhóm người có liên quan và nhóm nhà đầu tư nước ngoài có liên quan từ 5% phải công bố thông tin khi nào? Ngưỡng 1% áp dụng thế nào?</p>`,
    back: `<p class="tag">Trở thành / không còn là cổ đông lớn</p>
<ul>
  <li>Cổ đông lớn là cổ đông sở hữu từ 5% trở lên số cổ phiếu có quyền biểu quyết của một tổ chức phát hành.</li>
  <li>Khi trở thành hoặc không còn là cổ đông lớn của công ty đại chúng, công ty đầu tư chứng khoán đại chúng: công bố thông tin và báo cáo về giao dịch cho công ty đại chúng, công ty quản lý quỹ đầu tư chứng khoán, Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (đối với cổ phiếu niêm yết, đăng ký giao dịch) theo mẫu tại Phụ lục Thông tư số 96/2020/TT-BTC trong 05 ngày làm việc kể từ ngày trở thành hoặc không còn là cổ đông lớn.</li>
</ul>
<p class="tag">Thay đổi qua ngưỡng 1%</p>
<ul>
  <li>Cổ đông lớn khi thay đổi số cổ phiếu sở hữu qua các ngưỡng 1% số cổ phiếu có quyền biểu quyết: công bố thông tin và báo cáo trong 05 ngày làm việc kể từ ngày có sự thay đổi.</li>
  <li>Thời điểm bắt đầu, kết thúc trở thành cổ đông lớn hoặc thay đổi qua ngưỡng 1% tính từ ngày hoàn tất giao dịch chứng khoán.</li>
</ul>
<p class="tag">Phạm vi áp dụng mở rộng và ngoại lệ</p>
<ul>
  <li>Áp dụng cả với nhóm người có liên quan sở hữu từ 5% trở lên số cổ phiếu có quyền biểu quyết của công ty đại chúng, công ty đầu tư chứng khoán đại chúng; nhà đầu tư, nhóm người có liên quan sở hữu từ 5% trở lên chứng chỉ quỹ của quỹ đóng; nhóm nhà đầu tư nước ngoài có liên quan sở hữu từ 5% trở lên số cổ phiếu có quyền biểu quyết của một tổ chức phát hành hoặc từ 5% trở lên chứng chỉ quỹ của quỹ đóng — nhóm nhà đầu tư nước ngoài công bố căn cứ trên tổng số cổ phiếu, chứng chỉ quỹ của quỹ đóng nhóm nắm giữ.</li>
  <li>Không áp dụng với đối tượng không chủ động thực hiện giao dịch khi tỷ lệ nắm giữ thay đổi do công ty đại chúng mua lại cổ phiếu của chính mình hoặc phát hành thêm cổ phiếu.</li>
  <li>Nghĩa vụ của công ty: công ty đại chúng, công ty quản lý quỹ đầu tư chứng khoán công bố trên trang thông tin điện tử trong 03 ngày làm việc sau khi nhận được báo cáo liên quan đến thay đổi tỷ lệ sở hữu.</li>
</ul>
<p class="src">Nguồn: slide 36, 37 · Luật Chứng khoán 2019 (khoản 18 Điều 4 — cổ đông lớn) · Thông tư số 96/2020/TT-BTC</p>`
  },
  {
    id: "cd8-16",
    front: `<p class="q">Ai là người nội bộ? Ai là người có liên quan theo Luật Chứng khoán? Người có quan hệ gia đình gồm những ai?</p>`,
    back: `<p class="tag">Người nội bộ của doanh nghiệp</p>
<ul>
  <li>Chủ tịch Hội đồng quản trị hoặc Chủ tịch Hội đồng thành viên hoặc Chủ tịch công ty, thành viên Hội đồng quản trị hoặc thành viên Hội đồng thành viên, người đại diện theo pháp luật, Tổng giám đốc (Giám đốc), Phó Tổng giám đốc (Phó Giám đốc), Giám đốc tài chính, Kế toán trưởng và các chức danh quản lý tương đương do Đại hội đồng cổ đông bầu hoặc Hội đồng quản trị, Hội đồng thành viên, Chủ tịch công ty bổ nhiệm.</li>
  <li>Trưởng Ban kiểm soát và thành viên Ban kiểm soát (Kiểm soát viên), thành viên Ban kiểm toán nội bộ; thư ký công ty, người phụ trách quản trị công ty, người được ủy quyền công bố thông tin.</li>
  <li>Người nội bộ của quỹ đại chúng hoặc công ty đầu tư chứng khoán đại chúng: thành viên Ban đại diện quỹ đại chúng, thành viên Hội đồng quản trị công ty đầu tư chứng khoán đại chúng, người điều hành quỹ đại chúng, người điều hành công ty đầu tư chứng khoán đại chúng, người nội bộ của công ty quản lý quỹ đầu tư chứng khoán.</li>
</ul>
<p class="tag">Người có liên quan theo Luật Chứng khoán</p>
<ul>
  <li>Doanh nghiệp và người nội bộ của doanh nghiệp đó; quỹ đại chúng, công ty đầu tư chứng khoán đại chúng và người nội bộ của quỹ, công ty đó.</li>
  <li>Tổ chức, cá nhân sở hữu trên 10% số cổ phiếu có quyền biểu quyết hoặc vốn góp của doanh nghiệp.</li>
  <li>Tổ chức, cá nhân trực tiếp, gián tiếp kiểm soát hoặc bị kiểm soát bởi tổ chức, cá nhân kia, hoặc cùng chịu chung một sự kiểm soát.</li>
  <li>Cá nhân với bố đẻ, mẹ đẻ, bố nuôi, mẹ nuôi, bố chồng, mẹ chồng, bố vợ, mẹ vợ, vợ, chồng, con đẻ, con nuôi, con dâu, con rể, anh ruột, chị ruột, em ruột, anh rể, em rể, chị dâu, em dâu của cá nhân đó.</li>
  <li>Công ty quản lý quỹ đầu tư chứng khoán và các quỹ đầu tư chứng khoán, công ty đầu tư chứng khoán do công ty quản lý quỹ đó quản lý; quan hệ hợp đồng trong đó một tổ chức, cá nhân là đại diện cho tổ chức, cá nhân kia; tổ chức, cá nhân khác là người có liên quan theo Luật Doanh nghiệp.</li>
</ul>
<p class="tag">Người có quan hệ gia đình</p>
<ul>
  <li>Vợ, chồng, bố đẻ, mẹ đẻ, bố nuôi, mẹ nuôi, bố chồng, mẹ chồng, bố vợ, mẹ vợ, con đẻ, con nuôi, con rể, con dâu, anh ruột, chị ruột, em ruột, anh rể, em rể, chị dâu, em dâu, anh ruột của vợ, anh ruột của chồng, chị ruột của vợ, chị ruột của chồng, em ruột của vợ, em ruột của chồng.</li>
</ul>
<p class="src">Nguồn: Phụ lục bổ sung slide 1, 3, 5 · Luật Chứng khoán 2019 (Điều 4) · Luật Doanh nghiệp 2020 (người có liên quan)</p>`
  },
  {
    id: "cd8-17",
    front: `<p class="q">Người nội bộ và người có liên quan giao dịch chứng khoán phải công bố thông tin trước, sau giao dịch thế nào? Ngưỡng giá trị bắt buộc là bao nhiêu?</p>`,
    back: `<p class="tag">Ngưỡng bắt buộc báo cáo, công bố (trước và sau giao dịch)</p>
<ul>
  <li>Giá trị giao dịch dự kiến trong ngày từ 50 triệu đồng trở lên hoặc trong từng tháng từ 200 triệu đồng trở lên — tính theo mệnh giá (cổ phiếu, trái phiếu chuyển đổi, chứng chỉ quỹ), theo giá phát hành gần nhất (chứng quyền có bảo đảm) hoặc theo giá trị chuyển nhượng (quyền mua cổ phiếu, quyền mua trái phiếu chuyển đổi, quyền mua chứng chỉ quỹ); kể cả chuyển nhượng không thông qua hệ thống giao dịch tại Sở giao dịch chứng khoán.</li>
  <li>Báo cáo, công bố trước và sau giao dịch với Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (đối với cổ phiếu niêm yết, đăng ký giao dịch, chứng chỉ quỹ niêm yết), công ty đại chúng, công ty quản lý quỹ đầu tư chứng khoán.</li>
</ul>
<p class="tag">Trước giao dịch</p>
<ul>
  <li>Tối thiểu 03 ngày làm việc trước ngày dự kiến thực hiện giao dịch: công bố thông tin về dự kiến giao dịch theo mẫu tại Phụ lục Thông tư số 96/2020/TT-BTC.</li>
  <li>Thời hạn thực hiện giao dịch không quá 30 ngày kể từ ngày đăng ký; thực hiện theo thời gian, khối lượng, giá trị đã được Sở giao dịch chứng khoán công bố; chỉ được thực hiện giao dịch đầu tiên vào ngày giao dịch liền sau ngày có thông tin công bố từ Sở giao dịch chứng khoán.</li>
  <li>Mua trong đợt phát hành cổ phiếu, chứng chỉ quỹ hoặc giao dịch chào mua công khai: miễn nghĩa vụ về thời hạn, cách thực hiện trên, thực hiện theo pháp luật về chào bán, phát hành, chào mua công khai.</li>
</ul>
<p class="tag">Cấm đồng thời mua và bán</p>
<ul>
  <li>Không được đồng thời đăng ký, giao dịch mua và bán cùng một đợt đối với cổ phiếu, quyền mua cổ phiếu, trái phiếu chuyển đổi, quyền mua trái phiếu chuyển đổi, chứng chỉ quỹ, quyền mua chứng chỉ quỹ hoặc chứng quyền có bảo đảm; chỉ đăng ký, giao dịch đợt tiếp theo khi đã báo cáo kết thúc đợt trước.</li>
  <li>Ngoại lệ: công ty quản lý quỹ, chi nhánh công ty quản lý quỹ nước ngoài tại Việt Nam là người có liên quan của người nội bộ thực hiện mua, bán cho các quỹ hoán đổi danh mục hoặc đầu tư theo chỉ định của khách hàng ủy thác — từng khách hàng ủy thác vẫn không được đồng thời mua và bán cùng đợt.</li>
</ul>
<p class="tag">Sau giao dịch và các trường hợp đặc biệt</p>
<ul>
  <li>Trong 05 ngày làm việc kể từ ngày hoàn tất giao dịch (trường hợp kết thúc trước thời hạn đăng ký) hoặc kết thúc thời hạn dự kiến giao dịch: công bố kết quả giao dịch, giải trình nguyên nhân không thực hiện được giao dịch hoặc không thực hiện hết khối lượng đăng ký (nếu có).</li>
  <li>Đồng thời là cổ đông lớn: chỉ thực hiện nghĩa vụ của người nội bộ, người có liên quan. Không thuộc diện ngưỡng trên nhưng là cổ đông lớn: thực hiện nghĩa vụ cổ đông lớn.</li>
  <li>Công ty chứng khoán bán giải chấp cổ phiếu của khách hàng là người nội bộ/người có liên quan: không áp dụng nghĩa vụ công bố trước, về thời hạn thực hiện và cấm đồng thời ở trên.</li>
  <li>Sau đăng ký giao dịch không còn là người nội bộ/người có liên quan vẫn phải báo cáo, công bố theo quy định này; công ty chứng khoán là người có liên quan sửa lỗi giao dịch phải báo cáo trong 24 giờ kể từ khi hoàn thành giao dịch sửa lỗi.</li>
  <li>Công ty mẹ, tổ chức chính trị, tổ chức chính trị — xã hội (công đoàn, đoàn thanh niên…), cá nhân giữ chức danh quản lý khác theo Điều lệ của công ty đại chúng, công ty đầu tư chứng khoán đại chúng thực hiện giao dịch chứng khoán của công ty đó: thực hiện nghĩa vụ của người nội bộ, người có liên quan.</li>
  <li>Công ty đại chúng, công ty quản lý quỹ đầu tư chứng khoán công bố trên trang thông tin điện tử trong 03 ngày làm việc sau khi nhận được các báo cáo liên quan đến giao dịch của người nội bộ, người có liên quan.</li>
</ul>
<p class="src">Nguồn: slide 39, 40, 41, 42 · Thông tư số 96/2020/TT-BTC (giao dịch của người nội bộ, người được ủy quyền công bố thông tin và người có liên quan)</p>`
  },
  {
    id: "cd8-18",
    front: `<p class="q">Cổ đông sáng lập trong thời gian bị hạn chế chuyển nhượng giao dịch cổ phiếu phải báo cáo, công bố thông tin thế nào?</p>`,
    back: `<p class="tag">Trước giao dịch</p>
<ul>
  <li>Tối thiểu 03 ngày làm việc trước ngày thực hiện giao dịch: cổ đông sáng lập nắm giữ cổ phiếu bị hạn chế chuyển nhượng gửi báo cáo cho Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (trường hợp tổ chức niêm yết, đăng ký giao dịch), Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam, công ty đại chúng và công ty quản lý quỹ đầu tư chứng khoán về việc thực hiện giao dịch theo mẫu tại Phụ lục Thông tư số 96/2020/TT-BTC.</li>
  <li>Chuyển nhượng cho người không phải cổ đông sáng lập: gửi bổ sung nghị quyết Đại hội đồng cổ đông thông qua việc chuyển nhượng.</li>
</ul>
<p class="tag">Sau giao dịch</p>
<ul>
  <li>Trong 05 ngày làm việc kể từ ngày hoàn tất giao dịch (trường hợp giao dịch kết thúc trước thời hạn đăng ký) hoặc kết thúc thời hạn dự kiến giao dịch: báo cáo kết quả thực hiện giao dịch, giải trình lý do không thực hiện được giao dịch hoặc không thực hiện hết khối lượng đăng ký (nếu có), cho Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán (đối với cổ phiếu niêm yết, đăng ký giao dịch), Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam, công ty đại chúng và công ty quản lý quỹ đầu tư chứng khoán.</li>
  <li>Công ty đại chúng, công ty đầu tư chứng khoán đại chúng công bố trên trang thông tin điện tử trong 03 ngày làm việc sau khi nhận được báo cáo liên quan đến thay đổi tỷ lệ sở hữu cổ phiếu của cổ đông sáng lập.</li>
</ul>
<p class="src">Nguồn: slide 38 · Thông tư số 96/2020/TT-BTC (giao dịch của cổ đông sáng lập trong thời gian bị hạn chế chuyển nhượng)</p>`
  },
  {
    id: "cd8-19",
    front: `<p class="q">Công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán phải công bố thông tin định kỳ và bất thường như thế nào?</p>`,
    back: `<p class="tag">Định kỳ như công ty đại chúng, cộng thêm tỷ lệ an toàn tài chính</p>
<ul>
  <li>Công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán, chi nhánh công ty chứng khoán và chi nhánh công ty quản lý quỹ nước ngoài tại Việt Nam công bố định kỳ như công ty đại chúng (là công ty trách nhiệm hữu hạn: họp Đại hội đồng cổ đông đổi thành họp Hội đồng thành viên, Hội đồng quản trị đổi thành Hội đồng thành viên).</li>
  <li>Công ty chứng khoán thêm: báo cáo tỷ lệ an toàn tài chính tại ngày 30/6 đã soát xét và tại ngày 31/12 đã kiểm toán bởi tổ chức kiểm toán được chấp thuận thực hiện kiểm toán cho đơn vị có lợi ích công chúng thuộc lĩnh vực chứng khoán, cùng thời điểm công bố báo cáo tài chính bán niên đã soát xét và báo cáo tài chính năm đã kiểm toán.</li>
</ul>
<p class="tag">Bất thường 24 giờ như tổ chức niêm yết/công ty đại chúng quy mô lớn, cộng sự kiện riêng</p>
<ul>
  <li>Nhận quyết định của Ủy ban Chứng khoán Nhà nước xử phạt vi phạm hành chính trong lĩnh vực chứng khoán đối với công ty, người hành nghề chứng khoán của công ty; Tổng giám đốc, Phó Tổng giám đốc hoặc Giám đốc, Phó Giám đốc của công ty chứng khoán, công ty quản lý quỹ bị thu hồi chứng chỉ hành nghề chứng khoán.</li>
  <li>Nhận quyết định khởi tố, tạm giam, truy cứu trách nhiệm hình sự liên quan đến người hành nghề chứng khoán của công ty, chi nhánh; quyết định đặt vào diện kiểm soát, kiểm soát đặc biệt hoặc đưa ra khỏi diện này; đình chỉ, tạm ngừng hoạt động hoặc chấm dứt tình trạng đình chỉ, tạm ngừng hoạt động.</li>
  <li>Chấp thuận của Ủy ban Chứng khoán Nhà nước: đóng, thành lập văn phòng đại diện, chi nhánh, phòng giao dịch trong/nước ngoài; thay đổi tên, địa điểm chi nhánh, phòng giao dịch, văn phòng đại diện; thay đổi nghiệp vụ kinh doanh tại chi nhánh; thành lập công ty con ở nước ngoài; đầu tư gián tiếp ra nước ngoài; cung cấp dịch vụ giao dịch chứng khoán trực tuyến, cho vay tiền mua chứng khoán, cho vay chứng khoán, ứng trước tiền bán, lưu ký, bảo quản, dịch vụ trên thị trường phái sinh; chào bán, niêm yết chứng khoán tại nước ngoài.</li>
  <li>Chuyển nhượng cổ phần, phần vốn góp trở thành cổ đông, thành viên góp vốn nắm giữ từ 10% trở lên vốn điều lệ đã góp của công ty chứng khoán không phải công ty đại chúng; giao dịch làm thay đổi quyền sở hữu từ 10% trở lên vốn điều lệ hoặc qua mức 10%, 25%, 50%, 75% vốn điều lệ của công ty quản lý quỹ không phải công ty đại chúng.</li>
  <li>Tự nguyện chấm dứt, ngừng cung cấp sản phẩm, dịch vụ, nghiệp vụ kinh doanh chứng khoán; bị sự cố công nghệ thông tin ảnh hưởng đến giao dịch chứng khoán cho khách hàng.</li>
</ul>
<p class="tag">Theo yêu cầu</p>
<ul>
  <li>Trong 24 giờ kể từ khi nhận yêu cầu của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán khi có thông tin liên quan ảnh hưởng nghiêm trọng đến lợi ích hợp pháp của nhà đầu tư.</li>
</ul>
<p class="src">Nguồn: slide 47, 48, 49, 50 · Thông tư số 96/2020/TT-BTC (công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán)</p>`
  },
  {
    id: "cd8-20",
    front: `<p class="q">Quỹ đầu tư chứng khoán và công ty đầu tư chứng khoán đại chúng phải công bố thông tin định kỳ, bất thường như thế nào?</p>`,
    back: `<p class="tag">Định kỳ của quỹ</p>
<ul>
  <li>Báo cáo tài chính năm đã kiểm toán, bán niên đã soát xét và quý của quỹ; thời hạn báo cáo tài chính như tổ chức niêm yết, công ty đại chúng quy mô lớn.</li>
  <li>Báo cáo hoạt động đầu tư định kỳ hàng tháng, quý, năm; báo cáo thay đổi giá trị tài sản ròng định kỳ hàng tuần và công bố giá trị tài sản ròng tại ngày làm việc tiếp theo của ngày định giá; báo cáo tổng kết hoạt động quản lý quỹ bán niên và hằng năm.</li>
  <li>Thông tin định kỳ khác: hằng tuần tại ngày làm việc đầu tiên của tuần kế tiếp hoặc ngày làm việc tiếp theo của ngày định giá (quỹ mở); hằng tháng trong 05 ngày làm việc kể từ ngày kết thúc tháng; hằng quý trong 20 ngày; bán niên (06 tháng) trong 45 ngày; hằng năm trong 90 ngày — đều kể từ ngày kết thúc kỳ gần nhất.</li>
  <li>Công ty quản lý quỹ đầu tư chứng khoán công bố thông tin liên quan đến Đại hội nhà đầu tư như Đại hội đồng cổ đông của công ty đại chúng.</li>
</ul>
<p class="tag">Định kỳ của công ty đầu tư chứng khoán đại chúng</p>
<ul>
  <li>Báo cáo tài chính năm, bán niên, quý như công ty niêm yết, công ty đại chúng quy mô lớn; báo cáo hoạt động đầu tư tháng, quý, năm; thay đổi giá trị tài sản ròng hằng tuần; tổng kết hoạt động quản lý bán niên và hằng năm; họp Đại hội đồng cổ đông như công ty đại chúng.</li>
</ul>
<p class="tag">Bất thường trong 24 giờ</p>
<ul>
  <li>Quỹ: thông qua quyết định của Đại hội nhà đầu tư; thay đổi vốn điều lệ của quỹ đóng; cấp/thu hồi giấy chứng nhận chào bán chứng chỉ quỹ ra công chúng; đình chỉ, hủy bỏ đợt chào bán, chào bán không thành công; sửa đổi Điều lệ, Bản cáo bạch; hợp nhất, sáp nhập, chia tách, giải thể, thay đổi thời hạn hoạt động, thanh lý tài sản; cấp, điều chỉnh giấy chứng nhận đăng ký thành lập quỹ; định giá sai giá trị tài sản ròng; thay đổi tên quỹ, ngân hàng giám sát, công ty quản lý quỹ, thành viên lập quỹ, tổ chức tạo lập thị trường (quỹ hoán đổi danh mục); vượt hạn chế đầu tư và điều chỉnh sai lệch danh mục.</li>
  <li>Công ty đầu tư chứng khoán đại chúng: đình chỉ, hủy bỏ đợt chào bán cổ phiếu; tạm ngừng giao dịch cổ phiếu; sửa đổi Điều lệ, Bản cáo bạch; hợp nhất, sáp nhập, chia, tách, giải thể, thay đổi thời hạn hoạt động, thanh lý tài sản; thu hồi giấy phép thành lập và hoạt động; quyết định tăng, giảm vốn điều lệ; định giá sai giá trị tài sản ròng; thay đổi tên, công ty quản lý quỹ, ngân hàng giám sát; vượt hạn mức đầu tư.</li>
</ul>
<p class="tag">Theo yêu cầu</p>
<ul>
  <li>Trong 24 giờ kể từ khi Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán yêu cầu khi có thông tin ảnh hưởng việc chào bán, giá chứng chỉ quỹ đại chúng, cổ phiếu của công ty đầu tư chứng khoán đại chúng; thay đổi bất thường về giá và khối lượng giao dịch chứng chỉ quỹ của quỹ đóng, quỹ đầu tư bất động sản, quỹ hoán đổi danh mục, cổ phiếu của công ty đầu tư chứng khoán đại chúng.</li>
</ul>
<p class="src">Nguồn: slide 53, 54, 55, 56, 57, 58, 59, 60 · Thông tư số 96/2020/TT-BTC (quỹ đại chúng, công ty đầu tư chứng khoán đại chúng)</p>`
  },
  {
    id: "cd9-01-ubcknn-nhiem-vu-dieu9",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước có vị trí pháp lý như thế nào? Nêu các nhóm nhiệm vụ, quyền hạn chính theo Điều 9 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">1 · Vị trí pháp lý</p>
<ul>
  <li>Là cơ quan thuộc Bộ Tài chính, thực hiện chức năng <strong>tham mưu, giúp Bộ trưởng Bộ Tài chính quản lý nhà nước</strong> về chứng khoán và thị trường chứng khoán; tổ chức thực thi pháp luật về chứng khoán và thị trường chứng khoán theo phân cấp, ủy quyền của Bộ trưởng (khoản 1 Điều 9 Luật Chứng khoán 2019).</li>
  <li>Bộ Tài chính chịu trách nhiệm trước Chính phủ thực hiện quản lý nhà nước và <strong>chỉ đạo Ủy ban Chứng khoán Nhà nước</strong> thực hiện chiến lược, kế hoạch, đề án, chính sách phát triển thị trường chứng khoán và các văn bản quy phạm pháp luật về chứng khoán và thị trường chứng khoán (khoản 2 Điều 8).</li>
  <li>Ủy ban Chứng khoán Nhà nước <strong>không ban hành văn bản quy phạm pháp luật</strong>: nhiệm vụ là trình Bộ trưởng Bộ Tài chính ban hành hoặc trình cấp có thẩm quyền ban hành.</li>
</ul>
<p class="tag">2 · Bốn nhóm trong 16 nhiệm vụ, quyền hạn tại Điều 9</p>
<ul>
  <li><strong>(i) Xây dựng cơ chế, chính sách, văn bản;</strong></li>
  <li><strong>(ii) Quản lý, cấp phép, chấp thuận</strong> đối với các hoạt động về chứng khoán và thị trường chứng khoán;</li>
  <li><strong>(iii) Giám sát, thanh tra, kiểm tra, xử lý vi phạm, giải quyết khiếu nại, tố cáo</strong> trong lĩnh vực chứng khoán;</li>
  <li>(iv) Khác: đào tạo, hợp tác quốc tế, thống kê, báo cáo, hiện đại hóa công nghệ thông tin…</li>
</ul>
<p class="src">Nguồn: slide 3, 5 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 8, khoản 1 Điều 9)</p>`
  },
  {
    id: "cd9-02-giam-sat-dinh-nghia-muc-tieu",
    front: `<p class="q">Giám sát thị trường chứng khoán là gì? Mục tiêu giám sát theo khoản 2 Điều 6 Luật Chứng khoán 2019 là gì?</p>`,
    back: `<p class="tag">1 · Định nghĩa</p>
<p>Giáo trình “Những vấn đề cơ bản về chứng khoán và thị trường chứng khoán” (2023, trang 294): giám sát thị trường chứng khoán là việc <strong>theo dõi, kiểm tra hoạt động của các chủ thể tham gia thị trường, các hoạt động diễn ra trên thị trường và đối chiếu với quy định của pháp luật</strong> nhằm phát hiện, xử lý kịp thời các vi phạm, bảo đảm giữ vững mục tiêu hoạt động của thị trường.</p>
<p class="tag">2 · Mục tiêu (khoản 2 Điều 6)</p>
<ul>
  <li>Nhà nước có chính sách quản lý, giám sát bảo đảm thị trường chứng khoán hoạt động <strong>công bằng, công khai, minh bạch, an toàn và hiệu quả</strong>.</li>
  <li>Bản chất: chủ thể giám sát thông qua phương thức giám sát để <strong>thu thập thông tin về nội dung giám sát</strong> đối với đối tượng giám sát; Luật Chứng khoán 2019 quy định nhiệm vụ, quyền hạn, nghĩa vụ của chủ thể giám sát (Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam, công ty chứng khoán…) đối với đối tượng giám sát.</li>
</ul>
<p class="src">Nguồn: slide 6, 11 (bản 05.2026 v3) · Luật Chứng khoán 2019 (khoản 2 Điều 6, Điều 9)</p>`
  },
  {
    id: "cd9-03-he-thong-giam-sat-ba-cap",
    front: `<p class="q">Hệ thống giám sát thị trường chứng khoán gồm mấy cấp? Vì sao trước năm 2021 là hai cấp, từ Luật Chứng khoán 2019 là ba cấp?</p>`,
    back: `<p class="tag">1 · Chuyển từ hai cấp sang ba cấp</p>
<ul>
  <li><strong>Trước năm 2021:</strong> giám sát hai cấp (Ủy ban Chứng khoán Nhà nước; Sở giao dịch chứng khoán và Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam) và theo chế độ hậu kiểm.</li>
  <li><strong>Từ Luật Chứng khoán 2019:</strong> giám sát ba cấp — (1) Ủy ban Chứng khoán Nhà nước, (2) Sở giao dịch chứng khoán và Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam, (3) <strong>công ty chứng khoán</strong>.</li>
</ul>
<p class="tag">2 · Giám sát của bên thứ ba và cơ sở pháp lý</p>
<ul>
  <li>Ngân hàng giám sát giám sát hoạt động của công ty quản lý quỹ liên quan đến quỹ đầu tư chứng khoán (quỹ đại chúng, công ty đầu tư chứng khoán) mà ngân hàng cung cấp dịch vụ giám sát.</li>
  <li>Cơ sở pháp lý: Luật Chứng khoán và văn bản dưới luật (Nghị định, Thông tư). Một số hoạt động giám sát có văn bản riêng (Thông tư về giám sát giao dịch, giám sát tuân thủ đối với Sở giao dịch chứng khoán, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam); số khác hàm trong quy định về hoạt động, nghĩa vụ, trách nhiệm của công ty đại chúng, tổ chức phát hành, công ty chứng khoán, công ty quản lý quỹ…</li>
</ul>
<p class="src">Nguồn: slide 19, 20 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 9, Điều 46, Điều 55, Điều 89, Điều 116)</p>`
  },
  {
    id: "cd9-04-noi-dung-giam-sat-cac-chu-the",
    front: `<p class="q">Nội dung giám sát của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán Việt Nam, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam, công ty chứng khoán, ngân hàng giám sát khác nhau thế nào?</p>`,
    back: `<ul>
  <li><strong>Ủy ban Chứng khoán Nhà nước (Điều 9):</strong> hoạt động về chứng khoán và thị trường chứng khoán; hoạt động nghiệp vụ chứng khoán của Sở giao dịch chứng khoán Việt Nam và công ty con, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam và công ty con; tổ chức xã hội - nghề nghiệp về chứng khoán trong việc thực hiện mục đích, tôn chỉ, Điều lệ hoạt động.</li>
  <li><strong>Sở giao dịch chứng khoán Việt Nam và công ty con (điểm c khoản 2 Điều 46):</strong> hoạt động giao dịch chứng khoán; việc tuân thủ nghĩa vụ của thành viên; hoạt động công bố thông tin của tổ chức niêm yết, tổ chức đăng ký giao dịch và nhà đầu tư thuộc đối tượng công bố thông tin.</li>
  <li><strong>Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam (điểm c khoản 2 Điều 55):</strong> hoạt động đăng ký, lưu ký, bù trừ và thanh toán giao dịch chứng khoán; tỷ lệ sở hữu của nhà đầu tư nước ngoài; việc tuân thủ nghĩa vụ của thành viên.</li>
  <li><strong>Công ty chứng khoán (khoản 1, khoản 11 Điều 89):</strong> giám sát, ngăn ngừa xung đột lợi ích trong nội bộ công ty và trong giao dịch với người có liên quan; giám sát giao dịch chứng khoán.</li>
  <li><strong>Ngân hàng giám sát (khoản 2 Điều 116):</strong> hoạt động của công ty quản lý quỹ trong phạm vi liên quan tới quỹ đại chúng, công ty đầu tư chứng khoán mà ngân hàng cung cấp dịch vụ giám sát.</li>
</ul>
<p class="src">Nguồn: slide 7, 8, 9 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 9, Điều 46, Điều 55, Điều 89, Điều 116)</p>`
  },
  {
    id: "cd9-05-phuong-thuc-tham-quyen-giam-sat",
    front: `<p class="q">Phương thức giám sát và thẩm quyền của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam khác nhau thế nào?</p>`,
    back: `<p class="tag">1 · Phương thức giám sát</p>
<ul>
  <li><strong>Ủy ban Chứng khoán Nhà nước:</strong> từ xa (hệ thống báo cáo, công bố thông tin) và tại chỗ (thanh tra, kiểm tra).</li>
  <li><strong>Sở giao dịch chứng khoán:</strong> từ xa và tại chỗ (kiểm tra thành viên giao dịch).</li>
  <li><strong>Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam:</strong> chỉ từ xa (hệ thống báo cáo, công bố thông tin).</li>
  <li>Mỗi cơ quan tự xây dựng hệ thống giám sát, cơ sở dữ liệu; Sở giao dịch chứng khoán tự xây dựng tiêu chí giám sát, Tổng công ty tự xây dựng ngưỡng giám sát.</li>
</ul>
<p class="tag">2 · Thẩm quyền</p>
<ul>
  <li><strong>Ủy ban Chứng khoán Nhà nước:</strong> yêu cầu giải trình, cung cấp thông tin, tài liệu; thanh tra, kiểm tra, giải quyết khiếu nại, tố cáo; yêu cầu chấn chỉnh, khắc phục; xử phạt hành chính, chuyển hồ sơ vi phạm cho cơ quan có thẩm quyền.</li>
  <li><strong>Sở giao dịch chứng khoán:</strong> yêu cầu giải trình, cung cấp thông tin, tài liệu; kiểm tra thành viên giao dịch; xử lý vi phạm theo quy chế.</li>
  <li><strong>Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam:</strong> yêu cầu giải trình, cung cấp thông tin, tài liệu; xử lý vi phạm theo quy chế (không thanh tra, không xử phạt hành chính).</li>
</ul>
<p class="src">Nguồn: slide 10, 23, 24 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 9, Điều 46, Điều 55)</p>`
  },
  {
    id: "cd9-06-giam-sat-thanh-tra-kiem-tra",
    front: `<p class="q">Phân biệt giám sát, thanh tra, kiểm tra chuyên ngành trên thị trường chứng khoán. Vì sao thanh tra, kiểm tra được coi là giám sát tại chỗ?</p>`,
    back: `<p class="tag">1 · Điểm tương đồng và khác nhau</p>
<ul>
  <li>Giống nhau: đều đánh giá việc tuân thủ pháp luật, quy định.</li>
  <li><strong>Giám sát</strong> là hoạt động <strong>thường xuyên</strong> của các cơ quan quản lý, tổ chức theo quy định pháp luật chuyên ngành bằng các phương thức khác nhau.</li>
  <li><strong>Kiểm tra chuyên ngành</strong> là hoạt động <strong>theo vụ việc</strong> của các cơ quan quản lý (hiện thực hiện theo Nghị định 217/2025/NĐ-CP); kiểm tra của tổ chức không phải cơ quan quản lý (Sở giao dịch chứng khoán kiểm tra thành viên giao dịch) thực hiện theo quy chế của tổ chức.</li>
  <li><strong>Thanh tra</strong> là hoạt động đặc thù của hệ thống cơ quan thanh tra theo pháp luật thanh tra.</li>
</ul>
<p class="tag">2 · Giám sát từ xa và tại chỗ</p>
<p>Thông lệ quốc tế: cơ quan quản lý xác định giám sát thị trường chứng khoán gồm hai phương thức — <strong>giám sát từ xa</strong> (off-site, qua hệ thống giám sát, thu thập thông tin, báo cáo) và <strong>giám sát tại chỗ</strong> (on-site, qua thanh tra, kiểm tra trực tiếp).</p>
<p class="src">Nguồn: slide 17, 18 (bản 05.2026 v3) · Nghị định 217/2025/NĐ-CP; Luật Thanh tra 2025</p>`
  },
  {
    id: "cd9-07-thanh-tra-chung-khoan-dieu129",
    front: `<p class="q">Thanh tra chứng khoán là gì theo Luật Thanh tra 2025 và Luật Chứng khoán 2019? Đối tượng và nội dung thanh tra trong lĩnh vực chứng khoán?</p>`,
    back: `<p class="tag">1 · Khái niệm</p>
<ul>
  <li>Luật Thanh tra 2025 (Điều 2.1): thanh tra là hoạt động xem xét, đánh giá, <strong>kết luận, kiến nghị xử lý</strong> của cơ quan thanh tra đối với việc thực hiện chính sách, pháp luật, nhiệm vụ, quyền hạn của cơ quan, tổ chức, cá nhân theo trình tự, thủ tục do pháp luật quy định. (Luật Thanh tra 2022 Điều 2.2 còn gồm “xử lý” và chia thanh tra hành chính, thanh tra chuyên ngành; Luật Thanh tra 2025 chỉ quy định chung về thanh tra.)</li>
  <li>Luật Chứng khoán 2019 Điều 129: Thanh tra chứng khoán là <strong>thanh tra chuyên ngành về chứng khoán và thị trường chứng khoán</strong>.</li>
</ul>
<p class="tag">2 · Đối tượng và nội dung</p>
<ul>
  <li>Đối tượng hiện chủ yếu gồm ba nhóm: <strong>công ty đại chúng; công ty chứng khoán; công ty quản lý quỹ</strong> — là các chủ thể tham gia thị trường thuộc quản lý, giám sát của Ủy ban Chứng khoán Nhà nước.</li>
  <li>Nội dung: việc chấp hành pháp luật chứng khoán (Luật Chứng khoán và Nghị định, Thông tư hướng dẫn; pháp luật liên quan mà pháp luật chứng khoán yêu cầu tuân thủ như quy định về quản trị công ty của Luật Doanh nghiệp). Hình thức chủ yếu là thanh tra theo kế hoạch.</li>
</ul>
<p class="src">Nguồn: slide 12, 13, 25, 31 (bản 05.2026 v3) · Luật Thanh tra 2025 (Điều 2) · Luật Chứng khoán 2019 (Điều 9, Điều 129)</p>`
  },
  {
    id: "cd9-08-to-chuc-thanh-tra-cknn-2025",
    front: `<p class="q">Theo Luật Thanh tra 2025, Thanh tra Chứng khoán Nhà nước thuộc nhóm cơ quan thanh tra nào? Nêu chức năng, hình thức và thời hạn cuộc thanh tra do cơ quan này tiến hành.</p>`,
    back: `<p class="tag">1 · Vị trí tổ chức (điểm mới 2025)</p>
<ul>
  <li>Là <strong>cơ quan thanh tra được thành lập theo điều ước quốc tế</strong> (khoản 4 Điều 7 Luật Thanh tra 2025; khoản 2 Điều 7 Nghị định 216/2025/NĐ-CP hướng dẫn Luật Thanh tra 2025). Luật Thanh tra 2022 xếp Thanh tra Ủy ban Chứng khoán Nhà nước là một trong các cơ quan thanh tra Tổng cục, Cục thuộc Bộ.</li>
</ul>
<p class="tag">2 · Chức năng, nhiệm vụ và nguyên tắc</p>
<ul>
  <li>Thanh tra việc chấp hành pháp luật chuyên ngành, pháp luật có liên quan đến điều ước quốc tế; thực hiện nhiệm vụ tiếp công dân, giải quyết khiếu nại, tố cáo; phòng, chống tham nhũng, lãng phí, tiêu cực (khoản 2 Điều 3 Nghị định 216/2025/NĐ-CP).</li>
  <li>Nguyên tắc (Điều 4 Luật Thanh tra 2025): tuân theo pháp luật, dân chủ, công khai, khách quan, kịp thời, chính xác; không làm cản trở hoạt động bình thường của đối tượng thanh tra; không trùng lặp về phạm vi, thời gian với cơ quan thanh tra khác và cơ quan kiểm toán nhà nước.</li>
</ul>
<p class="tag">3 · Hình thức và thời hạn</p>
<ul>
  <li>Hình thức (Điều 19): theo kế hoạch hoặc đột xuất; được tiến hành trực tiếp, trực tuyến, từ xa dựa trên dữ liệu điện tử (hướng dẫn tại Nghị định 216/2025/NĐ-CP).</li>
  <li>Thời hạn (điểm c khoản 1 Điều 20): cuộc thanh tra do cơ quan thanh tra được thành lập theo điều ước quốc tế tiến hành <strong>không quá 30 ngày</strong>; trường hợp phức tạp hoặc ở miền núi, biên giới, hải đảo, vùng sâu, vùng xa đi lại khó khăn thì gia hạn một lần không quá 10 ngày.</li>
</ul>
<p class="src">Nguồn: slide 26–30 (bản 05.2026 v3) · Luật Thanh tra 2025 (Điều 4, Điều 7, Điều 19, Điều 20) · Nghị định 216/2025/NĐ-CP (Điều 3, Điều 7)</p>`
  },
  {
    id: "cd9-09-quyen-dac-thu-dieu130",
    front: `<p class="q">Ngoài quyền hạn theo pháp luật thanh tra, xử lý vi phạm hành chính, Ủy ban Chứng khoán Nhà nước có ba quyền đặc thù nào trong thanh tra, kiểm tra, xử lý hành vi bị nghiêm cấm theo Điều 130 Luật Chứng khoán 2019?</p>`,
    back: `<p class="tag">Ba quyền đặc thù (Điều 130)</p>
<ul>
  <li>(1) Yêu cầu cung cấp thông tin, tài liệu hoặc giải trình, đến làm việc;</li>
  <li><strong>(2) Yêu cầu tổ chức tín dụng cung cấp thông tin giao dịch trên tài khoản của khách hàng;</strong></li>
  <li><strong>(3) Yêu cầu doanh nghiệp viễn thông cung cấp thông tin cuộc gọi.</strong></li>
</ul>
<p class="tag">Phối hợp quốc tế</p>
<p>Ủy ban Chứng khoán Nhà nước phối hợp thanh tra, điều tra, xác minh, thu thập và chia sẻ thông tin với cơ quan quản lý thị trường chứng khoán các nước trong giám sát, phát hiện, xử lý các vi phạm về chứng khoán mang tính xuyên biên giới có liên quan đến thị trường chứng khoán Việt Nam.</p>
<p class="tag">Lưu ý</p>
<p>Ủy ban Chứng khoán Nhà nước <strong>không có quyền quyết định khởi tố hình sự</strong> (thuộc cơ quan điều tra, viện kiểm sát) và không truy thu thuế.</p>
<p class="src">Nguồn: slide 25 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 130)</p>`
  },
  {
    id: "cd9-10-trinh-tu-cuoc-thanh-tra",
    front: `<p class="q">Trình tự, thủ tục một cuộc thanh tra theo Điều 21 Luật Thanh tra 2025 gồm ba giai đoạn nào? Nêu các mốc thời hạn quan trọng.</p>`,
    back: `<p class="tag">Ba giai đoạn (Điều 21)</p>
<p>(1) Chuẩn bị thanh tra; (2) Tiến hành thanh tra trực tiếp; (3) Kết thúc cuộc thanh tra. Luật Thanh tra 2022 có hai trình tự riêng cho thanh tra hành chính và thanh tra chuyên ngành; Luật Thanh tra 2025 chỉ còn một quy định trình tự, thủ tục thanh tra.</p>
<p class="tag">Giai đoạn 1 – Chuẩn bị</p>
<ul>
  <li>Thu thập thông tin để làm rõ sự cần thiết, xác định phạm vi, đối tượng, nội dung, thời kỳ, thời hạn thanh tra; bảo đảm trọng tâm, tránh chồng chéo, trùng lặp (Thủ trưởng cơ quan thanh tra phân công).</li>
  <li>Ban hành quyết định thanh tra; xây dựng và gửi đề cương yêu cầu đối tượng thanh tra báo cáo; thông báo về việc công bố quyết định thanh tra.</li>
</ul>
<p class="tag">Giai đoạn 2 – Tiến hành thanh tra trực tiếp</p>
<ul>
  <li>Công bố quyết định thanh tra chậm nhất 15 ngày kể từ ngày ban hành (trực tiếp hoặc trực tuyến), lập biên bản công bố.</li>
  <li>Thu thập thông tin, tài liệu liên quan; kiểm tra, xác minh, đánh giá việc chấp hành chính sách, pháp luật, nhiệm vụ, quyền hạn của đối tượng thanh tra; kết thúc việc tiến hành, báo cáo người ra quyết định thanh tra và thông báo bằng văn bản cho đối tượng thanh tra.</li>
  <li>Làm việc tại trụ sở, nơi làm việc của đối tượng thanh tra, trụ sở cơ quan thanh tra hoặc nơi tiến hành kiểm tra, xác minh; trong giờ hành chính (ngoài giờ hành chính do Trưởng đoàn thanh tra quyết định sau khi trao đổi với đối tượng thanh tra). Thanh tra trực tuyến, từ xa: thông báo, thống nhất thời gian, phương thức; biên bản ký điện tử, lưu trữ bảo đảm an toàn thông tin.</li>
</ul>
<p class="tag">Giai đoạn 3 – Kết thúc cuộc thanh tra</p>
<ul>
  <li>Báo cáo kết quả thanh tra: không quá 15 ngày kể từ khi kết thúc tiến hành thanh tra trực tiếp (phức tạp không quá 25 ngày).</li>
  <li>Dự thảo kết luận thanh tra: giao xây dựng trong 05 ngày làm việc kể từ nhận báo cáo kết quả; thời gian xây dựng không quá 15 ngày (phức tạp không quá 25 ngày).</li>
  <li>Thẩm định dự thảo kết luận (đối với cơ quan thanh tra chứng khoán thực hiện khi cần thiết); ban hành kết luận trong 15 ngày kể từ nhận dự thảo (một cuộc thanh tra có thể ban hành nhiều kết luận); công khai chậm nhất 10 ngày kể từ ngày ký ban hành — trừ nội dung thuộc bí mật nhà nước hoặc bí mật khác theo quy định của luật.</li>
</ul>
<p class="src">Nguồn: slide 32–40 (bản 05.2026 v3) · Luật Thanh tra 2025 (Điều 21, Điều 26, Điều 28, Điều 33–37) · Nghị định 216/2025/NĐ-CP (Điều 26, Điều 30–32, Điều 35–37)</p>`
  },
  {
    id: "cd9-11-kiem-tra-chuyen-nganh-217",
    front: `<p class="q">Kiểm tra chuyên ngành khác thanh tra như thế nào? Nêu định nghĩa, nguyên tắc, hình thức và trình tự kiểm tra chuyên ngành theo Nghị định 217/2025/NĐ-CP.</p>`,
    back: `<p class="tag">1 · Định nghĩa và mục đích (Điều 3)</p>
<p>Kiểm tra chuyên ngành là việc xem xét, đánh giá, xử lý của cơ quan, người có thẩm quyền đối với việc chấp hành pháp luật chuyên ngành của cơ quan, tổ chức, cá nhân thuộc phạm vi quản lý nhà nước theo ngành, lĩnh vực; nhằm chấn chỉnh, nâng cao ý thức chấp hành pháp luật; phòng ngừa, phát hiện, ngăn chặn và xử lý hoặc kiến nghị xử lý kịp thời hành vi vi phạm.</p>
<p class="tag">2 · Nguyên tắc (Điều 4)</p>
<ul>
  <li>Tuân theo pháp luật, khách quan, kịp thời, chính xác; bảo đảm không chồng chéo, trùng lặp với hoạt động thanh tra, kiểm toán nhà nước và kiểm tra chuyên ngành của cơ quan khác; phối hợp với cơ quan liên quan, không gây cản trở hoạt động bình thường của đối tượng kiểm tra.</li>
  <li>Thẩm quyền xác định theo ngành, lĩnh vực và theo địa bàn, lãnh thổ; ưu tiên kiểm tra trực tuyến, từ xa dựa trên dữ liệu điện tử; miễn kiểm tra thực tế đối với doanh nghiệp, hộ kinh doanh, cá nhân kinh doanh tuân thủ tốt quy định của pháp luật.</li>
  <li>Thẩm quyền: Bộ trưởng, Thủ trưởng cơ quan ngang bộ thuộc phạm vi quản lý nhà nước; người đứng đầu đơn vị thuộc bộ theo phân cấp, ủy quyền; Chủ tịch Ủy ban nhân dân các cấp và người đứng đầu cơ quan chuyên môn thuộc Ủy ban nhân dân cùng cấp trong phạm vi quản lý, phân cấp.</li>
</ul>
<p class="tag">3 · Hình thức (Điều 7) và trình tự (Điều 11–16)</p>
<ul>
  <li>Hình thức: khi có dấu hiệu vi phạm hoặc được cấp trên giao; trường hợp cần thiết theo yêu cầu quản lý nhà nước thì xây dựng kế hoạch kiểm tra chuyên đề trình phê duyệt.</li>
  <li>Trình tự: ban hành quyết định kiểm tra (Điều 11); xây dựng kế hoạch tiến hành (Điều 14); tiến hành kiểm tra — công bố quyết định; thu thập, xem xét, đánh giá thông tin, hồ sơ, tài liệu, sản phẩm, hàng hóa, dịch vụ; lập biên bản kiểm tra, biên bản vi phạm hành chính; xử lý kết quả (tiến hành trực tiếp hoặc trực tuyến, từ xa dựa trên dữ liệu điện tử) (Điều 15); tổ chức thực hiện quyết định xử lý về kiểm tra chuyên ngành (Điều 16).</li>
</ul>
<p class="src">Nguồn: slide 15, 16, 41–44 (bản 05.2026 v3) · Nghị định 217/2025/NĐ-CP (Điều 3, Điều 4, Điều 7, Điều 11, Điều 14–16)</p>`
  },
  {
    id: "cd9-12-nguyen-tac-dieu132",
    front: `<p class="q">Nguyên tắc chung xử lý vi phạm trong lĩnh vực chứng khoán theo khoản 1 Điều 132 Luật Chứng khoán 2019? Ba hình thức xử lý vi phạm?</p>`,
    back: `<p class="tag">1 · Nguyên tắc chung (khoản 1 Điều 132)</p>
<p>Tổ chức, cá nhân có hành vi vi phạm Luật Chứng khoán và quy định khác của pháp luật có liên quan đến hoạt động chứng khoán và thị trường chứng khoán thì <strong>tùy theo tính chất, mức độ vi phạm mà bị xử phạt hành chính hoặc bị truy cứu trách nhiệm hình sự</strong>; nếu gây thiệt hại thì phải bồi thường theo quy định của pháp luật.</p>
<p class="tag">2 · Ba hình thức xử lý vi phạm về chứng khoán</p>
<ul>
  <li>(i) Xử phạt vi phạm hành chính theo nghị định xử phạt trong lĩnh vực chứng khoán và thị trường chứng khoán (Nghị định 156/2020/NĐ-CP được sửa đổi theo Nghị định 128/2021/NĐ-CP, Nghị định 306/2025/NĐ-CP);</li>
  <li>(ii) Truy cứu trách nhiệm hình sự theo Bộ luật Hình sự 2015 (sửa đổi năm 2017, 2025) về 04 tội danh về chứng khoán;</li>
  <li>(iii) Xử lý bằng biện pháp khác: hành vi bị nghiêm cấm tại Điều 12 Luật Chứng khoán ngoài xử phạt hành chính, truy cứu trách nhiệm hình sự còn bị áp dụng biện pháp phòng ngừa, ngăn chặn tại Điều 306 Nghị định 155/2020/NĐ-CP; người hành nghề vi phạm có thể bị tước chứng chỉ hành nghề theo Điều 97 Luật Chứng khoán 2019; công ty bị hủy tư cách công ty đại chúng nếu không thực hiện công bố thông tin trong 02 năm liên tục về báo cáo tài chính năm được kiểm toán hoặc nghị quyết Đại hội đồng cổ đông thường niên…</li>
</ul>
<p class="src">Nguồn: slide 45, 46 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 12, Điều 97, khoản 1 Điều 132) · Nghị định 155/2020/NĐ-CP (Điều 306) · Nghị định 156/2020/NĐ-CP</p>`
  },
  {
    id: "cd9-13-hanh-vi-bi-nghiem-cam-dieu12",
    front: `<p class="q">Liệt kê các hành vi bị nghiêm cấm trong hoạt động về chứng khoán và thị trường chứng khoán theo Điều 12 Luật Chứng khoán 2019.</p>`,
    back: `<ul>
  <li><strong>1.</strong> Trực tiếp hoặc gián tiếp thực hiện hành vi gian lận, lừa đảo, làm giả tài liệu, tạo dựng thông tin sai sự thật hoặc công bố thông tin sai lệch hoặc che giấu thông tin hoặc bỏ sót thông tin cần thiết gây hiểu nhầm nghiêm trọng làm ảnh hưởng đến hoạt động chào bán, niêm yết, giao dịch, kinh doanh, đầu tư chứng khoán, cung cấp dịch vụ về chứng khoán.</li>
  <li><strong>2.</strong> Sử dụng thông tin nội bộ để mua, bán chứng khoán cho chính mình hoặc cho người khác; tiết lộ, cung cấp thông tin nội bộ hoặc tư vấn cho người khác mua, bán chứng khoán trên cơ sở thông tin nội bộ.</li>
  <li><strong>3.</strong> Thực hiện hành vi thao túng thị trường chứng khoán.</li>
  <li><strong>4.</strong> Thực hiện hoạt động kinh doanh chứng khoán, cung cấp dịch vụ về chứng khoán khi chưa được Ủy ban Chứng khoán Nhà nước cấp giấy phép, cấp giấy chứng nhận hoặc chấp thuận.</li>
  <li><strong>5.</strong> Sử dụng tài khoản, tài sản của khách hàng khi không được khách hàng ủy thác hoặc trái quy định của pháp luật hoặc lạm dụng tín nhiệm để chiếm đoạt tài sản của khách hàng.</li>
  <li><strong>6.</strong> Cho người khác mượn tài khoản để giao dịch chứng khoán, đứng tên sở hữu chứng khoán hộ người khác dẫn đến hành vi thao túng giá chứng khoán.</li>
  <li><strong>7.</strong> Tổ chức thị trường giao dịch chứng khoán trái quy định của Luật Chứng khoán.</li>
</ul>
<p class="tag">Hệ quả</p>
<p>Ngoài xử phạt hành chính hoặc truy cứu trách nhiệm hình sự, người thực hiện hành vi bị nghiêm cấm còn bị áp dụng biện pháp phòng ngừa, ngăn chặn theo Điều 306 Nghị định 155/2020/NĐ-CP.</p>
<p class="src">Nguồn: slide 29, 30 (Chuyên đề 1) · slide 46 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 12) · Nghị định 155/2020/NĐ-CP (Điều 306)</p>`
  },
  {
    id: "cd9-14-nguyen-tac-xlvphc",
    front: `<p class="q">Vi phạm hành chính và xử phạt vi phạm hành chính được định nghĩa thế nào? Nêu các nguyên tắc xử lý vi phạm hành chính.</p>`,
    back: `<p class="tag">1 · Định nghĩa (Điều 2 Luật Xử lý vi phạm hành chính)</p>
<ul>
  <li>Vi phạm hành chính là hành vi có lỗi do cá nhân, tổ chức thực hiện, vi phạm quy định của pháp luật về quản lý nhà nước mà không phải là tội phạm và theo quy định của pháp luật phải bị xử phạt vi phạm hành chính.</li>
  <li>Xử phạt vi phạm hành chính là việc người có thẩm quyền xử phạt áp dụng hình thức xử phạt, biện pháp khắc phục hậu quả đối với cá nhân, tổ chức thực hiện hành vi vi phạm hành chính.</li>
</ul>
<p class="tag">2 · Nguyên tắc xử lý (khoản 1 Điều 3)</p>
<ul>
  <li>Mọi vi phạm hành chính phải được phát hiện, ngăn chặn kịp thời, xử lý nghiêm minh, mọi hậu quả do vi phạm hành chính gây ra phải được khắc phục.</li>
  <li>Xử phạt được tiến hành nhanh chóng, công khai, khách quan, đúng thẩm quyền, bảo đảm công bằng; căn cứ vào tính chất, mức độ, hậu quả vi phạm, đối tượng vi phạm và tình tiết giảm nhẹ, tình tiết tăng nặng.</li>
  <li><strong>Chỉ xử phạt khi có hành vi vi phạm hành chính do pháp luật quy định. Một hành vi vi phạm hành chính chỉ bị xử phạt một lần.</strong> Nhiều người cùng thực hiện một hành vi vi phạm hành chính thì mỗi người vi phạm đều bị xử phạt về hành vi đó. Một người thực hiện nhiều hành vi vi phạm hành chính hoặc vi phạm hành chính nhiều lần thì bị xử phạt về từng hành vi vi phạm, trừ trường hợp hành vi vi phạm hành chính nhiều lần được Chính phủ quy định là tình tiết tăng nặng.</li>
  <li><strong>Người có thẩm quyền xử phạt có trách nhiệm chứng minh vi phạm hành chính.</strong> Cá nhân, tổ chức bị xử phạt có quyền tự mình hoặc thông qua người đại diện hợp pháp chứng minh mình không vi phạm hành chính.</li>
  <li>Đối với cùng một hành vi vi phạm hành chính, mức phạt tiền đối với <strong>tổ chức bằng 02 lần</strong> mức phạt tiền đối với cá nhân.</li>
</ul>
<p class="src">Nguồn: slide 47–49 (bản 05.2026 v3) · Luật Xử lý vi phạm hành chính (Điều 2, khoản 1 Điều 3)</p>`
  },
  {
    id: "cd9-15-hinh-thuc-xu-phat-khac-phuc",
    front: `<p class="q">Đối tượng bị xử phạt vi phạm hành chính trong lĩnh vực chứng khoán bị áp dụng hình thức xử phạt nào? Hình thức xử phạt chính, xử phạt bổ sung và biện pháp khắc phục hậu quả khác nhau thế nào?</p>`,
    back: `<p class="tag">1 · Cấu trúc chế tài</p>
<ul>
  <li>(1) Hình thức xử phạt chính: luôn có trong chế tài xử phạt.</li>
  <li>(2) Hình thức xử phạt bổ sung: áp dụng nếu chế tài xử phạt có quy định.</li>
  <li>(3) Biện pháp khắc phục hậu quả: áp dụng nếu chế tài xử phạt có quy định.</li>
</ul>
<p class="tag">2 · Hình thức xử phạt chính (Nghị định 156/2020/NĐ-CP, sửa đổi bởi Nghị định 128/2021/NĐ-CP, Nghị định 306/2025/NĐ-CP)</p>
<ul>
  <li>Cảnh cáo; phạt tiền;</li>
  <li>Đình chỉ hoạt động giao dịch chứng khoán có thời hạn từ 01 tháng đến 24 tháng;</li>
  <li>Tước quyền sử dụng giấy chứng nhận đăng ký hoạt động văn phòng đại diện, chứng chỉ hành nghề chứng khoán có thời hạn từ 01 tháng đến 24 tháng.</li>
</ul>
<p class="tag">3 · Hình thức xử phạt bổ sung</p>
<ul>
  <li>Đình chỉ hoạt động chào mua công khai; hoạt động kinh doanh, dịch vụ chứng khoán, hoạt động giao dịch chứng khoán có thời hạn từ 01 tháng đến 24 tháng;</li>
  <li>Tước quyền sử dụng giấy chứng nhận đăng ký hoạt động văn phòng đại diện, chứng chỉ hành nghề chứng khoán có thời hạn từ 01 tháng đến 24 tháng (trong trường hợp không áp dụng là hình thức xử phạt chính);</li>
  <li>Tịch thu tang vật vi phạm hành chính, phương tiện được sử dụng để vi phạm hành chính trong lĩnh vực chứng khoán.</li>
</ul>
<p class="tag">4 · Biện pháp khắc phục hậu quả (tiêu biểu)</p>
<p>Buộc thu hồi chứng khoán đã chào bán, phát hành và hoàn trả tiền cho nhà đầu tư; buộc hoàn trả chứng khoán, tiền thuộc sở hữu của khách hàng; buộc công bố báo cáo sử dụng vốn được kiểm toán xác nhận tại cuộc họp Đại hội đồng cổ đông gần nhất hoặc công bố thuyết minh chi tiết việc sử dụng vốn trong báo cáo tài chính năm được kiểm toán xác nhận; buộc cung cấp thông tin chính xác; buộc hủy bỏ thông tin, cải chính thông tin; buộc nộp lại số lợi bất hợp pháp hoặc khoản thu trái pháp luật có được do thực hiện hành vi vi phạm; buộc chào mua công khai theo phương án đã đăng ký; buộc dừng hoạt động kinh doanh chứng khoán hoặc cung cấp dịch vụ chứng khoán, dịch vụ tài chính khác; buộc dừng thực hiện hoạt động bảo lãnh phát hành chứng khoán ra công chúng…</p>
<p class="src">Nguồn: slide 50–52 (bản 05.2026 v3) · Nghị định 156/2020/NĐ-CP (sửa đổi theo Nghị định 128/2021/NĐ-CP, Nghị định 306/2025/NĐ-CP)</p>`
  },
  {
    id: "cd9-16-muc-phat-toi-da-dieu132",
    front: `<p class="q">Mức phạt tiền tối đa trong lĩnh vực chứng khoán là bao nhiêu? Cho ví dụ khung phạt về công bố thông tin tại Điều 42 Nghị định 156/2020/NĐ-CP (sửa bởi Nghị định 306/2025/NĐ-CP).</p>`,
    back: `<p class="tag">1 · Mức phạt tiền tối đa (Điều 132 Luật Chứng khoán 2019)</p>
<ul>
  <li><strong>Hành vi thao túng, sử dụng thông tin nội bộ:</strong> phạt tối đa 10 lần khoản thu trái pháp luật đối với tổ chức (cá nhân bằng một phần hai của tổ chức, tức tối đa 05 lần).</li>
  <li><strong>Hành vi vi phạm khác:</strong> phạt tối đa 03 tỷ đồng đối với tổ chức (01,5 tỷ đồng đối với cá nhân).</li>
  <li>Mức tối đa là cơ sở để xây dựng các khung phạt tiền từ thấp đến tối đa trong nghị định xử phạt vi phạm hành chính về chứng khoán.</li>
</ul>
<p class="tag">2 · Ví dụ Điều 42 – vi phạm quy định về công bố thông tin</p>
<ul>
  <li>Phạt cảnh cáo: không đăng ký, đăng ký lại người công bố thông tin hoặc người được ủy quyền công bố thông tin hoặc không ban hành quy chế về công bố thông tin; không thông báo với Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán về địa chỉ trang thông tin điện tử.</li>
  <li>Phạt tiền từ 30.000.000 đồng đến 50.000.000 đồng: không tuân thủ đầy đủ phương tiện, hình thức, ngôn ngữ công bố thông tin; không lưu giữ thông tin công bố.</li>
  <li>Phạt tiền từ 50.000.000 đồng đến 70.000.000 đồng: công bố thông tin không đầy đủ nội dung; công bố thông tin cá nhân của chủ thể khi chưa được đồng ý; <strong>chậm công bố thông tin dưới 15 ngày</strong> so với quy định hoặc yêu cầu của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán.</li>
  <li>Phạt tiền từ 70.000.000 đồng đến 100.000.000 đồng: chậm công bố thông tin từ 15 ngày trở lên; không xác nhận, đính chính thông tin hoặc xác nhận, đính chính không đúng thời hạn.</li>
  <li>Phạt tiền từ 100.000.000 đồng đến 200.000.000 đồng: công bố thông tin sai lệch. Biện pháp khắc phục hậu quả: buộc cải chính thông tin.</li>
  <li>Phạt tiền từ 200.000.000 đồng đến 300.000.000 đồng: tạo dựng thông tin sai sự thật hoặc che giấu thông tin trong hoạt động chứng khoán (khoản 1 Điều 12 Luật Chứng khoán). Hình thức xử phạt bổ sung: đình chỉ hoạt động kinh doanh, dịch vụ chứng khoán, hoạt động văn phòng đại diện, hoạt động lưu ký, hoạt động bù trừ và thanh toán chứng khoán, hoạt động giao dịch chứng khoán có thời hạn từ 01 tháng đến 03 tháng. Biện pháp khắc phục hậu quả: buộc cải chính thông tin.</li>
</ul>
<p class="src">Nguồn: slide 53, 57 (bản 05.2026 v3) · Luật Chứng khoán 2019 (Điều 12, Điều 132) · Nghị định 156/2020/NĐ-CP (Điều 42, sửa đổi bởi Nghị định 306/2025/NĐ-CP)</p>`
  },
  {
    id: "cd9-17-tham-quyen-xp-theo-nd306",
    front: `<p class="q">Thẩm quyền xử phạt vi phạm hành chính trong lĩnh vực chứng khoán theo Nghị định 306/2025/NĐ-CP phân theo chức danh như thế nào? Chức danh nào mới được bổ sung so với Nghị định 156/2020/NĐ-CP?</p>`,
    back: `<ul>
  <li><strong>Chủ tịch Ủy ban Chứng khoán Nhà nước; Chủ tịch Ủy ban nhân dân cấp tỉnh:</strong> phạt tiền đến mức phạt tiền tối đa trong lĩnh vực chứng khoán; áp dụng các hình thức xử phạt chính, xử phạt bổ sung, biện pháp khắc phục hậu quả quy định tại nghị định.</li>
  <li><strong>Giám đốc Sở Tài chính; Chánh Thanh tra Chứng khoán Nhà nước; Trưởng đoàn kiểm tra do Chủ tịch Ủy ban Chứng khoán Nhà nước thành lập:</strong> cảnh cáo; phạt tiền tối đa đến <strong>2.400.000.000 đồng đối với tổ chức</strong> và 1.200.000.000 đồng đối với cá nhân; đình chỉ hoạt động giao dịch chứng khoán có thời hạn; tước quyền sử dụng giấy chứng nhận đăng ký hoạt động văn phòng đại diện, chứng chỉ hành nghề chứng khoán có thời hạn; áp dụng hình thức xử phạt bổ sung và biện pháp khắc phục hậu quả.</li>
  <li><strong>Trưởng đoàn thanh tra Thanh tra Chứng khoán Nhà nước:</strong> cảnh cáo; phạt tiền tối đa đến <strong>1.500.000.000 đồng đối với tổ chức</strong> và 750.000.000 đồng đối với cá nhân; tịch thu tang vật vi phạm hành chính, phương tiện được sử dụng để vi phạm hành chính trong lĩnh vực chứng khoán; áp dụng biện pháp khắc phục hậu quả (không đình chỉ giao dịch, không tước quyền sử dụng giấy chứng nhận như Chánh Thanh tra).</li>
</ul>
<p class="tag">Lưu ý (Nghị định 306/2025/NĐ-CP từ ngày 09/01/2026)</p>
<p>Giám đốc Sở Tài chính và Trưởng đoàn kiểm tra do Chủ tịch Ủy ban Chứng khoán Nhà nước thành lập là chức danh mới được bổ sung thẩm quyền như Chánh Thanh tra; mức phạt tiền của Chánh Thanh tra được nâng từ 100.000.000 đồng (tổ chức) theo Nghị định 156/2020/NĐ-CP gốc lên 80% mức phạt tiền tối đa trong lĩnh vực chứng khoán (2,4 tỷ đồng).</p>
<p class="src">Nguồn: slide 56 (bản 05.2026 v3); slide 54, 55 (bản 10.2026) · Nghị định 156/2020/NĐ-CP (Điều 4, sửa đổi bởi Nghị định 128/2021/NĐ-CP, Nghị định 306/2025/NĐ-CP)</p>`
  },
  {
    id: "cd9-18-truy-cuu-tnhs-209-212",
    front: `<p class="q">Bộ luật Hình sự quy định những tội phạm nào trong lĩnh vực chứng khoán? Ai chịu trách nhiệm hình sự, hình phạt áp dụng và thời hiệu truy cứu trách nhiệm hình sự?</p>`,
    back: `<p class="tag">1 · Bốn tội danh về chứng khoán (Bộ luật Hình sự 2015, sửa đổi năm 2017, 2025)</p>
<ul>
  <li><strong>Điều 209:</strong> tội cố ý công bố thông tin sai lệch hoặc che giấu thông tin trong hoạt động chứng khoán;</li>
  <li><strong>Điều 210:</strong> tội sử dụng thông tin nội bộ để mua bán chứng khoán;</li>
  <li><strong>Điều 211:</strong> tội thao túng thị trường chứng khoán;</li>
  <li><strong>Điều 212:</strong> tội làm giả tài liệu trong hồ sơ chào bán, niêm yết chứng khoán.</li>
</ul>
<p class="tag">2 · Chủ thể và hình phạt</p>
<ul>
  <li>Chủ thể: cá nhân phạm tội; <strong>pháp nhân thương mại phạm tội</strong> đối với Điều 209, Điều 210, Điều 211 (điểm mới của Bộ luật Hình sự 2015).</li>
  <li>Cá nhân: phạt tiền tối đa 05 tỷ đồng (Điều 210, Điều 212), tối đa 04 tỷ đồng (Điều 211), tối đa 02 tỷ đồng (Điều 209); tù có thời hạn tối đa 05 năm (Điều 209), tối đa 07 năm đối với ba tội danh còn lại; cải tạo không giam giữ (chỉ Điều 209). Hình phạt bổ sung: cấm đảm nhiệm chức vụ, cấm hành nghề hoặc làm công việc nhất định từ 01 năm đến 05 năm; phạt tiền khi không áp dụng là hình phạt chính; trục xuất người nước ngoài.</li>
  <li>Pháp nhân thương mại: phạt tiền tối đa 10 tỷ đồng (Điều 210, Điều 211), tối đa 05 tỷ đồng (Điều 209); đình chỉ hoạt động có thời hạn; đình chỉ hoạt động vĩnh viễn (tội thao túng thị trường chứng khoán). Hình phạt bổ sung: cấm kinh doanh, cấm hoạt động trong một số lĩnh vực nhất định; cấm huy động vốn từ 01 năm đến 03 năm.</li>
</ul>
<p class="tag">3 · Thời hiệu truy cứu trách nhiệm hình sự</p>
<p>Thời hạn truy cứu trách nhiệm hình sự đối với các tội phạm trong lĩnh vực chứng khoán là <strong>10 năm</strong>, tính từ ngày tội phạm được thực hiện. Nếu trong thời hạn này người phạm tội lại phạm tội mới mà Bộ luật Hình sự quy định mức cao nhất của khung hình phạt đối với tội ấy trên 01 năm tù thì thời hiệu đối với tội cũ tính lại từ ngày thực hiện hành vi phạm tội mới; nếu cố tình trốn tránh và đã có quyết định truy nã thì thời hiệu tính lại kể từ khi ra đầu thú hoặc bị bắt giữ.</p>
<p class="src">Nguồn: slide 17–21 (bản 2022, chị Bình); slide 46 (bản 05.2026 v3) · Bộ luật Hình sự 2015 (Điều 209–212, Điều 27)</p>`
  },
  {
    id: "cd9-19-thoi-hieu-xlvphc-2nam",
    front: `<p class="q">Thời hiệu xử phạt vi phạm hành chính trong lĩnh vực chứng khoán là bao lâu, tính từ thời điểm nào? Phân biệt với thời hiệu truy cứu trách nhiệm hình sự.</p>`,
    back: `<ul>
  <li><strong>Thời hiệu xử phạt vi phạm hành chính là 02 năm</strong> kể từ ngày hành vi vi phạm hành chính được thực hiện (khoản 1 Điều 6 Luật Xử lý vi phạm hành chính).</li>
  <li>Đối với vi phạm hành chính đang được thực hiện thì thời hiệu được tính từ <strong>thời điểm chấm dứt hành vi vi phạm</strong>.</li>
  <li>Hết thời hiệu thì người có thẩm quyền không ban hành quyết định xử phạt đối với hành vi đó. Đây là mốc để phân biệt: xử phạt vi phạm hành chính 02 năm (Luật Xử lý vi phạm hành chính), truy cứu trách nhiệm hình sự về chứng khoán 10 năm (Bộ luật Hình sự), khiếu nại hành chính 90 ngày (Luật Khiếu nại).</li>
</ul>
<p class="src">Nguồn: slide 46, 53 (bản 05.2026 v3) · Luật Xử lý vi phạm hành chính (Điều 6) · Luật Chứng khoán 2019 (Điều 132) · Bộ luật Hình sự 2015 (Điều 209–212)</p>`
  },
  {
    id: "cd10-01-tranh-chap-khai-niem",
    front: `<p class="q">Tranh chấp trên thị trường chứng khoán là gì? Nêu đặc trưng về chủ thể, đối tượng, giá trị và vai trò của pháp luật về giải quyết tranh chấp.</p>`,
    back: `<p class="tag">1 · Khái niệm</p>
<p>Tranh chấp trong hoạt động kinh doanh, dịch vụ chứng khoán là những xung đột về quyền và lợi ích phát sinh giữa các chủ thể khi tham gia thị trường chứng khoán.</p>
<p class="tag">2 · Ba đặc trưng cơ bản</p>
<ul>
  <li>Về chủ thể: các tổ chức, cá nhân tham gia thị trường chứng khoán (nhà đầu tư, tổ chức kinh doanh chứng khoán, tổ chức phát hành, tổ chức trung gian khác).</li>
  <li>Về đối tượng: quyền và lợi ích hợp pháp mà các chủ thể có được khi tham gia thị trường chứng khoán.</li>
  <li>Về giá trị: phụ thuộc vào thông tin thị trường, tâm lý nhà đầu tư, tình hình kinh tế trong và ngoài nước…; nhất là giá chứng khoán luôn thay đổi nên rất khó và phức tạp xác định.</li>
</ul>
<p class="tag">3 · Vai trò của pháp luật về giải quyết tranh chấp</p>
<ul>
  <li>Nâng cao hiệu lực của quản lý nhà nước về thị trường chứng khoán;</li>
  <li>Bảo đảm sự tuân thủ nghiêm pháp luật về chứng khoán và thị trường chứng khoán.</li>
</ul>
<p class="src">Nguồn: slide 23, 24, 26 (bản 2022, chị Bình) · Luật Chứng khoán 2019 (Điều 133)</p>`
  },
  {
    id: "cd10-02-co-che-dieu133",
    front: `<p class="q">Quyền, lợi ích hợp pháp bị xâm phạm hoặc phát sinh tranh chấp trong hoạt động chứng khoán tại Việt Nam được bảo vệ, giải quyết bằng những cơ chế nào theo Điều 133 Luật Chứng khoán 2019?</p>`,
    back: `<p class="tag">Bốn cơ chế (khoản 1 Điều 133)</p>
<p>Trường hợp quyền, lợi ích hợp pháp của tổ chức, cá nhân bị xâm phạm hoặc có tranh chấp phát sinh trong hoạt động chứng khoán và thị trường chứng khoán tại Việt Nam thì việc bảo vệ quyền, lợi ích hợp pháp hoặc giải quyết tranh chấp được thực hiện thông qua:</p>
<ul>
  <li><strong>(1) Thương lượng;</strong></li>
  <li><strong>(2) Hòa giải;</strong></li>
  <li><strong>(3) Yêu cầu Trọng tài;</strong></li>
  <li><strong>(4) Tòa án Việt Nam</strong> giải quyết theo quy định của pháp luật.</li>
</ul>
<p class="tag">Lưu ý áp dụng</p>
<ul>
  <li>Cơ sở pháp lý của giải quyết tranh chấp: Luật Chứng khoán, Bộ luật Tố tụng dân sự, pháp luật trọng tài thương mại…</li>
  <li>Thẩm quyền, thủ tục để bảo vệ quyền, lợi ích hợp pháp hoặc giải quyết tranh chấp được thực hiện theo quy định của pháp luật (khoản 3 Điều 133).</li>
  <li>Các loại tranh chấp thường gặp: giữa nhà đầu tư và tổ chức có liên quan; giữa tổ chức phát hành và các tổ chức khác; tranh chấp hợp đồng, thỏa thuận liên quan đến công ty đại chúng, công ty chứng khoán…</li>
</ul>
<p class="src">Nguồn: slide 58 (bản 05.2026 v3); slide 25, 26 (bản 2022, chị Bình) · Luật Chứng khoán 2019 (khoản 1, khoản 3 Điều 133)</p>`
  },
  {
    id: "cd10-03-boi-thuong-hop-dong-ngoai-hd",
    front: `<p class="q">Căn cứ bồi thường thiệt hại trên thị trường chứng khoán theo Điều 133 Luật Chứng khoán 2019? Phân biệt bồi thường theo hợp đồng và bồi thường ngoài hợp đồng.</p>`,
    back: `<p class="tag">1 · Căn cứ tại Luật Chứng khoán (khoản 2 Điều 133, khoản 1 Điều 132)</p>
<p>Chủ thể xâm phạm quyền, lợi ích hợp pháp của tổ chức, cá nhân trong hoạt động về chứng khoán và thị trường chứng khoán mà gây thiệt hại thì <strong>phải bồi thường, thực hiện các trách nhiệm dân sự khác theo thỏa thuận, theo quy định của Bộ luật Dân sự và quy định khác của pháp luật có liên quan</strong>.</p>
<p class="tag">2 · Hai loại trách nhiệm bồi thường</p>
<ul>
  <li><strong>Bồi thường thiệt hại theo hợp đồng:</strong> trách nhiệm bồi thường do không thực hiện hoặc thực hiện không đúng, không đầy đủ các quy định trong hợp đồng đã ký kết giữa các bên làm phát sinh thiệt hại (ví dụ hợp đồng môi giới, hợp đồng cung cấp dịch vụ của công ty chứng khoán…).</li>
  <li><strong>Bồi thường thiệt hại ngoài hợp đồng:</strong> trách nhiệm dân sự do gây thiệt hại; dù các bên không có hợp đồng giao kết nhưng đã xảy ra thiệt hại và có căn cứ làm phát sinh nghĩa vụ bồi thường thiệt hại ngoài hợp đồng.</li>
</ul>
<p class="src">Nguồn: slide 3, 31, 32 (bản 2022, chị Bình); slide 45, 58 (bản 05.2026 v3) · Luật Chứng khoán 2019 (khoản 1 Điều 132, khoản 2 Điều 133) · Bộ luật Dân sự 2015</p>`
  },
  {
    id: "cd10-04-can-cu-phat-sinh-584-585",
    front: `<p class="q">Theo Bộ luật Dân sự 2015, trách nhiệm bồi thường thiệt hại ngoài hợp đồng phát sinh khi nào (Điều 584), và bên bị thiệt hại góp lỗi thì mức bồi thường được xác định ra sao (Điều 585)?</p>`,
    back: `<p class="tag">1 · Căn cứ phát sinh (Điều 584)</p>
<ul>
  <li>Khoản 1 Điều 584: người nào có hành vi xâm phạm tính mạng, sức khỏe, danh dự, nhân phẩm, uy tín, tài sản, quyền, lợi ích hợp pháp khác của người khác mà gây thiệt hại thì phải bồi thường, trừ trường hợp Bộ luật Dân sự hoặc luật khác có liên quan quy định khác.</li>
  <li>Khoản 2 Điều 584: người gây thiệt hại không phải chịu trách nhiệm bồi thường trong trường hợp thiệt hại phát sinh do sự kiện bất khả kháng hoặc hoàn toàn do lỗi của bên bị thiệt hại, trừ trường hợp có thỏa thuận khác hoặc luật có quy định khác.</li>
</ul>
<p class="tag">2 · Nguyên tắc khi các bên cùng có lỗi (Điều 585)</p>
<ul>
  <li>Khoản 1 Điều 585: thiệt hại thực tế phải được bồi thường toàn bộ và kịp thời; các bên có thể thỏa thuận hình thức, mức, phương thức bồi thường bằng tiền, hiện vật hoặc công việc, một lần hoặc nhiều lần.</li>
  <li>Khoản 2 Điều 585: người chịu trách nhiệm bồi thường có thể được giảm mức bồi thường nếu không có lỗi hoặc chỉ có lỗi vô ý và thiệt hại quá lớn so với khả năng kinh tế của mình.</li>
  <li>Khoản 4 Điều 585: nếu bên bị thiệt hại cũng có lỗi trong việc gây thiệt hại thì không được bồi thường phần thiệt hại do lỗi của mình gây ra.</li>
</ul>
<p class="tag">3 · Các yếu tố cần xác định</p>
<ul>
  <li>Hành vi xâm phạm quyền, lợi ích hợp pháp; thiệt hại thực tế; quan hệ nhân quả giữa hành vi và thiệt hại; lỗi của người gây thiệt hại, trừ trường hợp pháp luật quy định không cần có lỗi.</li>
</ul>
<p class="src">Nguồn: slide 32 (bản 2022, chị Bình) · Bộ luật Dân sự 2015 (Điều 584, Điều 585) · Luật Chứng khoán 2019 (khoản 2 Điều 133)</p>`
  },
  {
    id: "cd10-05-xac-dinh-thiet-hai-589",
    front: `<p class="q">Thiệt hại do xâm phạm tài sản được xác định gồm những khoản nào theo Điều 589 Bộ luật Dân sự 2015? Áp dụng trên thị trường chứng khoán có khó khăn gì?</p>`,
    back: `<p class="tag">Các khoản thiệt hại do xâm phạm tài sản (Điều 589)</p>
<ul>
  <li>Tài sản bị hủy hoại hoặc hư hỏng;</li>
  <li>Lợi ích gắn liền với việc sử dụng, khai thác tài sản bị mất hoặc giảm sút;</li>
  <li>Chi phí hợp lý để ngăn chặn, hạn chế và khắc phục thiệt hại;</li>
  <li>Thiệt hại khác do luật quy định.</li>
</ul>
<p class="tag">Áp dụng trên thị trường chứng khoán</p>
<p>Thiệt hại phải được chứng minh là thực tế, có quan hệ nhân quả với hành vi xâm phạm và được lượng hóa theo khoản tổn thất tài sản, lợi ích bị mất hoặc giảm sút và chi phí hợp lý liên quan. Không được suy ra rằng mọi khoản giảm giá chứng khoán sau một sự kiện đều là thiệt hại do hành vi đó gây ra.</p>
<p class="src">Nguồn: slide 23 (bản 2022, chị Bình) · Bộ luật Dân sự 2015 (Điều 589) · Luật Chứng khoán 2019 (khoản 2 Điều 133)</p>`
  },
  {
    id: "cd10-06-chung-minh-boi-thuong",
    front: `<p class="q">Ai có nghĩa vụ chứng minh trong yêu cầu bồi thường thiệt hại trên thị trường chứng khoán? Đương sự cần chứng minh gì và đâu là các ngoại lệ tại Điều 91 Bộ luật Tố tụng dân sự?</p>`,
    back: `<p class="tag">1 · Trong vụ việc dân sự về bồi thường thiệt hại</p>
<ul>
  <li>Đương sự yêu cầu Tòa án bảo vệ quyền và lợi ích hợp pháp của mình phải thu thập, cung cấp, giao nộp chứng cứ để chứng minh yêu cầu có căn cứ và hợp pháp (khoản 1 Điều 91 Bộ luật Tố tụng dân sự 2015); nếu không đưa ra đủ chứng cứ, Tòa án giải quyết theo chứng cứ có trong hồ sơ vụ việc.</li>
  <li>Trong yêu cầu bồi thường, cần chứng minh quyền, lợi ích bị xâm phạm; hành vi xâm phạm; thiệt hại thực tế và mức thiệt hại; quan hệ nhân quả; và lỗi nếu pháp luật yêu cầu.</li>
  <li><strong>Ngoại lệ quan trọng:</strong> người tiêu dùng khởi kiện không có nghĩa vụ chứng minh lỗi của tổ chức, cá nhân kinh doanh hàng hóa, dịch vụ; người sử dụng lao động phải cung cấp chứng cứ do mình quản lý, lưu giữ khi người lao động không thể cung cấp vì lý do đó; luật khác có thể quy định khác (điểm a–c khoản 1 Điều 91).</li>
  <li>Người phản đối yêu cầu của bên kia cũng phải thu thập, cung cấp chứng cứ chứng minh cho sự phản đối đó (khoản 2 Điều 91).</li>
</ul>
<p class="tag">2 · Ngược lại trong xử phạt vi phạm hành chính</p>
<ul>
  <li><strong>Người có thẩm quyền xử phạt có trách nhiệm chứng minh vi phạm hành chính.</strong> Cá nhân, tổ chức bị xử phạt có quyền tự mình hoặc thông qua người đại diện hợp pháp chứng minh mình không vi phạm hành chính (nguyên tắc tại khoản 1 Điều 3 Luật Xử lý vi phạm hành chính).</li>
  <li>Không diễn đạt thành “Ủy ban Chứng khoán Nhà nước luôn là bên chứng minh” trong mọi vụ án: Điều 91 quy định nghĩa vụ chứng minh của các đương sự trong tố tụng dân sự, còn chủ thể xử phạt tùy thẩm quyền luật định.</li>
</ul>
<p class="src">Nguồn: slide 49 (bản 05.2026 v3) · Bộ luật Tố tụng dân sự 2015 (Điều 91) · Bộ luật Dân sự 2015 (Điều 584, Điều 589) · Luật Xử lý vi phạm hành chính (khoản 1 Điều 3)</p>`
  },
  {
    id: "cd10-07-khieu-nai-hanh-chinh",
    front: `<p class="q">Khiếu nại hành chính là gì? Quyết định hành chính, hành vi hành chính và giải quyết khiếu nại được hiểu thế nào theo Luật Khiếu nại?</p>`,
    back: `<p class="tag">1 · Khiếu nại (khoản 1 Điều 2 Luật Khiếu nại)</p>
<p>Là việc cơ quan, tổ chức, cá nhân theo thủ tục do Luật Khiếu nại quy định đề nghị cơ quan, tổ chức, cá nhân có thẩm quyền <strong>xem xét lại quyết định hành chính, hành vi hành chính</strong> của cơ quan hành chính nhà nước, của người có thẩm quyền trong cơ quan hành chính nhà nước hoặc <strong>quyết định kỷ luật cán bộ, công chức</strong> khi có căn cứ cho rằng quyết định hoặc hành vi đó là trái pháp luật, xâm phạm quyền, lợi ích hợp pháp của mình.</p>
<p class="tag">2 · Các khái niệm liên quan</p>
<ul>
  <li>Quyết định hành chính (khoản 8 Điều 2): văn bản do cơ quan hành chính nhà nước hoặc người có thẩm quyền trong cơ quan hành chính nhà nước ban hành để quyết định về một vấn đề cụ thể trong hoạt động quản lý hành chính nhà nước, được áp dụng một lần đối với một hoặc một số đối tượng cụ thể.</li>
  <li>Hành vi hành chính (khoản 9 Điều 2): hành vi của cơ quan hành chính nhà nước, của người có thẩm quyền thực hiện hoặc không thực hiện nhiệm vụ, công vụ theo quy định của pháp luật.</li>
  <li>Giải quyết khiếu nại (khoản 11 Điều 2): việc thụ lý, xác minh, kết luận và ra quyết định giải quyết khiếu nại.</li>
</ul>
<p class="tag">3 · Trong lĩnh vực chứng khoán</p>
<p>Đối tượng khiếu nại là quyết định hành chính, hành vi hành chính của cơ quan quản lý nhà nước về chứng khoán (ví dụ của Ủy ban Chứng khoán Nhà nước, Bộ Tài chính) xâm phạm quyền, lợi ích hợp pháp của tổ chức, cá nhân — phân biệt với khiếu nại của khách hàng đối với công ty chứng khoán, công ty quản lý quỹ.</p>
<p class="src">Nguồn: slide 60 (bản 05.2026 v3); slide 60, 61 (bản 10.2026) · Luật Khiếu nại 2011 (Điều 2)</p>`
  },
  {
    id: "cd10-08-hinh-thuc-don-khieu-nai",
    front: `<p class="q">Khiếu nại hành chính được thực hiện bằng hình thức nào? Đơn khiếu nại phải có nội dung gì? Rút khiếu nại thực hiện như thế nào (Điều 8, Điều 10 Luật Khiếu nại)?</p>`,
    back: `<p class="tag">1 · Hình thức (Điều 8)</p>
<p>Việc khiếu nại được thực hiện bằng <strong>đơn khiếu nại hoặc khiếu nại trực tiếp</strong>.</p>
<p class="tag">2 · Nội dung đơn khiếu nại</p>
<ul>
  <li>Phải ghi rõ ngày, tháng, năm khiếu nại; tên, địa chỉ của người khiếu nại; tên, địa chỉ của cơ quan, tổ chức, cá nhân bị khiếu nại; nội dung, lý do khiếu nại; tài liệu liên quan đến nội dung khiếu nại và yêu cầu giải quyết của người khiếu nại.</li>
  <li>Người đại diện phải có giấy tờ chứng minh việc đại diện hợp pháp. Nhiều người cùng khiếu nại về một nội dung thì việc cử người đại diện thực hiện theo Luật Tiếp công dân (khoản 5 Điều 8, đã sửa đổi bởi Luật 136/2025/QH15).</li>
  <li>Khiếu nại trực tiếp: người tiếp nhận ghi việc khiếu nại bằng văn bản, ghi rõ nội dung theo luật định; trường hợp nhiều người cùng khiếu nại thì cơ quan có thẩm quyền hướng dẫn cử đại diện theo quy định hiện hành.</li>
</ul>
<p class="tag">3 · Rút khiếu nại (Điều 10)</p>
<ul>
  <li>Người khiếu nại có thể rút toàn bộ hoặc một phần tại bất cứ thời điểm nào trong quá trình khiếu nại, bằng đơn hoặc biên bản ghi nhận ý kiến khi làm việc với người giải quyết hoặc người xác minh.</li>
  <li>Đơn rút khiếu nại hoặc biên bản phải có chữ ký hoặc điểm chỉ của người khiếu nại và gửi người có thẩm quyền. Nội dung đã rút không được xem xét, giải quyết lại, trừ trường hợp có căn cứ xác định việc rút là do bị ép buộc hoặc đe dọa (Luật 136/2025/QH15).</li>
</ul>
<p class="src">Nguồn: slide 61, 62 (bản 05.2026 v3) · Luật Khiếu nại 2011 (Điều 8, Điều 10), đã sửa đổi bởi Luật 136/2025/QH15 (hiệu lực 01/07/2026)</p>`
  },
  {
    id: "cd10-09-thoi-hieu-khieu-nai-90ngay",
    front: `<p class="q">Thời hiệu khiếu nại hành chính là bao lâu? Trường hợp nào khiếu nại không được thụ lý theo Điều 9, Điều 11 Luật Khiếu nại hiện hành?</p>`,
    back: `<p class="tag">1 · Thời hiệu khiếu nại (Điều 9)</p>
<ul>
  <li><strong>90 ngày</strong>, kể từ ngày nhận được quyết định hành chính hoặc biết được quyết định hành chính, hành vi hành chính.</li>
  <li>Nếu không thực hiện được quyền khiếu nại đúng thời hiệu vì ốm đau, thiên tai, địch họa, đi công tác, học tập ở nơi xa hoặc vì trở ngại khách quan khác thì thời gian có trở ngại đó không tính vào thời hiệu.</li>
</ul>
<p class="tag">2 · Các trường hợp không thụ lý (Điều 11)</p>
<ul>
  <li>Quyết định hành chính, hành vi hành chính mang tính nội bộ của cơ quan nhà nước; quyết định, hành vi chứa đựng quy phạm pháp luật; thuộc phạm vi bí mật nhà nước trong các lĩnh vực quốc phòng, an ninh, ngoại giao;</li>
  <li>Không liên quan trực tiếp đến quyền, lợi ích hợp pháp của người khiếu nại;</li>
  <li>Người khiếu nại không có năng lực hành vi dân sự đầy đủ mà không có người đại diện hợp pháp; người đại diện không hợp pháp thực hiện khiếu nại;</li>
  <li>Đơn khiếu nại không có chữ ký hoặc điểm chỉ của người khiếu nại;</li>
  <li>Thời hiệu, thời hạn khiếu nại đã hết mà không có lý do chính đáng;</li>
  <li>Khiếu nại đã có quyết định giải quyết lần hai; đã được Tòa án thụ lý hoặc giải quyết bằng bản án, quyết định của Tòa án; hoặc có thông báo đình chỉ việc giải quyết khiếu nại mà sau 30 ngày người khiếu nại không tiếp tục khiếu nại.</li>
</ul>
<p class="src">Nguồn: slide 62 (bản 05.2026 v3); slide 63, 65 (bản 10.2026) · Luật Khiếu nại 2011 (Điều 9, Điều 11), đã sửa đổi bởi Luật 136/2025/QH15 (hiệu lực 01/07/2026)</p>`
  },
  {
    id: "cd10-10-tham-quyen-giai-quyet-khieu-nai",
    front: `<p class="q">Thẩm quyền giải quyết khiếu nại hành chính của Thủ trưởng cơ quan thuộc Bộ và Bộ trưởng phân định thế nào (Điều 17–26 Luật Khiếu nại)?</p>`,
    back: `<p class="tag">1 · Nguyên tắc cấp Bộ</p>
<p>Thủ trưởng cơ quan thuộc Bộ giải quyết khiếu nại đối với quyết định hành chính, hành vi hành chính của mình và người do mình quản lý trực tiếp (Điều 22 Luật Khiếu nại). Bộ trưởng giải quyết khiếu nại lần đầu đối với quyết định, hành vi của mình và người do mình quản lý trực tiếp; giải quyết lần hai đối với quyết định, hành vi của Thủ trưởng cơ quan thuộc Bộ trong các trường hợp luật định; đồng thời giải quyết tranh chấp về thẩm quyền giữa các cơ quan, đơn vị thuộc phạm vi quản lý (Điều 23).</p>
<p class="tag">2 · Áp dụng cho Ủy ban Chứng khoán Nhà nước</p>
<p>Ủy ban Chứng khoán Nhà nước là cơ quan thuộc Bộ Tài chính. Chủ tịch Ủy ban giải quyết lần đầu đối với quyết định hành chính, hành vi hành chính của mình và người do mình quản lý trực tiếp. Bộ trưởng Bộ Tài chính giải quyết lần đầu đối với quyết định, hành vi của mình và giải quyết lần hai đối với quyết định, hành vi thuộc phạm vi quản lý cấp dưới theo thẩm quyền luật định.</p>
<p class="tag">3 · Lưu ý cập nhật tổ chức chính quyền</p>
<p>Luật 136/2025/QH15 (hiệu lực 01/07/2026) sửa các điều về thẩm quyền địa phương: Điều 17 hiện quy định Chủ tịch Ủy ban nhân dân cấp xã, Điều 21 khoản 2 cập nhật cấp xã và thủ trưởng cơ quan chuyên môn thuộc Ủy ban nhân dân cấp tỉnh. Không học máy móc các tên cấp huyện/các chức danh cũ còn thấy trong tài liệu trước đó.</p>
<p class="src">Nguồn: slide 63 (bản 05.2026 v3), slide 64 (bản 10.2026) · Luật Khiếu nại 2011 (Điều 22, Điều 23), đã sửa đổi bởi Luật 136/2025/QH15 (hiệu lực 01/07/2026)</p>`
  },
  {
    id: "cd10-11-thu-tuc-lan1-lan2-khoi-kien",
    front: `<p class="q">Thủ tục giải quyết khiếu nại lần đầu, lần hai và quyền khởi kiện ra Tòa án như thế nào theo Luật Khiếu nại, đã sửa đổi bởi Luật 136/2025/QH15?</p>`,
    back: `<p class="tag">1 · Giải quyết khiếu nại lần đầu (Điều 27–35)</p>
<ul>
  <li>Thụ lý hoặc không thụ lý: 07 ngày làm việc kể từ ngày nhận được khiếu nại thuộc thẩm quyền (mốc được sửa từ 10 ngày bởi Luật 136/2025/QH15, hiệu lực từ 01/07/2026).</li>
  <li>Giải quyết, xác minh nội dung khiếu nại: không quá 30 ngày kể từ ngày thụ lý; vụ việc phức tạp không quá 45 ngày; ở vùng sâu, vùng xa đi lại khó khăn không quá 45 ngày, nếu phức tạp không quá 60 ngày. Trong thời gian này: kiểm tra lại quyết định hành chính, hành vi hành chính; xác minh; tổ chức đối thoại nếu cần thiết hoặc người khiếu nại yêu cầu; báo cáo kết quả xác minh; có thể đình chỉ thi hành quyết định hành chính bị khiếu nại.</li>
  <li>Ban hành quyết định giải quyết; gửi quyết định giải quyết trong 03 ngày làm việc kể từ ngày ban hành.</li>
</ul>
<p class="tag">2 · Khiếu nại lần hai (Điều 36–41)</p>
<ul>
  <li>Thời hạn khiếu nại lần hai: trong 30 ngày kể từ ngày hết thời hạn giải quyết lần một mà không được giải quyết hoặc kể từ ngày nhận được quyết định giải quyết lần một không đồng ý; đối với vùng sâu, vùng xa là 45 ngày.</li>
  <li>Thụ lý hoặc không thụ lý: 07 ngày làm việc kể từ ngày nhận đơn thuộc thẩm quyền; giải quyết, xác minh: không quá 45 ngày kể từ ngày thụ lý; vụ việc phức tạp không quá 60 ngày; vùng sâu, vùng xa đi lại khó khăn không quá 60 ngày, nếu phức tạp không quá 70 ngày; gửi quyết định giải quyết trong 07 ngày làm việc kể từ ngày ban hành.</li>
</ul>
<p class="tag">3 · Khởi kiện và công khai</p>
<ul>
  <li>Hết thời hạn giải quyết lần một, lần hai mà khiếu nại không được giải quyết hoặc không đồng ý với quyết định giải quyết thì có quyền <strong>khởi kiện vụ án hành chính tại Tòa án</strong> theo Luật Tố tụng hành chính (Điều 42 Luật Khiếu nại).</li>
  <li>Công khai quyết định giải quyết khiếu nại chậm nhất 15 ngày làm việc kể từ ngày ban hành: tại cuộc họp cơ quan, tổ chức; niêm yết tại trụ sở hoặc nơi tiếp công dân (ít nhất 15 ngày); hoặc thông báo trên phương tiện thông tin đại chúng, cổng thông tin điện tử (khoản 3 Điều 29 Nghị định 124/2020/NĐ-CP).</li>
</ul>
<p class="src">Nguồn: slide 66–69 (bản 10.2026) · Luật Khiếu nại 2011 (Điều 27–42), đã sửa đổi bởi Luật 136/2025/QH15 (hiệu lực 01/07/2026; thay mốc thụ lý 10 ngày thành 07 ngày làm việc) · Nghị định 124/2020/NĐ-CP (khoản 3 Điều 29)</p>`
  },
  {
    id: "cd10-12-to-cao-phan-loai-tham-quyen",
    front: `<p class="q">Tố cáo theo Luật Tố cáo gồm những loại nào? Cơ quan nào có thẩm quyền giải quyết tố cáo hành vi vi phạm pháp luật về quản lý nhà nước trong lĩnh vực chứng khoán (Điều 41 Luật Tố cáo)?</p>`,
    back: `<p class="tag">1 · Khái niệm và phân loại (Điều 2 Luật Tố cáo)</p>
<ul>
  <li>Tố cáo (khoản 1 Điều 2): việc cá nhân theo thủ tục Luật Tố cáo báo cho cơ quan, tổ chức, cá nhân có thẩm quyền biết về hành vi vi phạm pháp luật của bất kỳ cơ quan, tổ chức, cá nhân nào gây thiệt hại hoặc đe dọa gây thiệt hại đến lợi ích của Nhà nước, quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân.</li>
  <li>(a) Tố cáo hành vi vi phạm pháp luật trong việc thực hiện nhiệm vụ, công vụ; (b) Tố cáo hành vi vi phạm pháp luật về quản lý nhà nước trong các lĩnh vực — là tố cáo về việc chấp hành quy định của pháp luật, trừ hành vi vi phạm pháp luật trong thực hiện nhiệm vụ, công vụ (khoản 3 Điều 2).</li>
  <li>Giải quyết tố cáo (khoản 7 Điều 2): việc thụ lý, xác minh, kết luận nội dung tố cáo và xử lý kết luận nội dung tố cáo của người giải quyết tố cáo.</li>
</ul>
<p class="tag">2 · Thẩm quyền (Điều 41 đối với loại (b); Điều 12–21 đối với loại (a))</p>
<ul>
  <li>Tố cáo hành vi vi phạm pháp luật mà nội dung liên quan đến chức năng quản lý nhà nước của cơ quan nào thì cơ quan đó có trách nhiệm giải quyết → tố cáo vi phạm trong lĩnh vực chứng khoán thuộc chức năng quản lý nhà nước của Bộ Tài chính, Ủy ban Chứng khoán Nhà nước thì cơ quan đó giải quyết.</li>
  <li>Tố cáo nhiều hành vi thuộc chức năng quản lý nhà nước của nhiều cơ quan thì các cơ quan phối hợp thống nhất xác định cơ quan chủ trì hoặc báo cáo cơ quan quản lý nhà nước cấp trên quyết định giao cơ quan có thẩm quyền chủ trì.</li>
  <li>Tố cáo thuộc thẩm quyền giải quyết của nhiều cơ quan thì cơ quan thụ lý đầu tiên có thẩm quyền giải quyết.</li>
</ul>
<p class="src">Nguồn: slide 64, 65 (bản 05.2026 v3) · Luật Tố cáo 2018 (Điều 2, Điều 12–21, Điều 41)</p>`
  },
  {
    id: "cd10-13-trinh-tu-thoi-han-to-cao",
    front: `<p class="q">Trình tự và thời hạn giải quyết tố cáo như thế nào? Nêu ví dụ nội dung tố cáo trên thị trường chứng khoán (Điều 22–43 Luật Tố cáo).</p>`,
    back: `<p class="tag">1 · Hình thức và điều kiện thụ lý (Điều 22, 23, 29)</p>
<ul>
  <li>Hai hình thức: đơn tố cáo hoặc trình bày trực tiếp tại cơ quan, tổ chức có thẩm quyền. Đơn phải ghi rõ ngày, tháng, năm tố cáo; họ tên, địa chỉ, cách thức liên hệ của người tố cáo; hành vi vi phạm pháp luật bị tố cáo; người bị tố cáo và thông tin khác có liên quan; người tố cáo ký tên hoặc điểm chỉ.</li>
  <li>Thụ lý khi đủ điều kiện: đúng hình thức; người tố cáo đủ năng lực hành vi dân sự (hoặc có người đại diện); thuộc thẩm quyền giải quyết của cơ quan tiếp nhận; nội dung có cơ sở xác định người vi phạm, hành vi vi phạm pháp luật. Tố cáo xuất phát từ vụ việc khiếu nại đã giải quyết chỉ thụ lý khi có thông tin, tài liệu, chứng cứ xác định người giải quyết khiếu nại có hành vi vi phạm pháp luật.</li>
</ul>
<p class="tag">2 · Trình tự xử lý (Điều 23–40)</p>
<ul>
  <li>Phân loại, xác minh người tố cáo, điều kiện thụ lý: 07 ngày làm việc từ ngày tiếp nhận; xác minh nhiều nơi thì 10 ngày làm việc.</li>
  <li>Ra quyết định thụ lý; thông báo cho người tố cáo và thông báo nội dung tố cáo cho người bị tố cáo trong 05 ngày làm việc.</li>
  <li>Xác minh tố cáo (giao xác minh phải có báo cáo kết quả); ban hành kết luận tố cáo; gửi kết luận đến người bị tố cáo, cơ quan quản lý người bị tố cáo, cơ quan liên quan; thông báo kết luận đến người tố cáo trong 05 ngày làm việc kể từ ban hành kết luận.</li>
  <li>Xử lý kết luận trong 07 ngày làm việc kể từ ban hành kết luận; công khai kết luận và quyết định xử lý trong 07 ngày làm việc kể từ ra kết luận, quyết định xử lý.</li>
</ul>
<p class="tag">3 · Thời hạn và hai trình tự (Điều 30, Điều 42, Điều 43)</p>
<ul>
  <li>Thời hạn giải quyết: không quá 30 ngày kể từ ngày thụ lý; vụ việc phức tạp gia hạn một lần không quá 30 ngày; vụ việc đặc biệt phức tạp gia hạn hai lần, mỗi lần không quá 30 ngày.</li>
  <li>Đối với tố cáo hành vi vi phạm pháp luật về quản lý nhà nước: (1) trình tự đầy đủ theo Điều 22–40 (tiếp nhận, phân loại, xác minh, kết luận); (2) trình tự rút gọn khi nội dung rõ ràng, chứng cứ cụ thể, có cơ sở xử lý ngay (tiếp nhận, xác minh, lập biên bản vi phạm, quyết định xử lý).</li>
</ul>
<p class="tag">4 · Ví dụ nội dung tố cáo trên thị trường chứng khoán</p>
<p>Tố cáo vi phạm của công ty chứng khoán trong thực hiện hoạt động nghiệp vụ, cung cấp dịch vụ cho khách hàng; vi phạm của công ty đại chúng về công bố thông tin, quản trị công ty; hành vi trái pháp luật của người nội bộ doanh nghiệp ảnh hưởng đến quyền lợi của cổ đông; liên quan đến hợp đồng, thỏa thuận giữa nhà đầu tư với doanh nghiệp…</p>
<p class="src">Nguồn: slide 66, 67 (bản 05.2026 v3); slide 73–77 (bản 10.2026) · Luật Tố cáo 2018 (Điều 22, Điều 23, Điều 29, Điều 30, Điều 42, Điều 43)</p>`
  },
  {
    id: "cd10-14-khieu-nai-khach-hang-ctck-ctqlq",
    front: `<p class="q">Khiếu nại của khách hàng đối với công ty chứng khoán, công ty quản lý quỹ được giải quyết thế nào? Khác khiếu nại hành chính ở điểm nào?</p>`,
    back: `<p class="tag">1 · Điểm khác biệt</p>
<p>Đây là khiếu nại, tố cáo, phản ánh của khách hàng thuộc thẩm quyền giải quyết của tổ chức kinh doanh chứng khoán, không phải khiếu nại quyết định hành chính, hành vi hành chính của cơ quan nhà nước.</p>
<p class="tag">2 · Đối với công ty chứng khoán</p>
<ul>
  <li>Phải thiết lập một bộ phận chuyên trách chịu trách nhiệm thông tin liên lạc với khách hàng và giải quyết các thắc mắc, khiếu nại của khách hàng (khoản 11 Điều 4 Thông tư 121/2020/TT-BTC về nguyên tắc hoạt động nghiệp vụ; khoản 6 Điều 14 Thông tư 121/2020/TT-BTC về trách nhiệm khi thực hiện nghiệp vụ môi giới).</li>
</ul>
<p class="tag">3 · Đối với công ty quản lý quỹ</p>
<ul>
  <li>Nguyên tắc giải quyết tranh chấp (Điều 97 Thông tư 99/2020/TT-BTC): mọi tranh chấp giữa các cổ đông, giữa công ty với khách hàng ủy thác trước hết phải được giải quyết thông qua thương lượng và hòa giải; không thỏa thuận được thì đưa ra tòa án hoặc tổ chức có thẩm quyền xét xử, quyết định là cuối cùng mà các bên phải tuân theo.</li>
  <li>Lưu giữ báo cáo về việc giải quyết đơn thư, khiếu nại, tố cáo, yêu cầu bồi thường thiệt hại của khách hàng (điểm g khoản 2 Điều 30); bộ phận kiểm soát nội bộ đề xuất phương án giải quyết, xử lý tranh chấp, xung đột lợi ích, khiếu kiện từ khách hàng, đối tác (điểm g khoản 2 Điều 6).</li>
</ul>
<p class="src">Nguồn: slide 68, 69 (bản 05.2026 v3) · Thông tư 121/2020/TT-BTC (khoản 11 Điều 4, khoản 6 Điều 14) · Thông tư 99/2020/TT-BTC (Điều 97, Điều 30, Điều 6)</p>`
  }
];
