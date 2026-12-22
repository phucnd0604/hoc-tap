// Dữ liệu thẻ của môn này. flashcards.html tự nạp file này khi chọn môn trong dropdown.
// Thêm thẻ: copy một object, đổi id (duy nhất trong môn), front, back.
// front/back nhận HTML đơn giản (<p>, <ul>, <li>, <strong>, <em>).
window.SUBJECT_DATA = window.SUBJECT_DATA || {};
window.SUBJECT_DATA["luat-ck-rut-gon"] = [
  {
    id: "rg-cd1-s7-dieu-uoc-dieu-le",
    front: `<p class="q">Điều ước quốc tế mà Việt Nam ký kết và là thành viên có phải là văn bản quy phạm pháp luật không?</p>
<p class="q">Điều lệ của một doanh nghiệp có khi nào trở thành quy phạm pháp luật không?</p>`,
    back: `<p class="tag">KHÔNG phải văn bản quy phạm pháp luật</p>
<ul>
<li>Điều ước: ký kết nhân danh Nhà nước/Chính phủ, ưu tiên áp dụng trừ Hiến pháp.</li>
<li>Điều lệ: văn bản nội bộ; ngoại lệ: điều lệ mẫu Phụ lục I Thông tư 116/2020/TT-BTC (Điều 3).</li>
</ul>
<p class="src">Nguồn: slide 7,8,13; Luật Ban hành văn bản quy phạm pháp luật 2025 (Điều 2, Điều 4); Luật ĐƯQT 2016 (khoản 1 Điều 2, khoản 1 Điều 6); Luật DN 2020 (Điều 24); Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd1-s9-loai-van-ban-vbqppl",
    front: `<p class="q">Loại văn bản nào KHÔNG phải là văn bản quy phạm pháp luật?</p>
<p class="q">Chỉ thị của Thủ tướng · Quyết định của Bộ trưởng · Quyết định của Tổng Kiểm toán nhà nước · Quyết định của Chủ tịch Ủy ban nhân dân cấp tỉnh · Quyết định của Ủy ban nhân dân cấp xã</p>`,
    back: `<p class="tag">1. KHÔNG phải văn bản quy phạm pháp luật:</p>
<ul>
<li>Chỉ thị Thủ tướng; Bộ trưởng/Tổng Kiểm toán: không (khoản 8 Điều 4).</li>
<li>Quyết định Thủ tướng (khoản 6 Điều 4).</li>
<li>Có: Quyết định Chủ tịch/Ủy ban nhân dân cấp tỉnh (khoản 12), Ủy ban nhân dân cấp xã (khoản 15), Nghị quyết Hội đồng nhân dân cấp xã (khoản 14).</li>
</ul>
<p class="src">Nguồn: slide 9; Điều 2,3,4 Luật Ban hành văn bản quy phạm pháp luật 2025 (VBHN 54/VBHN-VPQH 2025; Luật 87/2025/QH15)</p>`
  },
  {
    id: "rg-cd1-s14-he-thong-phap-luat-ck",
    front: `<p class="q">Hệ thống pháp luật về chứng khoán và thị trường chứng khoán Việt Nam gồm những văn bản nào?</p>
<p class="q">a) Luật, Nghị định, Thông tư hướng dẫn/quy định về chứng khoán và thị trường chứng khoán<br>b) Luật, Nghị định, Thông tư và các quy chế nghiệp vụ hướng dẫn<br>c) Tất cả Luật, Nghị định, Thông tư do cơ quan nhà nước có thẩm quyền ban hành</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
<li>a đúng: các văn bản điều chỉnh chứng khoán, thị trường chứng khoán.</li>
<li>b sai: quy chế nghiệp vụ không phải văn bản quy phạm pháp luật, áp dụng khi pháp luật cho phép.</li>
<li>c sai: quá rộng.</li>
<li>Gồm 2 bộ phận: pháp luật chuyên ngành và pháp luật có liên quan (đầu tư, doanh nghiệp, kế toán, ngân hàng).</li>
</ul>
<p class="src">Nguồn: slide 12,13,14,17; Luật Chứng khoán 2019; Nghị định 155/2020/NĐ-CP; Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd1-s15-q1-chao-ban-ldn-lck",
    front: `<p class="q">Khi nào đợt chào bán cổ phiếu/cổ phần thuộc Luật Doanh nghiệp, khi nào thuộc Luật Chứng khoán?</p>`,
    back: `<p class="tag">Ra công chúng: Chứng khoán; riêng lẻ: tùy tổ chức</p>
<ul>
<li>Ra công chúng (≥100 nhà đầu tư; khoản 19 Điều 4; Điều 14–19).</li>
<li>Riêng lẻ, công ty đại chúng/chứng khoán/quản lý quỹ (kể cả chưa đại chúng): (Điều 31; khoản 5 Điều 31).</li>
<li>Riêng lẻ tổ chức khác: (Điều 30; Điều 123, 125; khoản 3 Điều 123).</li>
</ul>
<p class="src">Nguồn: slide 15; Luật Chứng khoán 2019 (Điều 4 khoản 19–20; Điều 14–16,30,31); Luật Doanh nghiệp 2020 (Điều 123–125)</p>`
  },
  {
    id: "rg-cd1-s15-q2-ubcknn-vbqppl",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước có thẩm quyền xây dựng và ban hành văn bản quy phạm pháp luật không? Tại sao?</p>`,
    back: `<p class="tag">Không</p>
<ul>
<li>Ủy ban Chứng khoán Nhà nước thuộc Bộ Tài chính (khoản 1 Điều 9), không phải chủ thể ban hành tại Điều 4.</li>
<li>Trình Bộ trưởng Bộ Tài chính ban hành (điểm a khoản 1 Điều 9).</li>
<li>Chỉ ban hành văn bản cá biệt, quy chế nội bộ; Thông tư/Nghị định/Luật theo thẩm quyền.</li>
</ul>
<p class="src">Nguồn: slide 15; Luật Chứng khoán 2019 (Điều 9); Luật Ban hành văn bản quy phạm pháp luật 2025 (Điều 4)</p>`
  },
  {
    id: "rg-cd1-s15-q3-ldn-ctck",
    front: `<p class="q">Công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán chịu sự điều chỉnh của Luật Doanh nghiệp như thế nào? Cho ví dụ.</p>`,
    back: `<p class="tag">Doanh nghiệp: tư cách; Chứng khoán: chuyên ngành</p>
<ul>
<li>Thành lập, điều lệ, tổ chức, hợp nhất/sáp nhập, giải thể (Điều 123–125).</li>
<li>Giấy phép, vốn pháp định, nghiệp vụ, nhân sự chứng chỉ, đầu tư, báo cáo (Điều 74).</li>
<li>Cổ đông hiện hữu: Đại hội đồng cổ đông (Điều 124), điều kiện chào bán (khoản 5 Điều 31); sáp nhập: Ủy ban chấp thuận.</li>
</ul>
<p class="src">Nguồn: slide 15; Luật Doanh nghiệp 2020 (Điều 123–125); Luật Chứng khoán 2019 (Điều 9, 31, 74)</p>`
  },
  {
    id: "rg-cd1-s16-van-de-moi-lien-bo",
    front: `<p class="q">Vấn đề mới phát sinh trên thị trường chứng khoán cần quy định nhưng liên quan đến nhiệm vụ, quyền hạn, phạm vi quản lý nhà nước của từ hai Bộ trở lên — ban hành loại văn bản quy phạm pháp luật nào?</p>`,
    back: `<p class="tag">Đáp án: Thông tư liên tịch</p>
<ul>
<li>Ban hành giữa các Bộ trưởng, Thủ trưởng cơ quan ngang Bộ có liên quan (khoản 9 Điều 4), khi việc thuộc quản lý từ hai cơ quan trở lên.</li>
<li>Vượt thẩm quyền cấp Bộ: trình Chính phủ ban hành Nghị định; cao hơn là Luật/Nghị quyết của Quốc hội.</li>
</ul>
<p class="src">Nguồn: slide 16; Luật Ban hành văn bản quy phạm pháp luật 2025 (khoản 9 Điều 4; Điều 2, 3)</p>`
  },
  {
    id: "rg-cd1-s28-bien-phap-an-ninh-ttck",
    front: `<p class="q">Biện pháp bảo đảm an ninh, an toàn thị trường chứng khoán KHÔNG bao gồm:</p>
<p class="q">a) Hủy bỏ đợt chào bán chứng khoán ra công chúng<br>b) Cấm đảm nhiệm chức vụ tại công ty chứng khoán<br>c) Ứng phó, khắc phục sự cố, sự kiện, biến động ảnh hưởng đến an toàn, ổn định và tính toàn vẹn của thị trường chứng khoán<br>d) Tạm ngừng, đình chỉ giao dịch đối với một hoặc một số chứng khoán niêm yết, đăng ký giao dịch</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
<li>(1) giám sát an ninh; (2) ứng phó sự cố, biến động; (3) tạm ngừng/đình chỉ giao dịch chứng khoán; (4) tạm ngừng/đình chỉ giao dịch Sở; (5) tạm ngừng/đình chỉ đăng ký/lưu ký/bù trừ/thanh toán; (6) cấm chức vụ/hoạt động có hạn/vĩnh viễn; (7) phong tỏa tài khoản.</li>
<li>Đình chỉ (Điều 27), hủy bỏ (Điều 28): ngoài Điều 7.</li>
</ul>
<p class="src">Nguồn: slide 26–28; Luật Chứng khoán 2019 (Điều 7, 27, 28)</p>`
  },
  {
    id: "rg-cd1-s31-thao-tung-ttck",
    front: `<p class="q">Phát biểu nào mô tả một hành vi có thể cấu thành thao túng thị trường chứng khoán theo định nghĩa hiện hành tại khoản 49 Điều 4 Luật Chứng khoán?</p>
<p class="q">A. Giao dịch khối lượng lớn trong một phiên, dù là chuyển nhượng thực sự và không có mục đích tạo cung cầu giả tạo<br>B. Đặt lệnh mua và bán cùng loại chứng khoán trong ngày, không dẫn đến chuyển nhượng thực sự quyền sở hữu hoặc quyền sở hữu chỉ luân chuyển trong nhóm, nhằm tạo giá hoặc cung cầu giả tạo<br>C. Chậm công bố thông tin<br>D. Bán khối lượng lớn chứng khoán khi giá giảm sâu, không có hành vi tạo cung cầu giả tạo</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
<li>Khoản 49 Điều 4 (Luật 56/2024/QH15): đặt lệnh mua/bán cùng loại chứng khoán trong ngày, không chuyển nhượng quyền sở hữu hoặc chỉ luân chuyển trong nhóm, nhằm tạo giá/cung cầu giả tạo.</li>
<li>A: khối lượng lớn không đủ; C: chậm công bố vi phạm riêng; D: bán giá giảm thiếu giả tạo.</li>
</ul>
<p class="src">Nguồn: slide 29–31,52 (trùng slide 31); Luật Chứng khoán 2019 (khoản 49 Điều 4; khoản 3 Điều 12) (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd1-s34-dang-ky-chao-ban-cong-khai",
    front: `<p class="q">Tổ chức phát hành phải nộp hồ sơ đăng ký chào bán chứng khoán ra công chúng với Ủy ban Chứng khoán Nhà nước trong trường hợp nào?</p>
<p class="q">A. Chào bán cổ phiếu cho từ 100 nhà đầu tư trở lên, không kể nhà đầu tư chứng khoán chuyên nghiệp<br>B. Chào bán ra công chúng để chuyển doanh nghiệp nhà nước thành công ty cổ phần<br>C. Công ty đại chúng chào bán riêng lẻ cho dưới 100 nhà đầu tư (không kể chuyên nghiệp)<br>D. Công ty đại chúng chào bán riêng lẻ cho nhà đầu tư chứng khoán chuyên nghiệp</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
<li>A là chào bán ra công chúng (từ 100 nhà đầu tư, không kể chuyên nghiệp, khoản 19 Điều 4) phải đăng ký với Ủy ban (Điều 16).</li>
<li>B (chuyển doanh nghiệp nhà nước thành công ty cổ phần) không đăng ký (điểm c khoản 2 Điều 16).</li>
<li>C, D là chào bán riêng lẻ (khoản 20 Điều 4; Điều 31).</li>
</ul>
<p class="src">Nguồn: slide 34; Luật Chứng khoán 2019 (khoản 19, 20 Điều 4; Điều 16, 31)</p>`
  },
  {
    id: "rg-cd1-s38-chi-nhanh-nuoc-ngoai",
    front: `<p class="q">Công ty chứng khoán nước ngoài được lập bao nhiêu chi nhánh tại Việt Nam?</p>`,
    back: `<p class="tag">Đáp án: 01 chi nhánh</p>
<ul>
<li>Công ty chứng khoán/quản lý quỹ nước ngoài: chỉ 01 chi nhánh (khoản 3 Điều 76).</li>
<li>Điều kiện khoản 1 Điều 76, khoản 2 Điều 77: chưa góp vốn công ty Việt Nam trên 49% vốn nước ngoài; vốn khoản 1 Điều 74; nhân sự, cơ sở khoản 4–5 Điều 74.</li>
</ul>
<p class="src">Nguồn: slide 38; Luật Chứng khoán 2019 (khoản 3 Điều 76; Điều 74, 77)</p>`
  },
  {
    id: "rg-cd1-s39-nghiep-vu-chi-nhanh-nn",
    front: `<p class="q">Chi nhánh công ty chứng khoán nước ngoài tại Việt Nam được thực hiện nghiệp vụ nào sau đây?</p>
<p class="q">a. Tư vấn đầu tư chứng khoán<br>b. Tự doanh chứng khoán<br>c. Bảo lãnh phát hành chứng khoán<br>d. Môi giới chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a, tư vấn đầu tư chứng khoán</p>
<ul>
<li>Chi nhánh công ty chứng khoán nước ngoài chỉ được tư vấn đầu tư chứng khoán (khoản 7 Điều 86); không tự doanh, bảo lãnh phát hành, môi giới.</li>
<li>Chi nhánh công ty quản lý quỹ nước ngoài: chỉ quản lý tài sản cho vốn huy động ở nước ngoài.</li>
</ul>
<p class="src">Nguồn: slide 39; Luật Chứng khoán 2019 (khoản 7 Điều 86; Điều 76)</p>`
  },
  {
    id: "rg-cd1-s41-nghia-vu-chi-nhanh-nn",
    front: `<p class="q">Nghĩa vụ nào KHÔNG phải nghĩa vụ của chi nhánh công ty chứng khoán nước ngoài tại Việt Nam?</p>
<p class="q">a. Bảo đảm có tối thiểu 05 nhân viên có chứng chỉ hành nghề chứng khoán tại mỗi bộ phận trong các nghiệp vụ tại chi nhánh<br>b. Đăng ký thành lập và hoạt động tại Cơ quan đăng ký kinh doanh<br>c. Ký hợp đồng bằng văn bản với khách hàng khi cung cấp dịch vụ môi giới cho khách hàng<br>d. Thu thập thông tin về tình hình tài chính, khả năng chấp nhận rủi ro của khách hàng trước khi mở tài khoản giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
<li>a sai: 03 nhân viên chứng chỉ + 01 kiểm soát (khoản 5 Điều 74; điểm c khoản 1 Điều 76), không phải 05 mỗi bộ phận.</li>
<li>b: đăng ký kinh doanh (khoản 1 Điều 71). c: hợp đồng văn bản (khoản 4 Điều 89). d: tài chính/rủi ro (khoản 6 Điều 89).</li>
</ul>
<p class="src">Nguồn: slide 41; Luật Chứng khoán 2019 (khoản 1 Điều 71; khoản 5 Điều 74; khoản 1 Điều 76; khoản 4,6 Điều 89)</p>`
  },
  {
    id: "rg-cd1-s46-co-quan-quan-ly-nha-nuoc",
    front: `<p class="q">Cơ quan nào sau đây là cơ quan quản lý nhà nước về chứng khoán và thị trường chứng khoán tại Việt Nam?</p>
<p class="q">a) Chính phủ<br>b) Bộ Tài chính<br>c) Ủy ban Chứng khoán Nhà nước<br>d) Sở giao dịch chứng khoán<br>e) Ủy ban nhân dân các cấp</p>`,
    back: `<p class="tag">Đáp án: a, b, c, e</p>
<ul>
<li>Chính phủ: khoản 1 Điều 8; Bộ Tài chính (khoản 2 Điều 8): chịu trách nhiệm trước Chính phủ.</li>
<li>Ủy ban Chứng khoán Nhà nước thuộc Bộ Tài chính (khoản 1 Điều 9); Ủy ban nhân dân các cấp tại địa phương (khoản 4 Điều 8).</li>
<li>d sai: Sở giao dịch chứng khoán là đối tượng được quản lý.</li>
</ul>
<p class="src">Nguồn: slide 46; Luật Chứng khoán 2019 (Điều 8, Điều 9)</p>`
  },
  {
    id: "rg-cd1-s47-pham-vi-luat-chung-khoan",
    front: `<p class="q">Nội dung nào sau đây thuộc phạm vi điều chỉnh của Luật Chứng khoán?</p>
<p class="q">a) Thành lập, tổ chức và hoạt động của công ty đại chúng<br>b) Tất cả hoạt động chào bán, phát hành chứng khoán của doanh nghiệp<br>c) Chào bán chứng khoán ra công chúng và chào bán, phát hành của công ty đại chúng</p>`,
    back: `<p class="tag">Đáp án: c</p>
<ul>
<li>c đúng: chào bán ra công chúng và chào bán/phát hành của công ty đại chúng (Chương II, Điều 13 đến Điều 31; Điều 1).</li>
<li>a sai: thành lập/tổ chức/hoạt động doanh nghiệp do Luật Doanh nghiệp; Luật Chứng khoán quy định chuyên ngành công ty đại chúng.</li>
<li>b sai: riêng lẻ không phải công ty đại chúng theo Luật Doanh nghiệp (Điều 30 dẫn chiếu).</li>
</ul>
<p class="src">Nguồn: slide 47; Luật Chứng khoán 2019 (Điều 1; Điều 30)</p>`
  },
  {
    id: "rg-cd1-s48-chung-khoan-khong-bao-gom",
    front: `<p class="q">Theo Luật Chứng khoán 2019, chứng khoán KHÔNG bao gồm loại nào sau đây?</p><p class="q">1. Chứng khoán phái sinh<br>2. Chứng chỉ lưu ký<br>3. Chứng quyền có bảo đảm<br>4. Tín phiếu, hối phiếu</p>`,
    back: `<p class="tag">Đáp án: 4, tín phiếu, hối phiếu</p>
<ul>
<li>Chứng khoán gồm cổ phiếu, trái phiếu, chứng chỉ quỹ; chứng quyền, chứng quyền có bảo đảm, quyền mua cổ phần, chứng chỉ lưu ký; chứng khoán phái sinh; loại Chính phủ quy định (khoản 1 Điều 4).</li>
<li>Hối phiếu là công cụ chuyển nhượng; tín phiếu không trong danh mục.</li>
</ul>
<p class="src">Nguồn: slide 48; Luật Chứng khoán 2019 (khoản 1 Điều 4)</p>`
  },
  {
    id: "rg-cd1-s49-chung-khoan-phai-sinh",
    front: `<p class="q">Theo pháp luật chứng khoán và thị trường chứng khoán, loại chứng khoán nào sau đây là chứng khoán phái sinh?</p><p class="q">A. Hợp đồng tương lai, hợp đồng quyền chọn<br>B. Quyền mua cổ phần<br>C. Chứng quyền<br>D. Tất cả các phương án đều đúng</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
<li>Chứng khoán phái sinh: hợp đồng quyền chọn, hợp đồng tương lai, hợp đồng kỳ hạn (khoản 9 Điều 4).</li>
<li>Quyền mua cổ phần, chứng quyền là chứng khoán khác (điểm b khoản 1 Điều 4); D sai.</li>
</ul>
<p class="src">Nguồn: slide 49; Luật Chứng khoán 2019 (khoản 9 Điều 4)</p>`
  },
  {
    id: "rg-cd1-s50-dinh-chi-giao-dich",
    front: `<p class="q">Theo Luật Chứng khoán hiện hành, Sở giao dịch chứng khoán Việt Nam và Ủy ban Chứng khoán Nhà nước đình chỉ giao dịch chứng khoán trong trường hợp nào?</p><p class="q">A. Sở giao dịch chứng khoán Việt Nam đình chỉ khi tổ chức niêm yết, tổ chức đăng ký giao dịch không có biện pháp khắc phục nguyên nhân khiến chứng khoán vào diện cảnh báo, kiểm soát, hạn chế giao dịch<br>B. Sở giao dịch chứng khoán Việt Nam đình chỉ khi giá hoặc khối lượng giao dịch biến động bất thường<br>C. Ủy ban Chứng khoán Nhà nước đình chỉ giao dịch cổ phiếu bất kỳ khi nhà đầu tư nước ngoài vượt tỷ lệ sở hữu<br>D. Sở giao dịch chứng khoán Việt Nam và Ủy ban Chứng khoán Nhà nước không có quyền đình chỉ giao dịch chứng khoán</p>`,
    back: `<p class="tag">A và B:</p>
<ul>
<li>Sở đình chỉ: giá/khối lượng bất thường; tổ chức niêm yết không khắc phục nguyên nhân cảnh báo/kiểm soát/hạn chế (điểm d khoản 1 Điều 46).</li>
<li>Ủy ban: đình chỉ giao dịch của Sở (Điều 49), không vì vượt sở hữu nước ngoài. Slide 50 ghi nhầm: Điều 46 thuộc Sở.</li>
</ul>
<p class="src">Nguồn: slide 50; Luật Chứng khoán 2019, Luật 56/2024/QH15 (điểm d khoản 1 Điều 46; Điều 49) (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd1-s51-trinh-tu-thanh-lap-ctck",
    front: `<p class="q">Theo Luật Chứng khoán 2019, để thành lập công ty chứng khoán, thủ tục nào đúng?</p><p class="q">A. Đăng ký doanh nghiệp tại cơ quan đăng ký kinh doanh trước, sau đó nộp hồ sơ đề nghị Ủy ban Chứng khoán Nhà nước cấp Giấy phép thành lập và hoạt động<br>B. Nộp hồ sơ đề nghị Ủy ban Chứng khoán Nhà nước cấp Giấy phép thành lập và hoạt động trước, sau đó thực hiện đăng ký doanh nghiệp tại cơ quan đăng ký kinh doanh<br>C. Giấy chứng nhận của Ủy ban Chứng khoán Nhà nước đồng thời là Giấy chứng nhận đăng ký doanh nghiệp nên không cần đăng ký doanh nghiệp<br>D. Không bắt buộc phải thực hiện cả hai thủ tục</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
<li>Sau Giấy phép của Ủy ban Chứng khoán Nhà nước, công ty chứng khoán đăng ký doanh nghiệp theo Luật Doanh nghiệp (khoản 1 Điều 71).</li>
<li>Giấy phép không thay đăng ký doanh nghiệp; bắt buộc cả hai thủ tục.</li>
</ul>
<p class="src">Nguồn: slide 51; Luật Chứng khoán 2019 (khoản 1 Điều 71)</p>`
  },
  {
    id: "rg-cd1-s53-co-dong-lon",
    front: `<p class="q">Cổ đông lớn là người sở hữu cổ phiếu có quyền biểu quyết của công ty đại chúng:</p><p class="q">A. Từ 5% trở lên<br>B. Từ 5% trở lên và nắm giữ liên tục ít nhất 6 tháng tại một công ty đại chúng<br>C. Từ 10% trở lên<br>D. Từ 15% trở lên</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
<li>Cổ đông lớn: sở hữu từ 5% cổ phiếu có quyền biểu quyết (khoản 18 Điều 4).</li>
<li>Không yêu cầu nắm giữ 6 tháng.</li>
</ul>
<p class="src">Nguồn: slide 53; Luật Chứng khoán 2019 (khoản 18 Điều 4)</p>`
  },
  {
    id: "rg-cd1-s54-sgdc-to-chuc-thi-truong",
    front: `<p class="q">Theo quy định hiện hành, Sở Giao dịch Chứng khoán tổ chức thị trường giao dịch cho loại chứng khoán nào sau đây?</p>
<p class="q">A. Tín phiếu kho bạc<br>B. Hợp đồng bảo hiểm<br>C. Cổ phiếu của công ty cổ phần chưa đại chúng<br>D. Chứng quyền có bảo đảm</p>`,
    back: `<p class="tag">Đáp án: D</p>
<ul>
<li>Sở tổ chức thị trường cho chứng khoán đủ điều kiện niêm yết, chứng khoán doanh nghiệp nhà nước cổ phần hóa, chưa đủ điều kiện niêm yết, khởi nghiệp sáng tạo, phái sinh và loại Chính phủ quy định (khoản 1 Điều 42); chứng quyền có bảo đảm thuộc diện.</li>
<li>Tín phiếu kho bạc, hợp đồng bảo hiểm, cổ phiếu chưa đại chúng: không thuộc.</li>
</ul>
<p class="src">Nguồn: slide 54; Luật Chứng khoán 2019 (khoản 1 Điều 42)</p>`
  },
  {
    id: "rg-cd1-s55-phuong-an-su-dung-von",
    front: `<p class="q">Theo Luật Chứng khoán 2019 (sửa đổi bởi Luật số 56/2024/QH15), tổ chức chào bán chứng khoán ra công chúng phải có phương án sử dụng vốn thu được từ đợt chào bán:</p>
<p class="q">A. Được phê duyệt và thông qua bởi Hội đồng quản trị<br>B. Thuộc thẩm quyền của Ban Giám đốc/Ban Điều hành<br>C. Được Đại hội đồng cổ đông thông qua<br>D. Được Ủy ban Chứng khoán Nhà nước phê duyệt phương án</p>`,
    back: `<p class="tag">Đáp án: C</p>
<ul>
<li>Phương án phát hành và sử dụng vốn phải được Đại hội đồng cổ đông thông qua (điểm c khoản 1 Điều 15).</li>
<li>Ủy ban Chứng khoán Nhà nước không phê duyệt phương án.</li>
</ul>
<p class="src">Nguồn: slide 55; Luật Chứng khoán 2019 (điểm c khoản 1 Điều 15; Luật số 56/2024/QH15)</p>`
  },
  {
    id: "rg-cd1-s56-cong-bo-thong-tin-bat-thuong",
    front: `<p class="q">Công ty đại chúng có trách nhiệm công bố thông tin bất thường trong thời hạn:</p>
<p class="q">A. 12 giờ<br>B. 24 giờ<br>C. 36 giờ<br>D. 48 giờ</p>`,
    back: `<p class="tag">Đáp án: B, 24 giờ</p>
<ul>
<li>Công ty đại chúng công bố sự kiện bất thường trong 24 giờ kể từ khi xảy ra sự kiện (Thông tư 96/2020/TT-BTC).</li>
<li>Một số nghĩa vụ khác có thời hạn riêng trong Thông tư 96/2020/TT-BTC.</li>
</ul>
<p class="src">Nguồn: slide 56; Thông tư 96/2020/TT-BTC (Điều 11) (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd1-s57-to-chuc-kinh-doanh-chung-khoan",
    front: `<p class="q">Tổ chức nào dưới đây không thuộc hệ thống các tổ chức kinh doanh chứng khoán?</p>
<p class="q">A. Công ty chứng khoán<br>B. Công ty quản lý quỹ đầu tư chứng khoán<br>C. Quỹ đầu tư chứng khoán<br>D. Ngân hàng thương mại</p>`,
    back: `<p class="tag">Đáp án: C, Quỹ đầu tư chứng khoán</p>
<ul>
<li>Quỹ là tài sản do công ty quản lý quỹ quản lý, không trực tiếp kinh doanh chứng khoán.</li>
<li>Công ty chứng khoán, công ty quản lý quỹ là tổ chức kinh doanh chứng khoán (Chương VI).</li>
<li>Ngân hàng thương mại tham gia với tư cách thành viên lưu ký/giao dịch đặc biệt/thanh toán.</li>
</ul>
<p class="src">Nguồn: slide 57; Luật Chứng khoán 2019 (Chương VI; Điều 47, Điều 56)</p>`
  },
  {
    id: "rg-cd1-s58-thanh-vien-luu-ky",
    front: `<p class="q">Tổ chức nào là thành viên lưu ký của Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam?</p>
<p class="q">1. Các công ty đại chúng niêm yết<br>2. Công ty chứng khoán và ngân hàng thương mại được Ủy ban Chứng khoán Nhà nước cấp Giấy chứng nhận đăng ký hoạt động lưu ký chứng khoán và được Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam chấp thuận<br>3. Chỉ công ty chứng khoán<br>4. Nhà đầu tư</p>`,
    back: `<p class="tag">Đáp án: 2</p>
<ul>
<li>Thành viên lưu ký: công ty chứng khoán, ngân hàng thương mại, chi nhánh ngân hàng nước ngoài có Giấy chứng nhận đăng ký hoạt động lưu ký của Ủy ban và được Tổng công ty chấp thuận (khoản 1 Điều 56).</li>
<li>1, 3, 4 sai: công ty đại chúng niêm yết, chỉ công ty chứng khoán, nhà đầu tư.</li>
</ul>
<p class="src">Nguồn: slide 58; Luật Chứng khoán 2019 (khoản 1 Điều 56)</p>`
  },
  {
    id: "rg-cd1-s59-thanh-tra-ubcknn",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước có quyền gì trong thanh tra, kiểm tra tổ chức kinh doanh chứng khoán?</p>
<p class="q">A. Quyết định khởi tố hình sự<br>B. Kiểm tra công tác bảo vệ bí mật nhà nước liên quan đến hoạt động của tổ chức kinh doanh chứng khoán<br>C. Truy thu thuế<br>D. Yêu cầu tổ chức, cá nhân đến làm việc liên quan đến nội dung thanh tra, kiểm tra</p>`,
    back: `<p class="tag">Đáp án: D</p>
<ul>
<li>Ủy ban được yêu cầu cung cấp thông tin, tài liệu và đến làm việc trong thanh tra, kiểm tra (Điều 9).</li>
<li>Khởi tố thuộc cơ quan điều tra/Viện kiểm sát; truy thu thuế thuộc cơ quan thuế; bảo vệ bí mật nhà nước không phải quyền này.</li>
</ul>
<p class="src">Nguồn: slide 59; Luật Chứng khoán 2019 (Điều 9)</p>`
  },
  {
    id: "rg-cd1-s60-hanh-vi-phu-hop",
    front: `<p class="q">Hành vi nào sau đây là phù hợp với quy định của pháp luật chứng khoán?</p>
<p class="q">A. Sử dụng thông tin nội bộ để mua bán chứng khoán<br>B. Gọi điện thoại yêu cầu công ty chứng khoán nơi mình mở tài khoản để đặt lệnh mua chứng khoán<br>C. Nhà đầu tư trực tiếp ký hợp đồng với nhân viên có chứng chỉ hành nghề của công ty chứng khoán để ủy thác việc mua bán chứng khoán<br>D. Công ty chứng khoán nhận ủy quyền của khách hàng thực hiện chuyển tiền nội bộ giữa các tài khoản của các khách hàng trong công ty chứng khoán</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
<li>B đúng: đặt lệnh qua điện thoại với công ty nơi mở tài khoản là giao dịch thông thường.</li>
<li>A sai: dùng thông tin nội bộ (khoản 2 Điều 12). C sai: hợp đồng với công ty, không với nhân viên (khoản 4 Điều 89). D sai: không tự chuyển tiền giữa tài khoản khách hàng (khoản 5 Điều 12).</li>
</ul>
<p class="src">Nguồn: slide 60; Luật Chứng khoán 2019 (Điều 12, Điều 89)</p>`
  },
  {
    id: "rg-cd1-s61-sgdc-viet-nam",
    front: `<p class="q">Sở Giao dịch Chứng khoán Việt Nam là:</p>
<p class="q">A. Doanh nghiệp tư nhân<br>B. Công ty cổ phần<br>C. Nhà nước nắm giữ trên 50% vốn điều lệ<br>D. Cơ quan quản lý nhà nước về tổ chức thị trường giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: C</p>
<ul>
<li>Doanh nghiệp do Nhà nước nắm giữ trên 50% vốn/cổ phần biểu quyết, hoạt động theo Luật Chứng khoán và Luật Doanh nghiệp (khoản 1 Điều 43).</li>
<li>Hình thức do Thủ tướng quyết định; Sở chịu quản lý, giám sát của Ủy ban, không phải cơ quan quản lý nhà nước.</li>
</ul>
<p class="src">Nguồn: slide 61; Luật Chứng khoán 2019 (khoản 1 Điều 43)</p>`
  },
  {
    id: "rg-cd1-s62-thanh-vien-giao-dich",
    front: `<p class="q">Thành viên giao dịch trên Sở Giao dịch Chứng khoán bao gồm:</p>
<p class="q">A. Công ty đại chúng<br>B. Công ty chứng khoán<br>C. Công ty niêm yết trên Sở Giao dịch Chứng khoán<br>D. Nhà đầu tư chứng khoán</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
<li>Thành viên giao dịch là công ty chứng khoán được Sở chấp thuận (khoản 1 Điều 47); thành viên giao dịch đặc biệt gồm ngân hàng thương mại, chi nhánh ngân hàng nước ngoài, tổ chức khác được chấp thuận.</li>
<li>Công ty đại chúng, công ty niêm yết, nhà đầu tư: không phải.</li>
</ul>
<p class="src">Nguồn: slide 62; Luật Chứng khoán 2019 (khoản 1 Điều 47)</p>`
  },
  {
    id: "rg-cd1-s63-cong-ty-dai-chung-30-ty",
    front: `<p class="q">Theo Luật Chứng khoán 2019, công ty đại chúng là công ty cổ phần có vốn điều lệ đã góp từ bao nhiêu trở lên?</p>
<p class="q">A. 10 tỷ đồng<br>B. 30 tỷ đồng<br>C. 50 tỷ đồng<br>D. 100 tỷ đồng</p>`,
    back: `<p class="tag">30 tỷ đồng</p>
<ul>
<li>Công ty cổ phần: vốn điều lệ từ 30 tỷ đồng, vốn chủ sở hữu từ 30 tỷ đồng, tối thiểu 10% cổ phiếu biểu quyết do từ 100 nhà đầu tư ngoài cổ đông lớn nắm (điểm a khoản 1 Điều 32).</li>
<li>Chào bán lần đầu thành công qua đăng ký Ủy ban cũng là công ty đại chúng (điểm b khoản 1 Điều 32).</li>
</ul>
<p class="src">Nguồn: slide 63; Luật Chứng khoán 2019 (khoản 1 Điều 32)</p>`
  },
  {
    id: "rg-cd1-s64-chao-ban-them-dieu-kien",
    front: `<p class="q">Tổ chức chào bán thêm cổ phiếu ra công chúng phải đáp ứng điều kiện có kết quả hoạt động kinh doanh của năm liền trước năm đăng ký chào bán:</p>
<p class="q">A. Có lãi, đồng thời không có lỗ lũy kế tính đến năm đăng ký chào bán<br>B. Không có lỗ lũy kế tính đến thời điểm nộp hồ sơ đăng ký chào bán với Ủy ban Chứng khoán Nhà nước<br>C. Không có khoản vay ngân hàng quá hạn<br>D. Không có vi phạm về thuế</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
<li>Năm liền trước năm đăng ký phải có lãi, không lỗ lũy kế tính đến năm đăng ký (điểm b khoản 2 Điều 15).</li>
<li>Các phương án còn lại không phải điều kiện.</li>
</ul>
<p class="src">Nguồn: slide 64; Luật Chứng khoán 2019 (điểm b khoản 2 Điều 15)</p>`
  },
  {
    id: "rg-cd1-s65-dieu-kien-chao-ban-ra-cong-chung",
    front: `<p class="q">Theo Luật Chứng khoán 2019, đâu là một trong các điều kiện chào bán chứng khoán ra công chúng?</p>
<p class="q">A. Có vốn điều lệ đã góp tại thời điểm đăng ký chào bán từ 20 tỷ đồng trở lên<br>B. Có tối thiểu 15% số cổ phiếu có quyền biểu quyết của tổ chức phát hành phải được bán cho ít nhất 100 nhà đầu tư không phải là cổ đông lớn<br>C. Có phương án phát hành và phương án sử dụng vốn thu được từ đợt chào bán được Đại hội đồng cổ đông thông qua<br>D. Có hợp đồng bảo lãnh phát hành chứng khoán</p>`,
    back: `<p class="tag">Đáp án: C</p>
<ul>
<li>Có phương án phát hành, sử dụng vốn được Đại hội đồng cổ đông thông qua (điểm c khoản 1 Điều 15).</li>
<li>Vốn 30 tỷ, không phải 20 tỷ; 15%/100 nhà đầu tư ngoài cổ đông lớn chỉ cho lần đầu (điểm d khoản 1 Điều 15); bảo lãnh không bắt buộc.</li>
</ul>
<p class="src">Nguồn: slide 65; Luật Chứng khoán 2019 (khoản 1, khoản 2 Điều 15)</p>`
  },
  {
    id: "rg-cd1-s66-khong-phai-chung-khoan-phai-sinh",
    front: `<p class="q">Theo Luật Chứng khoán 2019, loại chứng khoán nào sau đây KHÔNG được coi là chứng khoán phái sinh?</p>
<p class="q">A. Hợp đồng quyền chọn<br>B. Hợp đồng tương lai<br>C. Hợp đồng kỳ hạn<br>D. Cổ phiếu ưu đãi biểu quyết</p>`,
    back: `<p class="tag">Đáp án: D</p>
<ul>
<li>Cổ phiếu ưu đãi biểu quyết là chứng khoán cơ sở.</li>
<li>Phái sinh gồm hợp đồng quyền chọn, hợp đồng tương lai, hợp đồng kỳ hạn (khoản 9 Điều 4).</li>
</ul>
<p class="src">Nguồn: slide 66; Luật Chứng khoán 2019 (khoản 9 Điều 4)</p>`
  },
  {
    id: "rg-cd1-s67-huy-tu-cach-cong-ty-dai-chung",
    front: `<p class="q">Công ty đại chúng bị hủy tư cách đại chúng khi:</p>
<p class="q">A. Không thực hiện công bố thông tin trong 02 năm liên tục về báo cáo tài chính năm được kiểm toán<br>B. Chậm thực hiện nghĩa vụ thuế và có yêu cầu của cơ quan thuế về việc hủy tư cách công ty đại chúng<br>C. Công ty có thông báo của Tòa án về việc mở thủ tục phá sản<br>D. Có cổ đông là nhà đầu tư chiến lược rút vốn</p>`,
    back: `<p class="tag">Đáp án: A</p>
<ul>
<li>Không công bố báo cáo tài chính năm kiểm toán trong 02 năm liên tục (điểm b khoản 1 Điều 38).</li>
<li>Khác: không còn điều kiện đại chúng (điểm a); không công bố nghị quyết Đại hội đồng cổ đông 02 năm liên tục (điểm c); không lưu ký/niêm yết 01 năm (điểm d). Thuế, phá sản, rút vốn: không thuộc.</li>
</ul>
<p class="src">Nguồn: slide 67; Luật Chứng khoán 2019 (khoản 1 Điều 38)</p>`
  },
  {
    id: "rg-cd1-s68-tham-quyen-xu-phat",
    front: `<p class="q">Theo Điều 47 Nghị định 156/2020/NĐ-CP hiện hành, chức danh nào có thẩm quyền xử phạt vi phạm hành chính trong lĩnh vực chứng khoán, và mức phạt tối đa của Giám đốc Sở Tài chính là bao nhiêu?</p>`,
    back: `<p class="tag">Theo chức danh:</p>
<ul>
<li>Giám đốc Sở Tài chính/Chánh Thanh tra/Trưởng đoàn kiểm tra: cảnh cáo/đình chỉ/tước chứng chỉ; tối đa 2.400.000.000/1.200.000.000 đồng (tổ chức/cá nhân).</li>
<li>Trưởng đoàn thanh tra: 1.500.000.000/750.000.000 đồng, tịch thu tang vật.</li>
<li>Chủ tịch Ủy ban/Chủ tịch Ủy ban nhân dân cấp tỉnh: mức tối đa.</li>
<li>Nghị định 306/2025/NĐ-CP hiệu lực 09/01/2026 bổ sung các chức danh trên.</li>
</ul>
<p class="src">Nguồn: slide 68; Điều 47 Nghị định 156/2020/NĐ-CP; Nghị định 128/2021/NĐ-CP; Nghị định 306/2025/NĐ-CP (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd2-s13-dang-ky-ctdc-va-chao-ban-lan-dau",
    front: `<p class="q">Phân biệt hồ sơ đăng ký công ty đại chúng với hồ sơ đăng ký chào bán cổ phiếu lần đầu ra công chúng: điều kiện và thành phần hồ sơ khác nhau thế nào?</p>`,
    back: `<p class="tag">CTĐC: Điều 32; IPO chặt hơn</p>
<ul>
<li><strong>1 · CTĐC:</strong> vốn đã góp, vốn chủ sở-hữu, cơ-cấu cổ-đông; hồ-sơ theo luật-định.</li>
<li><strong>2 · IPO:</strong> PA phát-hành/sử-dụng vốn qua ĐHĐCĐ; tỷ-lệ bán ngoài cổ-đông lớn; cam-kết nắm-giữ cổ-đông lớn; hồ-sơ gồm cáo-bạch, BCTC 02 năm đã kiểm-toán.</li>
<li>IPO thành-công qua ĐK với UBCKNN → thành CTĐC (điểm b khoản 1 Điều 32).</li>
</ul>
<p class="src">Nguồn: slide 13, Luật Chứng khoán 2019 (Điều 32), Thông tư 19/2025/TT-BTC sửa bởi Thông tư 80/2026/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s10-11-dieu-kien-dinh-luong-ctdc",
    front: `<p class="q">Công ty cổ phần trở thành công ty đại chúng theo điều kiện định lượng nào? Khác công ty cổ phần thông thường ở điểm gì?</p>`,
    back: `<p class="tag">CTĐC: điểm a khoản 1 Điều 32</p>
<ul>
<li>Vốn điều-lệ đã góp, vốn chủ sở-hữu đều ≥30 tỷ đồng.</li>
<li>≥10% cổ-phiếu biểu-quyết do ≥100 NĐT không phải cổ-đông lớn nắm-giữ.</li>
<li>CTCP thường: không vốn tối-thiểu (trừ ngành đặc-thù); cổ-đông ≥03, không giới-hạn trên.</li>
<li>CTĐC thêm nghĩa-vụ Luật Chứng khoán; CTCP thường chỉ Luật Doanh nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 10, 11, Luật Chứng khoán 2019 (điểm a khoản 1 Điều 32)</p>`
  },
  {
    id: "rg-cd2-s19-quyen-nghia-vu-ctdc-lck",
    front: `<p class="q">Ngoài quyền và nghĩa vụ của công ty cổ phần theo Luật Doanh nghiệp, công ty đại chúng còn phải thực hiện những nghĩa vụ nào theo Luật Chứng khoán?</p>`,
    back: `<p class="tag">Nghĩa-vụ riêng CTĐC (Điều 34)</p>
<ul>
<li>Thông-báo tỷ-lệ sở-hữu nước-ngoài tối-đa; nguyên-tắc 50% theo điều-ước/ngành hạn-chế/danh-mục hạn-chế tiếp-cận.</li>
<li>Đăng-ký cổ-phiếu tập-trung tại Tổng công-ty Lưu-ký/Bù-trừ Chứng-khoán Việt Nam; đăng-ký giao-dịch UPCoM.</li>
<li>Công-bố thông-tin; tuân-thủ quản-trị theo Luật Doanh nghiệp + pháp-luật chứng-khoán.</li>
</ul>
<p class="src">Nguồn: slide 19, Luật Chứng khoán 2019 (Điều 34)</p>`
  },
  {
    id: "rg-cd2-s21-dang-ky-giao-dich-30-ngay",
    front: `<p class="q">Công ty đại chúng phải đăng ký giao dịch cổ phiếu trên hệ thống giao dịch cho chứng khoán chưa niêm yết trong thời hạn bao lâu kể từ ngày Ủy ban Chứng khoán Nhà nước xác nhận hoàn tất việc đăng ký công ty đại chúng?</p><p class="q">7 ngày · 30 ngày · 06 tháng · 01 năm</p>`,
    back: `<p class="tag">Đáp án: 30 ngày</p>
<ul>
<li>CTĐC (điểm a khoản 1 Điều 32) phải đăng ký giao dịch cổ phiếu trong 30 ngày từ ngày UBCKNN xác nhận hoàn tất đăng ký CTĐC.</li>
<li>Không đăng ký lưu ký/niêm yết/đăng ký giao dịch trong 01 năm → hủy tư cách CTĐC (điểm d khoản 1 Điều 38).</li>
</ul>
<p class="src">Nguồn: slide 21, 23, Luật Chứng khoán 2019 (điểm d khoản 1 Điều 34; điểm d khoản 1 Điều 38)</p>`
  },
  {
    id: "rg-cd2-s21-22-thong-bao-ty-le-so-huu-nuoc-ngoai",
    front: `<p class="q">Công ty đại chúng phải thông báo tỷ lệ sở hữu nước ngoài tối đa trong thời hạn nào, và phải thông báo trước khi nộp hồ sơ nào?</p><p class="q">A. 07 ngày làm việc　B. 01 tháng　C. 10 ngày làm việc　D. 01 năm</p>`,
    back: `<p class="tag">Đáp án: A, 07 ngày làm-việc; báo trước hồ-sơ</p>
<ul>
<li>07 ngày làm-việc từ ngày UBCKNN xác-nhận hoàn-tất ĐK CTĐC.</li>
<li>Báo trước nộp hồ-sơ theo Nghị-định 155/2020/NĐ-CP: niêm-yết/chuyển niêm-yết, đăng-ký giao-dịch, chào-bán/phát-hành chứng-khoán, cổ-đông chào-bán cổ-phiếu; không khái-quát mọi hồ-sơ.</li>
</ul>
<p class="src">Nguồn: slide 19, 21, 22, Nghị-định 155/2020/NĐ-CP (Điều 141, đã sửa-đổi, bổ-sung) (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd2-s23-huy-tu-cach-bai-toan",
    front: `<p class="q">Bốn công ty đại chúng X, Y, Z, M (tại thời điểm 30/7/2026): X chưa công bố Báo cáo tài chính 2024, 2025 và Nghị quyết Đại hội đồng cổ đông thường niên 2025, 2026; Y đã công bố Báo cáo tài chính 2024, 2025 nhưng chưa công bố nghị quyết 2025, 2026; Z chưa công bố Báo cáo tài chính 2024, 2025 nhưng đã công bố nghị quyết 2025, 2026; M được xác nhận đăng ký năm 22/6/2025 nhưng chưa đăng ký giao dịch. Công ty nào bị hủy tư cách công ty đại chúng?</p>`,
    back: `<p class="tag">Đáp án: X, Z, M hủy; Y chưa</p>
<ul>
<li><strong>X:</strong> BCTC kiểm-toán + nghị-quyết ĐHĐCĐ thường-niên đều không CBTT 02 năm liên-tục (điểm b, c khoản 1 Điều 38).</li>
<li><strong>Z:</strong> BCTC 2024, 2025 chưa CBTT đủ 02 năm liên-tục (điểm b), dù nghị-quyết đủ.</li>
<li><strong>M:</strong> quá 01 năm (22/6/2025-30/7/2026) chưa đăng-ký giao-dịch (điểm d).</li>
<li><strong>Y:</strong> BCTC đủ 2 năm; nghị-quyết thiếu kỳ 2025, chưa đủ 02 năm liên-tục (điểm c).</li>
</ul>
<p class="src">Nguồn: slide 23, Luật Chứng khoán 2019 (khoản 1 Điều 38)</p>`
  },
  {
    id: "rg-cd2-s29-33-hai-mo-hinh-quan-tri",
    front: `<p class="q">Công ty đại chúng tổ chức quản lý theo mấy mô hình? Phân biệt Ban kiểm soát và Ủy ban kiểm toán.</p>`,
    back: `<p class="tag">Hai mô-hình quản-trị (khoản 1 Điều 137 Luật Doanh nghiệp 2020)</p>
<ul>
<li><strong>Mô-hình 1:</strong> ĐHĐCĐ, HĐQT, BKS, Giám-đốc/Tổng giám-đốc.</li>
<li><strong>Mô-hình 2:</strong> ĐHĐCĐ, HĐQT, Giám-đốc/Tổng giám-đốc; ≥20% TV HĐQT độc-lập; có UBKT thuộc HĐQT.</li>
<li><strong>BKS:</strong> ĐHĐCĐ bầu, giám-sát HĐQT/Giám-đốc/Tổng giám-đốc; TV không phải người quản-lý.</li>
<li><strong>UBKT:</strong> chuyên-môn thuộc HĐQT, HĐQT bổ-nhiệm; Chủ-tịch là TV HĐQT độc-lập, TV khác không điều-hành.</li>
</ul>
<p class="src">Nguồn: slide 29, 32, 33, Luật Doanh nghiệp 2020 (khoản 1 Điều 137), Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s35-tieu-chuan-thanh-vien-doc-lap",
    front: `<p class="q">Thành viên độc lập Hội đồng quản trị của công ty đại chúng phải đáp ứng những tiêu chuẩn nào?</p>`,
    back: `<p class="tag">5 nhóm tiêu-chuẩn TV độc-lập HĐQT</p>
<ul>
<li>Không làm-việc cho công-ty/mẹ/con; không đã làm trong ≥03 năm liền-trước.</li>
<li>Không hưởng lương/thù-lao, trừ phụ-cấp TV HĐQT.</li>
<li>Người thân (vợ/chồng, bố mẹ, con, anh/chị/em ruột) không là cổ-đông lớn/người quản-lý công-ty, công-ty con.</li>
<li>Không sở-hữu trực/gián-tiếp ≥01% cổ-phần biểu-quyết.</li>
<li>Không từng là TV HĐQT/BKS ≥05 năm liền-trước, trừ bổ-nhiệm liên-tục 02 nhiệm-kỳ.</li>
</ul>
<p class="src">Nguồn: slide 35, Thông tư 116/2020/TT-BTC, Nghị-định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd2-s37-42-ty-le-doc-lap-khong-dieu-hanh",
    front: `<p class="q">Hội đồng quản trị công ty niêm yết phải có tối thiểu bao nhiêu thành viên độc lập? Công ty đại chúng phải có tối thiểu bao nhiêu thành viên không điều hành?</p>`,
    back: `<p class="tag">Tối thiểu TV độc-lập/không điều-hành</p>
<ul>
<li><strong>Độc-lập (niêm-yết):</strong> HĐQT 03-05 TV ≥01; 06-08 ≥02; 09-11 ≥03.</li>
<li><strong>Không điều-hành (CTĐC, Nghị-định 245/2025/NĐ-CP):</strong> cùng mức 01/02/03.</li>
<li><strong>Mô-hình 2 chưa niêm-yết:</strong> độc-lập ≥1/5 TV HĐQT.</li>
<li>Slide 39, 74: nhiều CT niêm-yết Mô-hình 1 thiếu TV độc-lập.</li>
</ul>
<p class="src">Nguồn: slide 37, 39, 42, Nghị-định 155/2020/NĐ-CP (sửa bởi Nghị-định 245/2025/NĐ-CP), Luật Doanh nghiệp 2020 (Điều 137)</p>`
  },
  {
    id: "rg-cd2-s43-chu-tich-hdqt-khong-kiem-tong-giam-doc",
    front: `<p class="q">Chủ tịch Hội đồng quản trị của công ty đại chúng có được kiêm nhiệm Tổng giám đốc/Giám đốc của chính công ty đó không? Thành viên Hội đồng quản trị được đồng thời là thành viên Hội đồng quản trị tại tối đa bao nhiêu công ty khác?</p><p class="q">A. Được kiêm nhiệm; tối đa 3 công ty　B. Không được kiêm nhiệm; tối đa 5 công ty　C. Không được kiêm nhiệm; không hạn chế</p>`,
    back: `<p class="tag">Đáp án: B</p>
<ul>
<li>Chủ tịch HĐQT không kiêm Tổng giám đốc/Giám đốc của CTĐC.</li>
<li>TV HĐQT chỉ được đồng thời là TV HĐQT (hoặc Hội đồng thành viên theo Nghị định 245/2025/NĐ-CP) tại tối đa 05 công ty khác.</li>
<li>TV HĐQT: có chuyên môn, kinh nghiệm quản trị; không bắt buộc là cổ đông trừ Điều lệ khác; không thuộc diện cấm thành lập, quản lý doanh nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 43, 72, Luật Doanh nghiệp 2020, Nghị định 245/2025/NĐ-CP</p>`
  },
  {
    id: "rg-cd2-s45-46-tham-quyen-hdqt",
    front: `<p class="q">Hội đồng quản trị của công ty đại chúng có những quyền và nghĩa vụ trọng tâm nào? Hội đồng quản trị họp bao lâu một lần?</p>`,
    back: `<p class="tag">Thẩm-quyền HĐQT; họp mỗi quý</p>
<ul>
<li>Chịu trách-nhiệm trước cổ-đông; chiến-lược, kế-hoạch trung-hạn/hằng-năm.</li>
<li>Mua lại ≤10% từng loại đã bán trong 12 tháng; hợp-đồng/giao-dịch ≥35% tổng giá-trị tài-sản (trừ Điều-lệ khác).</li>
<li>Bầu/miễn-nhiệm/bãi-nhiệm Chủ-tịch HĐQT; bổ-nhiệm/miễn-nhiệm Giám-đốc/Tổng giám-đốc, người quản-lý khác theo Điều-lệ; giám-sát điều-hành hằng-ngày.</li>
<li>Kiến-nghị tổ-chức lại/giải-thể/phá-sản; quy-chế HĐQT/quản-trị trình ĐHĐCĐ; bổ-nhiệm Người phụ-trách quản-trị; báo-cáo ĐHĐCĐ thường-niên.</li>
<li>Họp ít-nhất 1/quý; có-thể bất-thường.</li>
</ul>
<p class="src">Nguồn: slide 45, 46, Luật Doanh nghiệp 2020, Thông-tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s73-chu-tich-hdqt-bks-do-ai-bau",
    front: `<p class="q">Chủ tịch Hội đồng quản trị do ai bầu? Ban kiểm soát do ai bầu? Ủy ban kiểm toán do ai bổ nhiệm?</p><p class="q">Đại hội đồng cổ đông · Hội đồng quản trị · Ủy ban kiểm toán · Ban Giám đốc/Tổng Giám đốc</p>`,
    back: `<p class="tag">Đáp án</p>
<ul>
<li><strong>Chủ tịch HĐQT:</strong> do HĐQT bầu trong số TV HĐQT.</li>
<li><strong>BKS:</strong> do ĐHĐCĐ bầu.</li>
<li><strong>UBKT và Chủ tịch UBKT:</strong> do HĐQT bổ nhiệm tại cuộc họp HĐQT.</li>
</ul>
<p class="src">Nguồn: slide 29, 33, 45, 53, 73, Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "rg-cd2-s47-nguoi-phu-trach-quan-tri",
    front: `<p class="q">Người phụ trách quản trị công ty ở công ty đại chúng là ai, do ai bổ nhiệm và có chức năng gì?</p>`,
    back: `<p class="tag">Người phụ-trách quản-trị CTĐC</p>
<ul>
<li>≥01 người, HĐQT bổ-nhiệm; hỗ-trợ quản-trị công-ty.</li>
<li>Không kiêm tổ-chức kiểm-toán đang kiểm-toán BCTC công-ty.</li>
<li>Tổ-chức họp ĐHĐCĐ/HĐQT/BKS, lập nghị-quyết; tư-vấn thủ-tục; cung-cấp thông-tin/biên-bản cho TV HĐQT, BKS; giám-sát CBTT; đầu-mối liên-lạc; bảo-mật.</li>
</ul>
<p class="src">Nguồn: slide 47, Thông tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s48-52-ban-kiem-soat",
    front: `<p class="q">Ban kiểm soát của công ty đại chúng gồm bao nhiêu người? Tiêu chuẩn Trưởng Ban kiểm soát và quyền hạn cốt lõi ra sao?</p>`,
    back: `<p class="tag">BKS CTĐC</p>
<ul>
<li>03-05 TV; nhiệm-kỳ ≤05 năm, bầu lại không-hạn-chế số nhiệm-kỳ.</li>
<li>Trưởng BKS: bằng ĐH trở lên ngành kinh-tế/tài-chính/kế-toán/kiểm-toán/luật/quản-trị kinh-doanh/liên-quan (trừ Điều-lệ cao hơn); đào-tạo một ngành trên.</li>
<li>Không là người quản-lý công-ty; không thuộc kế-toán/tài-chính; không là TV/nhân-viên tổ-chức đã kiểm-toán BCTC của công-ty trong 03 năm liền-trước; không có quan-hệ gia-đình với người quản-lý công-ty/mẹ.</li>
<li>Giám-sát HĐQT, Giám-đốc/Tổng giám-đốc; kiểm-tra tính hợp-lý/hợp-pháp/trung-thực/cẩn-trọng trong quản-lý, điều-hành, kế-toán, BCTC.</li>
<li>Đề-xuất ĐHĐCĐ phê-duyệt danh-sách tổ-chức kiểm-toán được chấp-thuận kiểm-toán BCTC; tiếp-cận thông-tin/tài-liệu công-ty.</li>
<li>Phát-hiện vi-phạm pháp-luật/Điều-lệ: thông-báo bằng văn-bản cho HĐQT trong 48 giờ, yêu-cầu chấm-dứt vi-phạm và khắc-phục hậu-quả.</li>
<li>Họp ≥02 lần/năm; ≥2/3 TV dự họp.</li>
</ul>
<p class="src">Nguồn: slide 48-52, Luật Doanh nghiệp 2020, Thông-tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s53-55-uy-ban-kiem-toan",
    front: `<p class="q">Ủy ban kiểm toán của công ty đại chúng theo Mô hình 2 gồm những ai? Có quyền hạn chính gì?</p>`,
    back: `<p class="tag">Ủy-ban kiểm-toán (Mô-hình 2)</p>
<ul>
<li>≥02 TV; Chủ-tịch là TV HĐQT độc-lập, TV khác là TV HĐQT không điều-hành; HĐQT bổ-nhiệm tại cuộc họp HĐQT.</li>
<li>TV có kiến-thức kế-toán/kiểm-toán, hiểu pháp-luật và hoạt-động công-ty; Chủ-tịch bằng ĐH trở lên ngành kinh-tế/tài-chính/kế-toán/kiểm-toán/luật/quản-trị kinh-doanh (trừ Điều-lệ cao hơn); không thuộc kế-toán/tài-chính; không là TV/nhân-viên tổ-chức kiểm-toán BCTC trong 03 năm liền-trước.</li>
<li>Giám-sát tính trung-thực của BCTC và công-bố thông-tin kết-quả tài-chính; rà-soát hệ-thống kiểm-soát nội-bộ và quản-lý rủi-ro.</li>
<li>Rà-soát giao-dịch với người có liên-quan thuộc thẩm-quyền HĐQT/ĐHĐCĐ, đưa khuyến-nghị; giám-sát bộ-phận kiểm-toán nội-bộ.</li>
<li>Kiến-nghị công-ty kiểm-toán độc-lập, mức thù-lao và điều-khoản hợp-đồng kiểm-toán; giám-sát tuân-thủ pháp-luật/quy-định nội-bộ. Họp ≥02 lần/năm.</li>
</ul>
<p class="src">Nguồn: slide 53-55, Luật Doanh nghiệp 2020, Thông-tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s57-65-xung-dot-loi-ich-giao-dich-lien-quan",
    front: `<p class="q">Giao dịch với người có liên quan ở công ty đại chúng bị kiểm soát thế nào? Ngưỡng 35% và 10% khác nhau ra sao?</p>`,
    back: `<p class="tag">Ngăn xung-đột lợi-ích; ngưỡng duyệt</p>
<ul>
<li>TV HĐQT/BKS, Giám-đốc/Tổng giám-đốc, người quản-lý khác: công-khai lợi-ích liên-quan; chỉ dùng tin chức-vụ vì lợi-ích CTĐC; cấm dùng/tiết-lộ tin nội-bộ cho giao-dịch liên-quan.</li>
<li>TV HĐQT cấm biểu-quyết giao-dịch lợi cho mình/người liên-quan của mình.</li>
<li>Cấm cho-vay/bảo-lãnh cổ-đông cá-nhân và người liên-quan của họ (trừ CTĐC là tổ-chức tín-dụng); hạn-chế tương-tự với tổ-chức liên-quan của cổ-đông tổ-chức.</li>
<li>≥35% tổng giá-trị tài-sản (hoặc lũy-kế 12 tháng ≥35%) với TV HĐQT/BKS, Giám-đốc/Tổng giám-đốc, người quản-lý khác, cổ-đông >10% vốn phổ-thông, người liên-quan → ĐHĐCĐ chấp-thuận; <35% HĐQT.</li>
<li>Vay/bán tài-sản >10% tổng giá-trị với cổ-đông ≥51% biểu-quyết/người liên-quan → ĐHĐCĐ chấp-thuận.</li>
</ul>
<p class="src">Nguồn: slide 57, 58, 62-65, Luật Doanh nghiệp 2020, Thông-tư 116/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd2-s59-61-nguoi-co-lien-quan-nguoi-noi-bo",
    front: `<p class="q">“Người có liên quan” theo Luật Chứng khoán gồm những trường hợp nào? “Người nội bộ” gồm những ai?</p>`,
    back: `<p class="tag">Người có liên-quan; người nội-bộ</p>
<ul>
<li><strong>Liên-quan:</strong> DN và người nội-bộ của DN (tương-tự quỹ đại-chúng, công-ty đầu-tư chứng-khoán đại-chúng); sở-hữu trên 10% cổ-phiếu biểu-quyết/vốn-góp; trực/gián-tiếp kiểm-soát, bị kiểm-soát hoặc cùng kiểm-soát; thân-nhân: bố-đẻ/mẹ-đẻ/bố-nuôi/mẹ-nuôi/bố-chồng/mẹ-chồng/bố-vợ/mẹ-vợ, vợ/chồng/con-đẻ/con-nuôi/con-dâu/con-rể, anh-ruột/chị-ruột/em-ruột/anh-rể/em-rể/chị-dâu/em-dâu; quản-lý quỹ với quỹ được quản-lý; hợp-đồng đại-diện; diện Luật Doanh nghiệp (mẹ/con, người chi-phối).</li>
<li><strong>Nội-bộ:</strong> Chủ-tịch HĐQT/Hội-đồng thành-viên/Chủ-tịch công-ty, TV HĐQT/Hội-đồng thành-viên, người đại-diện theo pháp-luật, Tổng giám-đốc/Giám-đốc, Phó Tổng giám-đốc/Phó Giám-đốc, Giám-đốc tài-chính, Kế-toán trưởng, chức-danh tương-đương do ĐHĐCĐ bầu/HĐQT bổ-nhiệm.</li>
<li>Trưởng/TV BKS, TV Ban kiểm-toán nội-bộ, thư-ký công-ty, người phụ-trách quản-trị công-ty, người được ủy-quyền công-bố thông-tin.</li>
</ul>
<p class="src">Nguồn: slide 59-61, Luật Chứng khoán 2019 (Điều 4), Luật Doanh nghiệp 2020 (Điều 4)</p>`
  },
  {
    id: "rg-cd2-s67-69-dhdcd-thuong-nien",
    front: `<p class="q">Đại hội đồng cổ đông thường niên của công ty đại chúng phải họp trong thời hạn nào? Thẩm quyền quyết định nào của Đại hội đồng cổ đông dễ bị nhầm với Hội đồng quản trị?</p>`,
    back: `<p class="tag">ĐHĐCĐ thường-niên: thời-hạn, thẩm-quyền</p>
<ul>
<li>Họp mỗi năm 1 lần, trong 04 tháng từ kết-thúc năm tài-chính; gia-hạn ≤06 tháng.</li>
<li>Mọi cổ-đông biểu-quyết; quyết-định cao-nhất: định-hướng phát-triển; loại/số cổ-phần chào-bán từng loại; cổ-tức năm từng loại.</li>
<li>Bầu/miễn-nhiệm/bãi-nhiệm TV HĐQT/BKS; đầu-tư/bán tài-sản ≥35% tổng giá-trị (trừ Điều-lệ khác); tổ-chức lại/giải-thể.</li>
<li>Thông-qua: kế-hoạch kinh-doanh năm, BCTC năm, báo-cáo quản-trị HĐQT/BKS, cổ-tức từng cổ-phần.</li>
<li>TV HĐQT/BKS phải dự trả-lời cổ-đông; bất-khả-kháng báo-cáo bằng văn-bản.</li>
</ul>
<p class="src">Nguồn: slide 67-69, Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "rg-cd3-01",
    front: `<p class="q">Công ty chứng khoán là gì? Được cấp phép thực hiện những nghiệp vụ kinh doanh nào, và có điều kiện lồng nhau ra sao giữa các nghiệp vụ?</p>`,
    back: `<p class="tag">Khái niệm và điều kiện lồng nhau</p>
<ul>
<li>Doanh nghiệp kinh doanh chứng khoán, thực hiện một/số/toàn bộ bốn nghiệp vụ: môi giới, tự doanh, bảo lãnh phát hành, tư vấn đầu tư chứng khoán.</li>
<li>Chỉ cấp tự doanh khi đã có môi giới; chỉ cấp bảo lãnh khi có tự doanh; tư vấn cấp độc lập.</li>
</ul>
<p class="src">Nguồn: slide 5, 16, 17 · Luật Chứng khoán 2019 (khoản 29 đến 32 Điều 4; Điều 72)</p>`
  },
  {
    id: "rg-cd3-02",
    front: `<p class="q">Công ty chứng khoán có vị trí như thế nào trên thị trường chứng khoán Việt Nam? Việt Nam đang áp dụng mô hình tổ chức kinh doanh chứng khoán nào?</p>`,
    back: `<p class="tag">Mô hình chuyên doanh</p>
<ul>
<li>Ba khối: quản lý (Ủy ban Chứng khoán Nhà nước, Sở giao dịch, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam); trung gian (công ty chứng khoán, quản lý quỹ); nhà đầu tư.</li>
<li>Pháp nhân chuyên doanh riêng, không qua ngân hàng thương mại; ngân hàng, bảo hiểm góp vốn đạt tỷ lệ Điều 74 (thẻ cd3-05).</li>
</ul>
<p class="src">Nguồn: slide 6, 8, 29 · Luật Chứng khoán 2019 (Điều 74)</p>`
  },
  {
    id: "rg-cd3-03",
    front: `<p class="q">Công ty chứng khoán được tổ chức theo loại hình doanh nghiệp nào? Điều kiện về cơ cấu cổ đông, thành viên góp vốn là gì?</p>`,
    back: `<p class="tag">Loại hình, vốn góp tối thiểu</p>
<ul>
<li>Cổ phần: tối thiểu 02 cổ đông sáng lập, đều tổ chức.</li>
<li>Một thành viên: chủ là bảo hiểm, ngân hàng hoặc tổ chức nước ngoài đạt khoản 2 Điều 77.</li>
<li>Tổ chức góp ≥65% vốn điều lệ; bảo hiểm/ngân hàng ≥30%.</li>
</ul>
<p class="src">Nguồn: slide 8, 9 · Luật Chứng khoán 2019 (khoản 3 Điều 74; Điều 77)</p>`
  },
  {
    id: "rg-cd3-04",
    front: `<p class="q">Vốn điều lệ tối thiểu để cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán theo từng nghiệp vụ là bao nhiêu?</p>`,
    back: `<p class="tag">Vốn điều lệ tối thiểu</p>
<ul>
<li>Môi giới 25 tỷ; tự doanh 50 tỷ; bảo lãnh 165 tỷ; tư vấn 10 tỷ. Nhiều nghiệp vụ cộng tổng mức.</li>
<li>120 tỷ: vốn chi nhánh nước ngoài, không phải lưu ký nội.</li>
<li>Phái sinh: tự doanh trên 600 tỷ, tư vấn 250 tỷ, kết hợp 800 tỷ.</li>
</ul>
<p class="src">Nguồn: slide 17, 19, 20, 22, 24 · Luật Chứng khoán 2019 (khoản 1 Điều 74); Nghị định 155/2020/NĐ-CP (Điều 175) (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd3-05",
    front: `<p class="q">Điều kiện đối với cổ đông, thành viên góp vốn thành lập công ty chứng khoán gồm những gì? Cổ phần của cổ đông sáng lập bị hạn chế chuyển nhượng như thế nào?</p>`,
    back: `<p class="tag">Điều kiện sáng lập</p>
<ul>
<li>Cá nhân: không cấm lập/quản lý doanh nghiệp (Luật Doanh nghiệp).</li>
<li>Tổ chức: pháp nhân hợp pháp; lãi 02 năm liền trước; báo cáo kiểm toán chấp nhận toàn phần; nước ngoài Điều 77.</li>
<li>Sở hữu ≥10% một công ty (kèm liên quan) không >5% công ty khác.</li>
<li>Không chuyển nhượng 03 năm từ cấp phép, trừ lẫn nhau.</li>
</ul>
<p class="src">Nguồn: slide 9 · Luật Chứng khoán 2019 (khoản 2 Điều 74; khoản 4 Điều 91)</p>`
  },
  {
    id: "rg-cd3-06",
    front: `<p class="q">Điều kiện về nhân sự và cơ sở vật chất để được cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán là gì? Tổng Giám đốc (Giám đốc) công ty chứng khoán phải đạt tiêu chuẩn nào?</p>`,
    back: `<p class="tag">Nhân sự và Tổng Giám đốc</p>
<ul>
<li>Tổng Giám đốc; ≥03 nhân viên chứng chỉ/nghiệp vụ; ≥01 kiểm soát tuân thủ; trụ sở, vật chất đạt.</li>
<li>Không truy cứu hình sự/án tù/cấm hành nghề; không xử phạt chứng khoán 06 tháng qua.</li>
<li>≥02 năm kinh nghiệm tài chính/chứng khoán/ngân hàng/bảo hiểm (hoặc tài chính/kế toán/đầu tư doanh nghiệp); chứng chỉ phân tích tài chính/quản lý quỹ.</li>
</ul>
<p class="src">Nguồn: slide 9, 17 · Luật Chứng khoán 2019 (khoản 4 và 5 Điều 74)</p>`
  },
  {
    id: "rg-cd3-07",
    front: `<p class="q">Hồ sơ đề nghị cấp Giấy phép thành lập và hoạt động kinh doanh chứng khoán cần gồm những nhóm tài liệu nào? Luật quy định thời hạn xử lý hồ sơ đầy đủ, hợp lệ là bao lâu?</p>`,
    back: `<p class="tag">Hồ sơ cấp phép</p>
<ul>
<li>Giấy đề nghị; thuyết minh vật chất; phương án nhân sự/hoạt động; dự thảo điều lệ; vốn, kinh doanh cổ đông, quản lý.</li>
<li>Hợp lệ: 30 ngày cấp/từ chối văn bản nêu lý do; mốc slide 20, 30 nguyên tắc/90 ngày không gộp — Điều 176–180 Nghị định 155/2020.</li>
<li>Cấp phép rồi mới đăng ký doanh nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 9 · Luật Chứng khoán 2019 (khoản 1 Điều 71; khoản 2 Điều 79)</p>`
  },
  {
    id: "rg-cd3-08",
    front: `<p class="q">Công ty chứng khoán phải được Ủy ban Chứng khoán Nhà nước chấp thuận bằng văn bản trước khi thực hiện những hoạt động tổ chức nào?</p>`,
    back: `<p class="tag">Chấp thuận trước</p>
<ul>
<li>Tạm ngừng (trừ bất khả kháng); chào bán/niêm yết chứng khoán riêng nước ngoài; đầu tư gián tiếp nước ngoài.</li>
<li>Thành lập/đóng chi nhánh, văn phòng đại diện, công ty con nước ngoài, phòng giao dịch; đổi nghiệp vụ chi nhánh; đổi tên/địa điểm.</li>
<li>Vay mua, cho vay chứng khoán, ứng trước tiền bán.</li>
<li>Thêm/bớt nghiệp vụ, đổi vốn/đại diện: điều chỉnh Giấy phép.</li>
</ul>
<p class="src">Nguồn: slide 9 · Luật Chứng khoán 2019 (Điều 79, Điều 87)</p>`
  },
  {
    id: "rg-cd3-09",
    front: `<p class="q">Nguyên tắc tổ chức và hoạt động của công ty chứng khoán gồm những nội dung nào?</p>`,
    back: `<p class="tag">Nguyên tắc hoạt động</p>
<ul>
<li>Đạo đức nghề nghiệp; tách tài sản công ty/khách tránh xung đột lợi ích.</li>
<li>Chi nhánh/phòng giao dịch/văn phòng đại diện thuộc công ty; tuân thủ quản trị công ty.</li>
<li>Hội đồng/Ban Giám đốc không kiêm nhiệm công ty khác.</li>
<li>Không dùng tiền khách; vốn khả dụng ≥180%; quy trình, kiểm soát nội bộ, quản trị rủi ro.</li>
</ul>
<p class="src">Nguồn: slide 10 · Luật Chứng khoán 2019 (khoản 1 Điều 89; Điều 92)</p>`
  },
  {
    id: "rg-cd3-10",
    front: `<p class="q">Cơ cấu tổ chức của công ty chứng khoán gồm khối nghiệp vụ (front office), khối phụ trợ (back office) và các đơn vị trực thuộc nào? Văn phòng đại diện có được kinh doanh chứng khoán không?</p>`,
    back: `<p class="tag">Cơ cấu tổ chức</p>
<ul>
<li>Nghiệp vụ: môi giới/tự doanh/bảo lãnh phát hành/tư vấn tài chính và đầu tư.</li>
<li>Phụ trợ: nghiên cứu-phát triển, phân tích-thị trường, tin học, pháp chế, kế toán/thanh toán/kiểm soát nội bộ, hành chính-nhân sự.</li>
<li>Phòng giao dịch: môi giới/tư vấn/lưu ký/phân phối (bỏ đại lý nhận lệnh); chi nhánh ủy quyền đúng phép; văn phòng đại diện không kinh doanh.</li>
</ul>
<p class="src">Nguồn: slide 12, 13, 14 · Luật Chứng khoán 2019 (Điều 87)</p>`
  },
  {
    id: "rg-cd3-11",
    front: `<p class="q">Chứng chỉ hành nghề chứng khoán gồm những loại nào? Cá nhân được cấp chứng chỉ hành nghề chứng khoán phải đáp ứng điều kiện gì?</p>`,
    back: `<p class="tag">Ba loại chứng chỉ hành nghề</p>
<ul>
<li>Môi giới chứng khoán; phân tích tài chính; quản lý quỹ.</li>
<li>Năng lực dân sự đầy đủ; không truy cứu hình sự/cấm hành nghề; đại học trở lên, chuyên môn chứng khoán; đạt thi sát hạch đúng loại (pháp luật, nghiệp vụ).</li>
<li>Nước ngoài: đạt thi pháp luật Việt Nam. Nhân viên: chứng chỉ đúng nghiệp vụ.</li>
</ul>
<p class="src">Nguồn: slide 16 · Luật Chứng khoán 2019 (khoản 2 Điều 89; Điều 97, Điều 98)</p>`
  },
  {
    id: "rg-cd3-12",
    front: `<p class="q">Nghiệp vụ môi giới chứng khoán là gì? Nêu quy trình thực hiện và các hành vi bị cấm khi làm môi giới.</p>`,
    back: `<p class="tag">Môi giới chứng khoán</p>
<ul>
<li>Trung gian mua/bán chứng khoán; vốn 25 tỷ, nhân sự chứng chỉ, vật chất.</li>
<li>Mở tài khoản, lập lệnh, nhập lệnh (quầy/sàn/trực tuyến/chi nhánh), thông báo, theo dõi.</li>
<li>Cấm: ý kiến tăng/giảm giá sai lôi kéo; hứa lãi suất/lợi nhuận; điểm ngoài phép; chưa ủy quyền; lộ tin khách hàng.</li>
</ul>
<p class="src">Nguồn: slide 17, 18 · Luật Chứng khoán 2019 (khoản 29 Điều 4; Điều 86, Điều 89, Điều 91); Thông tư 121/2020/TT-BTC (Điều 13–20)</p>`
  },
  {
    id: "rg-cd3-13",
    front: `<p class="q">Nghiệp vụ tự doanh chứng khoán là gì? Điều kiện thực hiện và yêu cầu tách biệt với môi giới như thế nào?</p>`,
    back: `<p class="tag">Tự doanh</p>
<ul>
<li>Tự mua bán kiếm lợi nhuận/bình ổn giá/tạo lập thị trường; khác cổ phiếu quỹ/sửa lỗi.</li>
<li>Môi giới trước; vốn ≥50 tỷ; chứng chỉ tự doanh.</li>
<li>Tách tài khoản tự doanh/khách; ưu tiên lệnh khách. Phân tích top-down, chiến lược ngắn/trung/dài, quyết định đầu tư (thẻ cd3-17).</li>
</ul>
<p class="src">Nguồn: slide 19 · Luật Chứng khoán 2019 (khoản 30 Điều 4; khoản 2 Điều 72; khoản 5 Điều 89); Thông tư 121/2020/TT-BTC (Điều 22)</p>`
  },
  {
    id: "rg-cd3-14",
    front: `<p class="q">Nghiệp vụ bảo lãnh phát hành chứng khoán là gì? Nêu điều kiện thực hiện, giới hạn tổng giá trị hợp đồng bảo lãnh và hạn chế về quan hệ giữa công ty chứng khoán với tổ chức phát hành.</p>`,
    back: `<p class="tag">Bảo lãnh</p>
<ul>
<li>Mua phần/toàn bộ bán lại, nốt chưa bán, hỗ trợ phân phối.</li>
<li>165 tỷ; tự doanh; không kiểm soát đặc biệt 03 tháng trước.</li>
<li>≤100% vốn chủ, ≤15 lần vốn điều lệ cuối quý.</li>
<li>Cấm chi phối (≥10% vốn phát hành, kiểm soát, bổ nhiệm Tổng Giám đốc); cổ đông ≥30% không nắm ≥30%; quản trị không kiêm.</li>
</ul>
<p class="src">Nguồn: slide 20, 21 · Luật 2019 (khoản 31 Điều 4; khoản 3 Điều 72); Thông tư 121/2020/TT-BTC (Điều 23)</p>`
  },
  {
    id: "rg-cd3-15",
    front: `<p class="q">Quy trình bảo lãnh phát hành diễn ra như thế nào? Phân biệt các loại hình bảo lãnh phát hành.</p>`,
    back: `<p class="tag">Quy trình bảo lãnh</p>
<ul>
<li>Yêu cầu, ký tư vấn/bảo lãnh, phương án/tổ hợp, hồ sơ chào bán, roadshow, cáo bạch/phiếu đăng ký/đặt cọc.</li>
<li>Phép hiệu lực: phân phối 90 ngày (+30 tối đa nếu chưa hết); lưu ký, thanh toán, bình ổn.</li>
<li>Chắc chắn: mua hết chưa bán. Nỗ lực tối đa: phân phối, không mua còn lại. Phạm vi: một phần/toàn bộ.</li>
</ul>
<p class="src">Nguồn: slide 21 · Luật Chứng khoán 2019 (khoản 31 Điều 4); Thông tư 121/2020/TT-BTC (Điều 23)</p>`
  },
  {
    id: "rg-cd3-16",
    front: `<p class="q">Nghiệp vụ tư vấn đầu tư chứng khoán là gì? Công ty chứng khoán phải thu thập thông tin gì của khách hàng và bị cấm làm gì khi tư vấn?</p>`,
    back: `<p class="tag">Tư vấn đầu tư</p>
<ul>
<li>Báo cáo phân tích/khuyến nghị chứng khoán; vốn 10 tỷ; cấm tư vấn mã nắm ≥10% vốn.</li>
<li>Khách xác nhận: tài chính/thu nhập; mục tiêu; rủi ro; kinh nghiệm/hiểu biết.</li>
<li>Cấm: phân tích sai; bảo đảm không lỗ (trừ thu nhập cố định); lệch mục tiêu/tài chính khách.</li>
</ul>
<p class="src">Nguồn: slide 22, 23, 29 · Luật Chứng khoán 2019 (khoản 32 Điều 4; khoản 6 Điều 89; khoản 1 Điều 91); Thông tư 121/2020/TT-BTC (Điều 24)</p>`
  },
  {
    id: "rg-cd3-17",
    front: `<p class="q">Các hoạt động khác của công ty chứng khoán ngoài bốn nghiệp vụ cơ bản là gì? Nêu điều kiện kinh doanh chứng khoán phái sinh và quy định về tài sản của khách hàng.</p>`,
    back: `<p class="tag">Khác</p>
<ul>
<li>Phái sinh bốn nghiệp vụ trước; vốn 600 tự doanh, 250 tư vấn, 800 kết hợp tỷ; phụ trách, ≥05 chứng chỉ.</li>
<li>Tư vấn quản trị/chiến lược/tái cơ cấu/sáp nhập/chào bán/cổ phần hoá/định giá; lưu ký một tài khoản/khách tách bạch, không phục vụ công ty/bên thứ ba; đăng ký/ủy thác/cho vay/ứng trước/repo.</li>
<li>Tài sản của khách; phá sản/giải thể hoàn trả trừ nợ.</li>
</ul>
<p class="src">Nguồn: slide 24, 25, 27 · Luật 2019 (Điều 86, Điều 88); Thông tư 121/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd3-18",
    front: `<p class="q">Quản lý an toàn tài chính của công ty chứng khoán gồm những hạn chế nào về vay nợ, cho vay và đầu tư? Tỷ lệ vốn khả dụng tối thiểu là bao nhiêu?</p>`,
    back: `<p class="tag">Tài chính</p>
<ul>
<li>Nợ ≤5/3 vốn (trừ quỹ/dự phòng/tiền khách); nợ ngắn ≤ tài sản.</li>
<li>Cấm cho vay: chứng khoán trừ ký quỹ; cổ đông lớn/quản trị/kiểm soát.</li>
<li>Trên vốn chủ: 70% trái phiếu/cổ phiếu niêm yết/dự án, 20% chưa niêm yết; bất động sản ≤50% tổng tài sản; cấm mua công ty khác trừ hợp nhất/sáp nhập ≤5% niêm yết.</li>
<li>Vốn khả dụng ≥180%.</li>
</ul>
<p class="src">Nguồn: slide 10, 15 · Luật 2019 (khoản 6 Điều 91; Điều 92); Thông tư 91/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd3-19",
    front: `<p class="q">Khi nào công ty chứng khoán bị đình chỉ hoạt động, bị thu hồi Giấy phép? Việc tổ chức lại công ty chứng khoán phải đáp ứng điều kiện gì?</p>`,
    back: `<p class="tag">Đình chỉ/thu hồi</p>
<ul>
<li>Cấm mở rộng/chia lời/mua lại cổ phiếu (trừ lao động/sửa lỗi); 06 tháng vốn, 03 tháng khác.</li>
<li>Hồ sơ sai, mất an toàn tài chính, sai mục đích/phép, hết hạn khắc phục.</li>
<li>Không hoạt động 12 tháng, rút hết nghiệp vụ, không khắc phục vi phạm 60 ngày, giải thể/phá sản/hợp nhất/chia/sáp nhập.</li>
<li>Tổ chức lại: chấp thuận trước (30 ngày), không hại khách.</li>
</ul>
<p class="src">Nguồn: slide 3, 9 · Luật 2019 (Điều 85, 93, 94, 95)</p>`
  },
  {
    id: "rg-cd3-20",
    front: `<p class="q">Người nội bộ và người có liên quan của công ty chứng khoán, tổ chức phát hành là ai? Vì sao hai khái niệm này quan trọng khi áp dụng hạn chế bảo lãnh phát hành và hạn chế cho vay?</p>`,
    back: `<p class="tag">Người nội bộ</p>
<ul>
<li>Gia đình: vợ/chồng, cha mẹ đẻ/nuôi hai bên, con đẻ/nuôi/rể/dâu, anh chị em ruột, dâu/rể.</li>
<li>Liên quan: doanh nghiệp-nội bộ; >10% biểu quyết/vốn; kiểm soát lẫn/chung; quỹ-quản lý; đại diện; Luật Doanh nghiệp.</li>
<li>Hội đồng quản trị/đại diện/Tổng-Phó Giám đốc, tài chính, Kế toán trưởng/Ban kiểm soát/thư ký-quản trị/ủy quyền công bố.</li>
<li>≥10% phát hành cấm bảo lãnh; nội bộ vay/giao dịch bị hạn chế.</li>
</ul>
<p class="src">Nguồn: Phụ lục slide 1–5, 15, 20 · Luật 2019 (Điều 4)</p>`
  },
  {
    id: "rg-cd4-s7-chao-ban-cong-chung-rieng-le",
    front: `<p class="q">Chào bán chứng khoán ra công chúng và chào bán riêng lẻ được phân biệt theo tiêu chí nào?</p>`,
    back: `<p class="tag">Hai loại chào bán</p>
<ul>
  <li><strong>Chào bán ra công chúng</strong>: qua phương tiện thông tin đại chúng; từ 100 nhà đầu tư trở lên, không kể nhà đầu tư chứng khoán chuyên nghiệp; hoặc nhà đầu tư không xác định.</li>
  <li><strong>Chào bán riêng lẻ</strong>: ngoài trường hợp trên; dưới 100 nhà đầu tư không kể chuyên nghiệp, hoặc chỉ nhà đầu tư chứng khoán chuyên nghiệp.</li>
</ul>
<p class="src">Nguồn: slide 7 · Luật Chứng khoán 2019 (khoản 19, 20 Điều 4)</p>`
  },
  {
    id: "rg-cd4-s8-so-sanh-rieng-le-ra-cong-chung",
    front: `<p class="q">So sánh chào bán riêng lẻ và chào bán ra công chúng theo đối tượng chào bán, điều kiện lãi/lỗ, thẩm quyền và công bố thông tin.</p>`,
    back: `<p class="tag">Hai hình thức</p>
<ul>
  <li><strong>Riêng lẻ</strong>: chuyên nghiệp/chiến lược; không xét lãi/lỗ; Đại hội đồng cổ đông quyết, đăng ký kinh doanh (chưa đại chúng)/Ủy ban Chứng khoán Nhà nước; công bố ít.</li>
  <li><strong>Ra công chúng</strong>: ≥100 nhà đầu tư không kể chuyên nghiệp; lãi, không lỗ lũy kế (thêm: lãi năm trước); cổ đông duyệt, Ủy ban cấp giấy; công bố chặt.</li>
</ul>
<p class="src">Nguồn: slide 8 · Luật Chứng khoán 2019 · Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "rg-cd4-s9-10-dk-chao-ban-rieng-le",
    front: `<p class="q">Điều kiện chào bán cổ phiếu riêng lẻ của công ty đại chúng, công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán?</p>`,
    back: `<p class="tag">Điều kiện riêng lẻ</p>
<ul>
  <li>Đại hội đồng cổ đông duyệt phát hành/sử dụng tiền, tiêu chí/số lượng/giá; nhà đầu tư chiến lược/chuyên nghiệp (Điều 11; Luật 56/2024/QH15); đợt cách ≥06 tháng; theo tỷ lệ nước ngoài.</li>
  <li>Hạn chế chuyển nhượng tối thiểu 03 năm (chiến lược), 01 năm (chuyên nghiệp) từ hoàn thành chào bán; trừ giữa chuyên nghiệp, án/quyết định Tòa án/Trọng tài, thừa kế.</li>
</ul>
<p class="src">Nguồn: slide 9, 10 · Luật Chứng khoán 2019 (Điều 11, Điều 31)</p>`
  },
  {
    id: "rg-cd4-s11-12-chao-ban-duoi-menh-gia",
    front: `<p class="q">Công ty đại chúng chào bán cổ phiếu riêng lẻ dưới mệnh giá phải đáp ứng những điều kiện nào?</p>`,
    back: `<p class="tag">Dưới mệnh giá</p>
<ul>
  <li>Không vi phạm sở hữu chéo (Luật Doanh nghiệp); đợt cách ≥06 tháng; theo tỷ lệ nước ngoài.</li>
  <li>Giá &lt; mệnh giá trên hệ thống: bình quân giá tham chiếu 60 ngày trước ngày chốt danh sách cổ đông (họp/lấy ý kiến).</li>
  <li>Đủ thặng dư vốn cổ phần bù thặng dư âm, theo báo cáo tài chính kiểm toán gần nhất.</li>
</ul>
<p class="src">Nguồn: slide 11, 12 · Luật Chứng khoán 2019 (Điều 31) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd4-s17-18-dk-ipo",
    front: `<p class="q">Điều kiện chào bán cổ phiếu lần đầu ra công chúng (IPO) của công ty cổ phần?</p>`,
    back: `<p class="tag">IPO</p>
<ul>
  <li>Vốn ≥30 tỷ; 02 năm trước lãi, không lỗ lũy kế.</li>
  <li>Bán ≥15% cổ phiếu biểu quyết cho ≥100 nhà đầu tư không phải cổ đông lớn (10% nếu vốn ≥1.000 tỷ).</li>
  <li>Cổ đông lớn giữ ≥20% vốn trong ≥01 năm; công ty chứng khoán tư vấn (trừ tự phát hành); không truy cứu/kết án chưa xóa tội xâm phạm trật tự quản lý kinh tế.</li>
</ul>
<p class="src">Nguồn: slide 17, 18 · Luật Chứng khoán 2019 (khoản 1 Điều 15)</p>`
  },
  {
    id: "rg-cd4-s23-dk-chao-ban-them-fpo",
    front: `<p class="q">Điều kiện chào bán thêm cổ phiếu ra công chúng khác chào bán lần đầu ở điểm nào?</p>`,
    back: `<p class="tag">Chào thêm</p>
<ul>
  <li>Năm liền trước đăng ký có lãi, không lỗ lũy kế (chỉ 01 năm; IPO: 02 năm).</li>
  <li>Mệnh giá thêm ≤ mệnh giá lưu hành, trừ bảo lãnh chắc chắn, tăng vốn chủ sở hữu, hoán đổi/hợp nhất/sáp nhập.</li>
  <li>Dự án: bán ≥70% dự kiến (trừ chào hiện hữu theo tỷ lệ), có phương án bù thiếu hụt vốn.</li>
  <li>Đủ điều kiện IPO tương ứng.</li>
</ul>
<p class="src">Nguồn: slide 17, 23 · Luật Chứng khoán 2019 (khoản 2 Điều 15)</p>`
  },
  {
    id: "rg-cd4-s24-ipo-gan-niem-yet",
    front: `<p class="q">IPO gắn với niêm yết được thực hiện thế nào? Khi nào tổ chức phát hành chính thức trở thành công ty đại chúng?</p>`,
    back: `<p class="tag">IPO gắn niêm yết/đăng ký giao dịch</p>
<ul>
  <li>Nộp hồ sơ chào bán ra công chúng tới Ủy ban Chứng khoán Nhà nước đồng thời nộp hồ sơ niêm yết/đăng ký giao dịch (trừ chứng chỉ quỹ mở).</li>
  <li>Hoàn thiện hồ sơ trong 30 ngày từ kết thúc đợt chào bán.</li>
  <li>Chào thành công: phát hành trở thành công ty đại chúng từ thời điểm đó.</li>
</ul>
<p class="src">Nguồn: slide 24 · Luật Chứng khoán 2019 (điểm đ khoản 1 Điều 34)</p>`
  },
  {
    id: "rg-cd4-s29-30-dk-trai-phieu-ra-cong-chung",
    front: `<p class="q">Điều kiện chào bán trái phiếu ra công chúng?</p>`,
    back: `<p class="tag">Trái phiếu</p>
<ul>
  <li>Vốn ≥30 tỷ theo sổ kế toán; năm trước lãi, không lỗ lũy kế, không nợ quá hạn &gt;01 năm.</li>
  <li>Phương án phát hành/sử dụng/trả nợ vốn được duyệt; công ty chứng khoán tư vấn (trừ tự phát hành).</li>
  <li>Không truy cứu/kết án chưa xóa tội kinh tế; Chính phủ: đại diện trái chủ, hệ số nợ, xếp hạng tín nhiệm; phong tỏa; niêm yết.</li>
</ul>
<p class="src">Nguồn: slide 29, 30 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd4-s26-dk-chung-chi-quy-ra-cong-chung",
    front: `<p class="q">Điều kiện chào bán chứng chỉ quỹ ra công chúng?</p>`,
    back: `<p class="tag">Chứng chỉ quỹ ra công chúng</p>
<ul>
  <li>Tổng giá trị đăng ký chào bán ≥50 tỷ.</li>
  <li>Có phương án phát hành và đầu tư vốn thu được.</li>
  <li>Ngân hàng giám sát giám sát; niêm yết trên hệ thống giao dịch sau đợt chào bán (trừ chứng chỉ quỹ mở).</li>
</ul>
<p class="src">Nguồn: slide 26 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd4-s31-dang-ky-nhieu-dot",
    front: `<p class="q">Đăng ký chào bán chứng khoán ra công chúng cho nhiều đợt có điều kiện gì và giới hạn thời gian ra sao?</p>`,
    back: `<p class="tag">Đăng ký chào bán nhiều đợt</p>
<ul>
  <li>Đáp ứng điều kiện chào bán cổ phiếu/trái phiếu ra công chúng tương ứng.</li>
  <li>Huy động nhiều đợt theo dự án/kế hoạch được phê duyệt (trừ tổ chức tín dụng); kế hoạch nêu số lượng, thời gian từng đợt.</li>
  <li>Mỗi đợt không quá 90 ngày; cách đợt trước không quá 12 tháng.</li>
</ul>
<p class="src">Nguồn: slide 31 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd4-s49-53-trinh-tu-phan-phoi",
    front: `<p class="q">Trình tự xét duyệt hồ sơ và phân phối chứng khoán chào bán ra công chúng diễn ra trong các thời hạn nào?</p>`,
    back: `<p class="tag">1 · Xét duyệt</p>
<ul>
  <li>Ủy ban: 7 ngày làm việc sửa/bổ sung.</li>
  <li>60 ngày (chào mua: 15 ngày); quá hạn dừng.</li>
  <li>30 ngày đủ hồ sơ: cấp giấy; từ chối nêu lý do.</li>
</ul>
<p class="tag">2 · Phân phối</p>
<ul>
  <li>Phong tỏa; đăng ký ≥20 ngày; vượt: theo tỷ lệ.</li>
  <li>≤90 ngày (gia hạn ≤30 ngày); báo cáo 10 ngày.</li>
  <li>Chuyển giao chứng khoán ≤30 ngày từ kết thúc.</li>
</ul>
<p class="src">Nguồn: slide 49, 52, 53 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd4-s54-57-dinh-chi-huy-bo-chao-ban",
    front: `<p class="q">Khi nào Ủy ban Chứng khoán Nhà nước đình chỉ, hủy bỏ đợt chào bán ra công chúng? Hậu quả về tiền của nhà đầu tư?</p>`,
    back: `<p class="tag">Đình chỉ</p>
<ul>
  <li>≤60 ngày khi hồ sơ sai lệch/bỏ sót quan trọng, phân phối sai quy định.</li>
  <li>7 ngày: công bố; thu hồi, hoàn tiền 15 ngày theo yêu cầu; khắc phục xong: bán tiếp, hủy đình chỉ trong 7 ngày.</li>
</ul>
<p class="tag">Hủy bỏ</p>
<ul>
  <li>Quá 60 ngày không khắc phục: hủy bỏ đợt chào bán.</li>
  <li>7 ngày: công bố; thu hồi, hoàn tiền 15 ngày; quá hạn bồi thường.</li>
</ul>
<p class="src">Nguồn: slide 54–57 · Luật Chứng khoán 2019 (Điều 27, Điều 28)</p>`
  },
  {
    id: "rg-cd4-s74-76-chao-mua-cong-khai",
    front: `<p class="q">Trường hợp nào phải chào mua công khai cổ phiếu công ty đại chúng? Các ngưỡng sở hữu là bao nhiêu?</p>`,
    back: `<p class="tag">Ngưỡng</p>
<ul>
  <li>≥25% biểu quyết công ty đại chúng/chứng chỉ quỹ đóng.</li>
  <li>Giữ ≥25%, mua tiếp: 35%, 45%, 55%, 65%, 75%.</li>
  <li>Đã mua toàn bộ, giữ ≥80%: 30 ngày mua tiếp phần còn lại.</li>
</ul>
<p class="tag">Trình tự</p>
<ul>
  <li>Nộp Ủy ban + gửi mục tiêu; công bố 03 ngày; báo kết quả 15 ngày từ đủ hồ sơ.</li>
  <li>Tiền: bảo lãnh tín dụng/phong tỏa đủ tiền; cổ phiếu: 155/2020/NĐ-CP.</li>
</ul>
<p class="src">Nguồn: slide 74–76 · Luật Chứng khoán 2019 · Nghị định 155/2020/NĐ-CP (Điều 54)</p>`
  },
  {
    id: "rg-cd4-s65-70-xu-phat-chao-ban",
    front: `<p class="q">Mức phạt hành chính trọng tâm với vi phạm hồ sơ và thực hiện chào bán chứng khoán ra công chúng?</p>`,
    back: `<p class="tag">Hồ sơ</p>
<ul>
  <li>Không sửa/bổ sung sai/thiếu: phạt 100–150 triệu.</li>
  <li>Sai lệch/che giấu: phạt 400–500 triệu.</li>
  <li>Giả giấy tờ/xác nhận: phạt 2.500–3.000 triệu, tịch thu.</li>
</ul>
<p class="tag">Thực hiện</p>
<ul>
  <li>Chưa đủ/nộp/cấp giấy bán: phạt 500–600 triệu.</li>
  <li>Sai/đổi tiền sai thẩm quyền (ủy quyền ≥50%): phạt 300–400 triệu.</li>
  <li>Thu hồi+hoàn tiền+lãi: khoản 5 Điều 9 (khoản 2, 3) 60 ngày; khoản 8 Điều 10 (khoản 4–6).</li>
</ul>
<p class="src">Nguồn: slide 65–70 · 156/2020/NĐ-CP (Điều 9, Điều 10); 128/2021/NĐ-CP; 306/2025/NĐ-CP · 17/VBHN-BTC (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd5-01",
    front: `<p class="q">Phát biểu nào đúng về công ty quản lý quỹ đầu tư chứng khoán, quỹ đầu tư chứng khoán và công ty đầu tư chứng khoán?</p><p class="q">A. Cả ba đều trực tiếp thực hiện nghiệp vụ môi giới chứng khoán<br>B. Quỹ đầu tư chứng khoán và công ty quản lý quỹ đều có tư cách pháp nhân như một công ty cổ phần<br>C. Công ty quản lý quỹ là tổ chức kinh doanh chứng khoán được cấp phép quản lý quỹ và danh mục đầu tư; quỹ đầu tư chứng khoán là tài sản hình thành từ vốn góp của nhà đầu tư để đầu tư chứng khoán, không có tư cách pháp nhân; công ty đầu tư chứng khoán được tổ chức theo loại hình công ty cổ phần để đầu tư chứng khoán<br>D. Quỹ đầu tư chứng khoán tự quản lý tài sản của mình không cần công ty quản lý quỹ</p>`,
    back: `<p class="tag">Đáp án: C</p><ul><li><strong>Công ty quản lý quỹ</strong>: tổ chức kinh doanh chứng khoán được cấp Giấy phép, quản lý tài sản quỹ, khách hàng ủy thác.</li><li><strong>Quỹ đầu tư chứng khoán</strong>: tài sản vốn góp nhà đầu tư, <strong>không có tư cách pháp nhân</strong>.</li><li><strong>Công ty đầu tư chứng khoán</strong>: công ty cổ phần, có tư cách pháp nhân (riêng lẻ tự quản lý).</li></ul><p class="src">Nguồn: slide 3, 24, Luật Chứng khoán 2019 (Điều 4)</p>`
  },
  {
    id: "rg-cd5-02",
    front: `<p class="q">Điều kiện nào thuộc nhóm yêu cầu về vốn và cơ sở vật chất để được cấp Giấy phép thành lập và hoạt động của công ty quản lý quỹ đầu tư chứng khoán?</p><p class="q">A. Vốn điều lệ tối thiểu 50 tỷ đồng, không cần trụ sở làm việc độc lập<br>B. Vốn điều lệ tối thiểu 25 tỷ đồng; có trụ sở bảo đảm hoạt động kinh doanh và đủ cơ sở vật chất, kỹ thuật, trang bị, thiết bị văn phòng, hệ thống công nghệ phù hợp với quy trình nghiệp vụ<br>C. Vốn điều lệ tối thiểu 10 tỷ đồng<br>D. Không yêu cầu vốn điều lệ tối thiểu</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Vốn:</strong> điều lệ ≥25 tỷ, góp bằng Đồng Việt Nam; 50 tỷ là mức của quỹ/công ty đầu tư chứng khoán.</li><li><strong>Cơ sở vật chất:</strong> có trụ sở bảo đảm hoạt động, đủ cơ sở vật chất kỹ thuật, thiết bị và hệ thống công nghệ phù hợp quy trình nghiệp vụ.</li></ul><p class="src">Nguồn: slide 10, Luật Chứng khoán 2019 (Điều 74), Nghị định 155/2020/NĐ-CP (khoản 3 Điều 175)</p>`
  },
  {
    id: "rg-cd5-03",
    front: `<p class="q">Tổng Giám đốc của công ty quản lý quỹ đầu tư chứng khoán phải đáp ứng điều kiện nhân sự nào?</p><p class="q">A. Có 04 năm kinh nghiệm tại bộ phận nghiệp vụ của tổ chức tài chính, chứng khoán, ngân hàng, bảo hiểm hoặc bộ phận tài chính, kế toán, đầu tư của doanh nghiệp khác; có chứng chỉ hành nghề quản lý quỹ hoặc chứng chỉ tương đương; không thuộc trường hợp bị truy cứu trách nhiệm hình sự, chấp hành hình phạt tù hoặc cấm hành nghề; không bị xử phạt vi phạm hành chính về chứng khoán và thị trường chứng khoán trong 06 tháng gần nhất<br>B. Chỉ cần 02 năm kinh nghiệm, không cần chứng chỉ hành nghề quản lý quỹ<br>C. Không cần kinh nghiệm, chỉ cần là cổ đông lớn<br>D. Bị xử phạt vi phạm hành chính về chứng khoán trong 06 tháng gần nhất vẫn được bổ nhiệm</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Tổng Giám đốc</strong> đáp ứng đúng phương án A: 04 năm kinh nghiệm, chứng chỉ hành nghề quản lý quỹ/tương đương, tư cách không bị truy cứu hình sự/phạt tù/cấm hành nghề, không bị xử phạt vi phạm chứng khoán trong 06 tháng gần nhất.</li><li><strong>Nhân sự tối thiểu:</strong> 05 nhân viên chứng chỉ quản lý quỹ, 01 kiểm soát tuân thủ.</li></ul><p class="src">Nguồn: slide 10, Luật Chứng khoán 2019 (Điều 74), Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd5-04",
    front: `<p class="q">Cổ đông, thành viên góp vốn là tổ chức của công ty quản lý quỹ đầu tư chứng khoán phải đáp ứng điều kiện nào?</p><p class="q">A. Có tư cách pháp nhân, đang hoạt động hợp pháp, có lãi trong 02 năm liền trước và báo cáo tài chính năm gần nhất được kiểm toán với ý kiến chấp nhận toàn phần<br>B. Chỉ cần đăng ký doanh nghiệp, không cần hoạt động hợp pháp<br>C. Cá nhân thuộc trường hợp không được quyền thành lập và quản lý doanh nghiệp tại Việt Nam vẫn góp vốn được<br>D. Không cần báo cáo tài chính được kiểm toán</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Tổ chức góp vốn:</strong> pháp nhân, hoạt động hợp pháp, lãi 02 năm liền trước, báo cáo tài chính năm gần nhất kiểm toán chấp nhận toàn phần.</li><li><strong>Cá nhân:</strong> không thuộc diện cấm thành lập, quản lý doanh nghiệp tại Việt Nam theo Luật Doanh nghiệp.</li><li><strong>Cơ cấu:</strong> tổ chức ≥65%, ngân hàng/bảo hiểm/chứng khoán ≥30% vốn điều lệ.</li></ul><p class="src">Nguồn: slide 11, Luật Chứng khoán 2019 (Điều 74), Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "rg-cd5-05",
    front: `<p class="q">Phát biểu nào đúng về tổ chức và quản trị công ty quản lý quỹ đầu tư chứng khoán?</p><p class="q">A. Ban kiểm soát hoặc Ủy ban kiểm toán chỉ cần thiết lập tự nguyện, không bắt buộc trong mọi trường hợp<br>B. Công ty quản lý quỹ là công ty đại chúng phải có Ban kiểm soát hoặc Ủy ban kiểm toán thuộc Hội đồng quản trị; đồng thời phải có bộ phận kiểm soát nội bộ và kiểm toán nội bộ<br>C. Hội đồng quản trị thay thế hoàn toàn Ban điều hành trong quản lý hằng ngày<br>D. Công ty quản lý quỹ không cần các phòng ban nghiệp vụ</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li>Là <strong>công ty đại chúng</strong>: bắt buộc Ban kiểm soát/Ủy ban kiểm toán thuộc Hội đồng quản trị; kiểm soát nội bộ, kiểm toán nội bộ.</li><li><strong>Cơ cấu:</strong> Đại hội đồng cổ đông/thành viên, Hội đồng quản trị/thành viên, Ban điều hành, phòng ban nghiệp vụ.</li><li>Luật Chứng khoán: cấp phép/tổ chức kinh doanh; Luật Doanh nghiệp: tổ chức/điều lệ/quản trị.</li></ul><p class="src">Nguồn: slide 12, Luật Chứng khoán 2019 (Điều 74), Luật Doanh nghiệp 2020</p>`
  },
  {
    id: "rg-cd5-06",
    front: `<p class="q">Phân biệt kiểm soát nội bộ và kiểm toán nội bộ của công ty quản lý quỹ đầu tư chứng khoán về nhân sự và kiêm nhiệm?</p>`,
    back: `<p class="tag">1. Kiểm soát nội bộ</p><ul><li>Giám sát/thay kiểm toán nội bộ khi chưa lập; không hình sự/tù/cấm hành nghề; không xử phạt 06 tháng; 02 năm/chứng chỉ; ≥01 kiểm soát tuân thủ (01 năm); không kiêm nhiệm nghiệp vụ.</li></ul><p class="tag">2. Kiểm toán nội bộ</p><ul><li>Đánh giá tổ chức/quản trị/tuân thủ; ≥01 nhân viên chứng chỉ, 03 năm kinh nghiệm tài chính; không kiêm nhiệm.</li></ul><p class="src">Nguồn: slide 13, 14, Luật Chứng khoán 2019 (Điều 74), Nghị định 155/2020/NĐ-CP, Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-07",
    front: `<p class="q">Nghiệp vụ kinh doanh nào sau đây thuộc công ty quản lý quỹ đầu tư chứng khoán?</p><p class="q">A. Quản lý quỹ đầu tư chứng khoán, quản lý danh mục đầu tư chứng khoán, tư vấn đầu tư chứng khoán và đầu tư tài chính bằng vốn chủ sở hữu<br>B. Môi giới chứng khoán, tự doanh chứng khoán và bảo lãnh phát hành chứng khoán<br>C. Chỉ tư vấn đầu tư chứng khoán cho chi nhánh tại Việt Nam<br>D. Nhận tiền gửi và cho vay như ngân hàng thương mại</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li><strong>Quản lý quỹ</strong> (thành viên/mở/đóng, công ty đầu tư, hoán đổi danh mục), <strong>quản lý danh mục</strong> theo ủy thác, <strong>tư vấn đầu tư</strong>, <strong>đầu tư tài chính</strong> bằng vốn chủ sở hữu.</li><li>Huy động/quản lý quỹ nước ngoài vào Việt Nam; quỹ hưu trí bổ sung tự nguyện; giao dịch trực tuyến.</li><li>B là nghiệp vụ <strong>công ty chứng khoán</strong>.</li></ul><p class="src">Nguồn: slide 9, 15-18, Luật Chứng khoán 2019 (Điều 86)</p>`
  },
  {
    id: "rg-cd5-08",
    front: `<p class="q">Khi quản lý danh mục đầu tư chứng khoán theo hợp đồng ủy thác, công ty quản lý quỹ đầu tư chứng khoán được sử dụng tài sản ủy thác để cầm cố, thế chấp hoặc bảo lãnh không? Khi hợp đồng không quy định danh mục được đầu tư thì chỉ được đầu tư vào loại tài sản nào?</p>`,
    back: `<p class="tag">1. Cấm dùng làm bảo đảm</p><ul><li>Không dùng cho vay/bảo lãnh/cầm cố/thế chấp/ký quỹ/ký cược/đặt cọc/tín chấp.</li></ul><p class="tag">2. Theo ủy thác</p><ul><li>Theo hợp đồng/pháp luật; tài khoản đứng tên công ty (khách cho phép) hoặc khách; lưu ký, tách biệt khách hàng.</li></ul><p class="tag">3. Chưa quy định</p><ul><li>Chỉ tiền gửi/công cụ tiền tệ/chứng khoán niêm yết/đăng ký/nợ Chính phủ; ngoài tập trung khi hợp đồng cho phép.</li></ul><p class="src">Nguồn: slide 16, Luật Chứng khoán 2019 (Điều 86), Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-09",
    front: `<p class="q">Công ty quản lý quỹ đầu tư chứng khoán khi tư vấn đầu tư chứng khoán bị hạn chế như thế nào?</p><p class="q">A. Được nhận tiền và tài sản của khách hàng để tự quyết định mua bán hộ<br>B. Không được tư vấn mà không cung cấp đầy đủ thông tin; không được môi giới; không được cung cấp thông tin chưa được kiểm chứng; không được nhận tiền, tài sản của khách hàng; không được bảo đảm kết quả đầu tư<br>C. Được bảo đảm lợi nhuận cho khách hàng<br>D. Được nhận ủy thác mua bán chứng khoán của khách hàng dưới hình thức tư vấn</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Hạn chế:</strong> không tư vấn thiếu thông tin; không môi giới; không thông tin chưa kiểm chứng; không nhận tiền/tài sản khách; không bảo đảm kết quả đầu tư.</li><li><strong>Trách nhiệm:</strong> tổng hợp/cập nhật thông tin, nhận biết khách; ký hợp đồng phạm vi/thời hạn/quyền nghĩa vụ; nhân viên có chứng chỉ hành nghề tư vấn; công bằng, trung thực, phù hợp.</li></ul><p class="src">Nguồn: slide 17, Luật Chứng khoán 2019 (Điều 86), Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-10",
    front: `<p class="q">Công ty quản lý quỹ đầu tư chứng khoán đầu tư tài chính bằng nguồn vốn nào và bị hạn chế gì?</p><p class="q">A. Bằng vốn vay ngân hàng, được đầu tư chứng khoán phái sinh không hạn chế<br>B. Bằng vốn chủ sở hữu, không được vay dưới mọi hình thức, không được đầu tư chứng khoán phái sinh, không được cho vay hoặc giao vốn, chỉ được đầu tư không quá 5% số cổ phiếu có quyền biểu quyết đang lưu hành của 01 công ty chứng khoán niêm yết/đã đăng ký giao dịch<br>C. Bằng tài sản ủy thác của khách hàng<br>D. Bằng vốn góp của nhà đầu tư vào quỹ do mình quản lý</p>`,
    back: `<p class="tag">Đáp án: B</p><ul><li><strong>Nguồn vốn:</strong> vốn chủ sở hữu của chính công ty; không vay dưới mọi hình thức; bảo đảm an toàn tài chính.</li><li><strong>Hạn chế:</strong> không chứng khoán phái sinh; không cho vay/giao vốn; ≤5% cổ phiếu có quyền biểu quyết đang lưu hành của 01 công ty chứng khoán niêm yết/đăng ký giao dịch.</li></ul><p class="src">Nguồn: slide 18, Luật Chứng khoán 2019 (Điều 86), Thông tư 98/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-11",
    front: `<p class="q">Tỷ lệ vốn khả dụng dưới ngưỡng nào thì công ty quản lý quỹ đầu tư chứng khoán bị đặt vào tình trạng kiểm soát đặc biệt về an toàn tài chính?</p><p class="q">A. Trên 180%<br>B. Từ 150% đến dưới 180%<br>C. Từ 120% đến dưới 150%<br>D. Dưới 120%</p>`,
    back: `<p class="tag">Đáp án: D — Dưới 120%</p><ul><li>150%–&lt;180%: cảnh báo; 120%–&lt;150%: kiểm soát; &lt;120%: <strong>kiểm soát đặc biệt</strong>; ≥180% 03 tháng.</li><li>12 tháng không khắc phục kiểm soát; không báo cáo 02 kỳ; không kiểm toán/soát xét/công bố (đã kiểm toán) báo cáo an toàn; ý kiến kiểm toán phủ định/từ chối.</li><li>Báo cáo hằng ngày trước 16 giờ; thoát khi ≥180%/03 tháng liên tục, kỳ cuối kiểm toán; tối đa 04 tháng.</li></ul><p class="src">Nguồn: slide 19, 20, Thông tư 91/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-12",
    front: `<p class="q">Những thay đổi nào của công ty quản lý quỹ và quỹ đầu tư chứng khoán phải được Ủy ban Chứng khoán Nhà nước chấp thuận? Quỹ đại chúng phải công bố thông tin định kỳ về báo cáo tài chính trong thời hạn nào?</p>`,
    back: `<p class="tag">1. Quản lý quỹ</p><ul><li>Tên/địa chỉ trụ sở chính/nghiệp vụ/vốn điều lệ/người đại diện pháp luật; chi nhánh/văn phòng đại diện; tạm ngừng (trừ bất khả kháng).</li></ul><p class="tag">2. Quỹ đầu tư</p><ul><li>Tăng/giảm vốn quỹ thành viên; đổi thời hạn; đổi ngân hàng lưu ký/giám sát.</li></ul><p class="tag">3. Công bố</p><ul><li>Báo cáo tài chính: quý 20 ngày, bán niên soát xét 45 ngày, năm kiểm toán 90 ngày.</li></ul><p class="src">Nguồn: slide 21, 42, 47, 48, Luật Chứng khoán 2019, Thông tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-13",
    front: `<p class="q">Quỹ đầu tư chứng khoán được phân loại như thế nào theo slide?</p>`,
    back: `<p class="tag">1. Huy động vốn</p><ul><li><strong>Quỹ đại chúng:</strong> mở (mua lại theo yêu cầu)/đóng (không).</li><li><strong>Quỹ thành viên:</strong> 02–99 thành viên, chỉ nhà đầu tư chứng khoán chuyên nghiệp.</li></ul><p class="tag">2. Tài sản đầu tư</p><ul><li><strong>Hoán đổi:</strong> danh mục cơ cấu đổi chứng chỉ quỹ.</li><li><strong>Trái phiếu:</strong> ≥80% tài sản ròng vào trái phiếu/công cụ tiền tệ.</li><li><strong>Bất động sản:</strong> chủ yếu bất động sản (doanh thu bất động sản ≥65%).</li></ul><p class="src">Nguồn: slide 24, Luật Chứng khoán 2019, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-14",
    front: `<p class="q">Điều kiện thành lập quỹ thành viên gồm những gì?</p><p class="q">A. Vốn góp tối thiểu 50 tỷ đồng; có từ 02 đến 99 thành viên góp vốn là nhà đầu tư chứng khoán chuyên nghiệp; do 01 công ty quản lý quỹ quản lý với tối thiểu 02 người điều hành quỹ có chứng chỉ hành nghề quản lý quỹ; tài sản được lưu ký tại 01 ngân hàng lưu ký độc lập với công ty quản lý quỹ<br>B. Chào bán chứng chỉ quỹ ra công chúng cho tối thiểu 100 nhà đầu tư<br>C. Không cần ngân hàng lưu ký<br>D. Niêm yết chứng chỉ quỹ trên Sở giao dịch chứng khoán</p>`,
    back: `<p class="tag">Đáp án: A</p><ul><li>Vốn góp tối thiểu 50 tỷ; 02–99 thành viên là nhà đầu tư chứng khoán chuyên nghiệp; 01 công ty quản lý quỹ quản lý, ≥02 người điều hành quỹ có chứng chỉ hành nghề quản lý quỹ; lưu ký tại 01 ngân hàng lưu ký độc lập.</li><li>Không niêm yết; không bắt buộc ngân hàng giám sát.</li></ul><p class="src">Nguồn: slide 25, 32, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-15",
    front: `<p class="q">Điều kiện chào bán chứng chỉ quỹ đại chúng ra công chúng gồm những gì, và chứng chỉ quỹ được niêm yết khi nào?</p>`,
    back: `<p class="tag">1. Chào bán</p><ul><li>≥50 tỷ đồng chào bán; phương án phát hành/đầu tư vốn; ngân hàng giám sát.</li></ul><p class="tag">2. Niêm yết</p><ul><li>Hai Giấy chứng nhận (chào bán, lập quỹ); niêm yết sau đợt chào bán, trừ quỹ mở.</li></ul><p class="tag">3. Đặc thù</p><ul><li>Hoán đổi: ≥02 thành viên lập quỹ, mỗi ≥01 lô, bán thành công ≥10 lô (≥50 tỷ); bất động sản: ≥02 nhân viên thẩm định viên về giá.</li></ul><p class="src">Nguồn: slide 26, 27, Luật Chứng khoán 2019, Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd5-16",
    front: `<p class="q">So sánh quỹ mở, quỹ đóng và quỹ thành viên về mua lại chứng chỉ quỹ, niêm yết, nhà đầu tư và ngân hàng giám sát/lưu ký?</p>`,
    back: `<p class="tag">1. Quỹ mở</p><ul><li>Được mua lại theo yêu cầu; không niêm yết; ngân hàng giám sát lưu ký, giám sát.</li></ul><p class="tag">2. Quỹ đóng</p><ul><li>Không mua lại; niêm yết, giao dịch tập trung; ≥100 nhà đầu tư; ngân hàng giám sát.</li></ul><p class="tag">3. Quỹ thành viên</p><ul><li>Không mua lại, không niêm yết; 02–99 nhà đầu tư chứng khoán chuyên nghiệp; lưu ký độc lập, giám sát không bắt buộc.</li></ul><p class="src">Nguồn: slide 32, 34, Luật Chứng khoán 2019, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-17",
    front: `<p class="q">Hạn chế đầu tư và hạn chế vay nào sau đây đúng đối với quỹ đại chúng?</p><p class="q">A. Được đầu tư vào chứng chỉ quỹ của chính quỹ đó không hạn chế<br>B. Được cho vay và bảo lãnh cho bất kỳ khoản vay nào, được thực hiện giao dịch ký quỹ bằng tài sản của quỹ<br>C. Không được đầu tư vào chứng chỉ quỹ của chính quỹ đó; tối đa 10% tổng giá trị chứng khoán đang lưu hành của 01 tổ chức (trừ trái phiếu Chính phủ); tối đa 20% giá trị tài sản ròng vào chứng khoán đang lưu hành của 01 tổ chức phát hành (trừ trái phiếu Chính phủ); tối đa 30% giá trị tài sản ròng vào nhóm có quan hệ sở hữu; không được cho vay, bảo lãnh khoản vay hay bảo lãnh phát hành chứng khoán; không được vay để đầu tư, trừ vay ngắn hạn cho chi phí cần thiết hoặc thanh toán giao dịch chứng chỉ quỹ<br>D. Quỹ mở được đầu tư toàn bộ vốn vào bất động sản</p>`,
    back: `<p class="tag">Đáp án: C</p><ul><li>Không cho vay/bảo lãnh phát hành; không vay đầu tư (trừ ngắn hạn chi phí/thanh toán); không ký quỹ/bán khống/cho vay chứng khoán bằng tài sản quỹ.</li><li>Chỉ vào quỹ/công ty đại chúng quản lý khác: ≤10% tổng số 01, ≤20% tài sản ròng 01, ≤30% tổng; quỹ đóng ≤10% tài sản ròng bất động sản, quỹ mở không đầu tư bất động sản; nhóm (&gt;35%).</li></ul><p class="src">Nguồn: slide 28-31, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-18",
    front: `<p class="q">Quỹ hoán đổi danh mục (quỹ ETF) hình thành như thế nào và thành viên lập quỹ phải đáp ứng điều kiện gì?</p>`,
    back: `<p class="tag">1. Hình thành quỹ</p><ul><li>Danh mục cơ cấu đổi chứng chỉ quỹ; niêm yết. Cổ phiếu ≥10/trái phiếu ≥05, mỗi ≤20%; cơ cấu ≥50% chứng khoán cơ sở, ≥95% chỉ số.</li></ul><p class="tag">2. Thành viên lập quỹ</p><ul><li>AP: công ty chứng khoán hoặc ngân hàng lưu ký; vốn khả dụng ≥220%/12 tháng; ký hợp đồng lập quỹ.</li><li>Phí phát hành: AP ≤0,5%, nhà đầu tư ≤1% (quỹ mở ≤5%/≤3%).</li></ul><p class="src">Nguồn: slide 27, 35, 36, Luật Chứng khoán 2019, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-19",
    front: `<p class="q">Phân biệt quỹ bất động sản và công ty đầu tư chứng khoán với quỹ đầu tư chứng khoán thông thường?</p>`,
    back: `<p class="tag">1. Quỹ bất động sản</p><ul><li>Chủ yếu bất động sản; tổ chức kinh doanh bất động sản doanh thu ≥65% doanh thu; ≥02 thẩm định viên.</li></ul><p class="tag">2. Đầu tư đại chúng</p><ul><li>Công ty cổ phần, có tư cách pháp nhân; vốn ≥50 tỷ; ≥100 cổ đông (không chuyên nghiệp).</li></ul><p class="tag">3. Đầu tư riêng lẻ</p><ul><li>Vốn ≥50 tỷ; ≤99 cổ đông; tổ chức ≥3 tỷ, cá nhân ≥1 tỷ.</li></ul><p class="src">Nguồn: slide 24, 37, 39, Luật Chứng khoán 2019, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd5-20",
    front: `<p class="q">Ngân hàng giám sát của quỹ đại chúng làm gì? Phân biệt với đại lý phân phối, đại lý chuyển nhượng và quản trị quỹ trong quỹ mở?</p>`,
    back: `<p class="tag">1. Ngân hàng giám sát</p><ul><li>Lưu ký/giám sát quỹ đại chúng, công ty đầu tư đại chúng; đổi phải Ủy ban Chứng khoán Nhà nước chấp thuận; thành viên: lưu ký độc lập, giám sát tùy chọn.</li></ul><p class="tag">2. Quỹ mở</p><ul><li>Quản lý quỹ (lập/quản lý danh mục); phân phối (lệnh/thông tin); chuyển nhượng (sổ chính/quyền); quản trị (kế toán/báo cáo/giá trị tài sản ròng).</li></ul><p class="src">Nguồn: slide 25, 32, 33, 37, Luật Chứng khoán 2019, Thông tư 99/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd6-s3-he-thong-gd-thi-truong-gd",
    front: `<p class="q">Phân biệt "hệ thống giao dịch chứng khoán" và "thị trường giao dịch chứng khoán" theo Luật Chứng khoán 2019.</p>
<p class="q">a) Hai khái niệm đồng nhất, cùng do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam tổ chức<br>b) Hệ thống giao dịch gồm hệ thống giao dịch cho chứng khoán niêm yết và cho chứng khoán chưa niêm yết, do Sở giao dịch chứng khoán Việt Nam và công ty con tổ chức, vận hành; thị trường giao dịch chứng khoán là địa điểm hoặc hình thức trao đổi thông tin để tập hợp lệnh mua, bán và giao dịch chứng khoán<br>c) Hệ thống giao dịch chỉ dành cho chứng khoán niêm yết; thị trường giao dịch do các công ty chứng khoán tự lập<br>d) Hệ thống giao dịch do Ngân hàng Nhà nước vận hành; thị trường giao dịch do Ủy ban Chứng khoán Nhà nước vận hành</p>`,
    back: `<p class="tag">Đáp án: b</p>
<ul>
  <li>b đúng — khoản 26 Điều 4: hệ thống cho chứng khoán niêm yết/chưa niêm yết, do Sở giao dịch chứng khoán Việt Nam/công ty con vận hành.</li>
  <li>Khoản 27 Điều 4: thị trường là địa điểm/hình thức trao đổi thông tin tập hợp lệnh mua, bán; a, c, d sai: quản lý, giám sát (khoản 3 Điều 43).</li>
</ul>
<p class="src">Nguồn: slide 3 · Luật Chứng khoán 2019 (khoản 26, 27 Điều 4; khoản 3 Điều 43)</p>`
  },
  {
    id: "rg-cd6-s4-nguyen-tac-hoat-dong",
    front: `<p class="q">Nêu 4 nguyên tắc hoạt động về chứng khoán và thị trường chứng khoán theo Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">4 nguyên tắc — Điều 5 Luật Chứng khoán 2019</p>
<ul>
  <li>1. Tôn trọng quyền sở hữu, quyền khác đối với tài sản; quyền tự do giao dịch, đầu tư, kinh doanh, cung cấp dịch vụ chứng khoán.</li>
  <li>2. Công bằng, công khai, minh bạch.</li>
  <li>3. Bảo vệ quyền và lợi ích hợp pháp của nhà đầu tư.</li>
  <li>4. Tự chịu trách nhiệm về rủi ro.</li>
</ul>
<p class="src">Nguồn: slide 4 · Luật Chứng khoán 2019 (Điều 5)</p>`
  },
  {
    id: "rg-cd6-s5-dieu42-to-chuc-thi-truong",
    front: `<p class="q">Ai được tổ chức thị trường giao dịch chứng khoán và cho những loại chứng khoán nào?</p>
<p class="q">a) Sở giao dịch chứng khoán Việt Nam và công ty con — cho chứng khoán đủ điều kiện niêm yết, chứng khoán doanh nghiệp nhà nước/cty TNHH MTV do DNNN nắm 100% vốn điều lệ chuyển đổi thành công ty cổ phần, chứng khoán doanh nghiệp khác chưa đủ điều kiện niêm yết, chứng khoán doanh nghiệp khởi nghiệp sáng tạo, chứng khoán phái sinh và loại khác theo Chính phủ<br>b) Bất kỳ công ty chứng khoán nào được Ủy ban Chứng khoán Nhà nước cấp phép<br>c) Sở giao dịch chứng khoán Việt Nam — chỉ cho chứng khoán niêm yết<br>d) Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam — cho mọi loại chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1: Sở giao dịch chứng khoán Việt Nam/công ty con tổ chức thị trường cho: chứng khoán niêm yết/chưa niêm yết, doanh nghiệp nhà nước/công ty TNHH MTV 100% vốn chuyển đổi thành cổ phần, khởi nghiệp sáng tạo, phái sinh và loại khác.</li>
  <li>Khoản 2: ngoài Sở và công ty con, không ai khác được tổ chức/vận hành (Điều 47; Điều 52).</li>
</ul>
<p class="src">Nguồn: slide 5 · Luật Chứng khoán 2019 (khoản 1, 2 Điều 42)</p>`
  },
  {
    id: "rg-cd6-s6-dieu43-thanh-lap-sgdck",
    front: `<p class="q">Sở giao dịch chứng khoán Việt Nam được thành lập, vận hành và giám sát như thế nào?</p>
<p class="q">a) Doanh nghiệp theo Luật Chứng khoán và Luật Doanh nghiệp, Nhà nước nắm giữ trên 50% vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết; Thủ tướng Chính phủ quyết định thành lập, giải thể, mô hình hoạt động, hình thức sở hữu, chức năng, quyền, nghĩa vụ và việc thành lập công ty con theo đề nghị Bộ trưởng Bộ Tài chính; chịu quản lý, giám sát của Ủy ban Chứng khoán Nhà nước<br>b) Công ty đại chúng do Bộ Tài chính nắm 100% vốn, Bộ Tài chính trực tiếp giám sát<br>c) Tổ chức sự nghiệp nhà nước, không phải doanh nghiệp<br>d) Công ty cổ phần tư nhân, Ủy ban Chứng khoán Nhà nước nắm giữ trên 50% vốn</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1: doanh nghiệp theo Luật Doanh nghiệp; Nhà nước nắm trên 50% vốn điều lệ/cổ phần biểu quyết.</li>
  <li>Khoản 2: Thủ tướng quyết định thành lập, giải thể, sở hữu, chức năng/quyền nghĩa vụ và lập công ty con theo đề nghị Bộ Tài chính.</li>
  <li>Khoản 3: giám sát bởi Ủy ban Chứng khoán Nhà nước; b, c, d sai (không nhất thiết 100%).</li>
</ul>
<p class="src">Nguồn: slide 6 · Luật Chứng khoán 2019 (Điều 43)</p>`
  },
  {
    id: "rg-cd6-s7-dieu44-co-cau-to-chuc",
    front: `<p class="q">Ai quyết định cơ cấu tổ chức quản lý của Sở giao dịch chứng khoán Việt Nam và ai phê chuẩn/bổ nhiệm Chủ tịch Hội đồng quản trị, Tổng giám đốc?</p>`,
    back: `<p class="tag">Điều 44</p>
<ul>
  <li>Khoản 1: Thủ tướng quyết cơ cấu quản lý.</li>
  <li>Khoản 2: Chủ tịch Hội đồng, Tổng giám đốc do Bộ trưởng Bộ Tài chính bổ nhiệm theo ý kiến Ủy ban Chứng khoán Nhà nước.</li>
  <li>Khoản 3: quyền, nhiệm vụ của Hội đồng, Tổng giám đốc, Ban kiểm soát theo pháp luật, Điều lệ; khác Điều 45 (Điều lệ: Bộ trưởng phê chuẩn).</li>
</ul>
<p class="src">Nguồn: slide 7 · Luật Chứng khoán 2019 (Điều 44; khoản 1 Điều 45)</p>`
  },
  {
    id: "rg-cd6-s8-dieu46-quyen-sgdck",
    front: `<p class="q">Nêu các quyền chủ yếu của Sở giao dịch chứng khoán Việt Nam theo Điều 46 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">Quyền của Sở — khoản 1 Điều 46</p>
<ul>
  <li>a) Quy chế niêm yết/giao dịch/công bố thông tin/thành viên/nghiệp vụ (Ủy ban chấp thuận); b) tổ chức/vận hành thị trường; c) cảnh báo/kiểm soát/hạn chế giao dịch.</li>
  <li>d) Tạm ngừng/đình chỉ khi giá/khối lượng bất thường, tổ chức niêm yết không khắc phục nguyên nhân, hoặc bảo vệ nhà đầu tư; đ) chấp thuận/hủy niêm yết/đăng ký giao dịch.</li>
</ul>
<p class="src">Nguồn: slide 8 · Luật Chứng khoán 2019 (khoản 1 Điều 46)</p>`
  },
  {
    id: "rg-cd6-s9-dieu46-nghia-vu-sgdck",
    front: `<p class="q">Nêu các nghĩa vụ chủ yếu của Sở giao dịch chứng khoán Việt Nam theo Điều 46 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">Nghĩa vụ — khoản 2 Điều 46</p>
<ul>
  <li>a) Bảo đảm giao dịch công khai/công bằng/trật tự/an toàn; b) kế toán/kiểm toán/thống kê/tài chính/báo cáo/công bố thông tin.</li>
  <li>c) Giám sát giao dịch/tuân thủ thành viên/công bố (Điều 118); d) tiêu chí giám sát (Ủy ban chấp thuận); đ) báo cáo/kiến nghị Ủy ban sự cố/vi phạm. Khoản 3: đạo đức/bảo mật.</li>
</ul>
<p class="src">Nguồn: slide 9 · Luật Chứng khoán 2019 (khoản 2, 3 Điều 46; Điều 118)</p>`
  },
  {
    id: "rg-cd6-s10-dieu47-thanh-vien",
    front: `<p class="q">Thành viên của Sở giao dịch chứng khoán Việt Nam gồm những loại nào?</p>
<p class="q">a) Thành viên giao dịch (công ty chứng khoán được chấp thuận) và thành viên giao dịch đặc biệt (ngân hàng thương mại, chi nhánh ngân hàng nước ngoài và các tổ chức khác được chấp thuận)<br>b) Thành viên giao dịch và thành viên lưu ký<br>c) Thành viên giao dịch, thành viên bù trừ và thành viên lưu ký<br>d) Chỉ công ty chứng khoán có vốn điều lệ từ 100 tỷ đồng trở lên</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 47: thành viên giao dịch (công ty chứng khoán) và thành viên giao dịch đặc biệt (ngân hàng thương mại, chi nhánh ngân hàng nước ngoài, tổ chức khác) đều được chấp thuận.</li>
  <li>b, c sai: lưu ký/bù trừ thuộc Tổng công ty lưu ký, bù trừ (Chương V); khoản 2 quyền, khoản 3 nghĩa vụ, khoản 4: Chính phủ quy định thủ tục.</li>
</ul>
<p class="src">Nguồn: slide 10 · Luật Chứng khoán 2019 (Điều 47)</p>`
  },
  {
    id: "rg-cd6-s11-dieu48-niem-yet-dang-ky",
    front: `<p class="q">Những chứng khoán nào bắt buộc phải niêm yết, đăng ký giao dịch trên hệ thống giao dịch chứng khoán?</p>
<p class="q">a) Chứng khoán đã chào bán ra công chúng, cổ phiếu của công ty đại chúng, chứng chỉ quỹ đóng, chứng chỉ quỹ hoán đổi danh mục, chứng quyền có bảo đảm, hợp đồng tương lai, hợp đồng quyền chọn do Ủy ban Chứng khoán Nhà nước chấp thuận<br>b) Mọi chứng khoán của công ty cổ phần<br>c) Chỉ cổ phiếu của công ty đại chúng có vốn hóa trên 1.000 tỷ đồng<br>d) Công cụ nợ của Chính phủ — bắt buộc niêm yết khi phát hành</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 48: chứng khoán chào bán công chúng/cổ phiếu công ty đại chúng/chứng chỉ quỹ đóng/hoán đổi danh mục/chứng quyền có bảo đảm/hợp đồng tương lai/quyền chọn được chấp thuận phải niêm yết/đăng ký.</li>
  <li>Khoản 2: nợ Chính phủ, trái phiếu bảo lãnh/địa phương không bắt buộc. Khoản 3: trách nhiệm hồ sơ. Khoản 4: Chính phủ quy định loại khác.</li>
</ul>
<p class="src">Nguồn: slide 11 · Luật Chứng khoán 2019 (Điều 48) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd6-s12-dieu49-tam-ngung-toan-thi-truong",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước tạm ngừng, đình chỉ một phần hoặc toàn bộ hoạt động giao dịch của Sở giao dịch chứng khoán Việt Nam và công ty con trong những trường hợp nào? Khi nào khôi phục?</p>`,
    back: `<p class="tag">Điều 49</p>
<ul>
  <li>Khoản 1 điểm a: chiến tranh/thảm họa/biến động kinh tế lớn/sự cố hệ thống/bất khả kháng ảnh hưởng giao dịch. Điểm b: biến động bất thường hoặc cần bảo vệ nhà đầu tư, ổn định/an toàn thị trường.</li>
  <li>Khoản 2: khắc phục: khôi phục một phần/toàn bộ. Ủy ban ngừng toàn Sở, Sở ngừng một/số mã (điểm d khoản 1 Điều 46).</li>
</ul>
<p class="src">Nguồn: slide 12 · Luật Chứng khoán 2019 (Điều 49; điểm d khoản 1 Điều 46)</p>`
  },
  {
    id: "rg-cd6-s13-dieu50-giao-dich-ck",
    front: `<p class="q">Cổ phiếu niêm yết có được giao dịch ngoài hệ thống giao dịch chứng khoán không? Việc tổ chức giao dịch loại chứng khoán mới, phương thức mới, hệ thống giao dịch mới cần điều kiện gì?</p>`,
    back: `<p class="tag">Điều 50</p>
<ul>
  <li>Khoản 1: khớp lệnh tập trung/thỏa thuận/phương thức khác theo Quy chế Sở. Khoản 2: cấm giao dịch ngoài hệ thống Sở/công ty con, trừ không mua bán/không thể qua hệ thống. Khoản 3: loại/phương thức/hệ thống mới cần Ủy ban chấp thuận. Khoản 4: Bộ trưởng Bộ Tài chính quy định. Khoản 5: kết nối Sở nước ngoài — Thủ tướng quyết.</li>
</ul>
<p class="src">Nguồn: slide 13 · Luật Chứng khoán 2019 (Điều 50) · Thông tư 120/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd6-s14-dieu51-ndt-nuoc-ngoai",
    front: `<p class="q">Nhà đầu tư nước ngoài, tổ chức kinh tế có vốn đầu tư nước ngoài tham gia thị trường chứng khoán Việt Nam theo quy định nào?</p>`,
    back: `<p class="tag">Điều 51 Luật Chứng khoán 2019</p>
<ul>
  <li>Khoản 1: nhà đầu tư nước ngoài, tổ chức kinh tế có vốn đầu tư nước ngoài tuân thủ tỷ lệ sở hữu nước ngoài, điều kiện, trình tự, thủ tục đầu tư theo pháp luật chứng khoán. Khoản 2: Chính phủ quy định chi tiết tỷ lệ sở hữu, điều kiện, trình tự, thủ tục (Nghị định 155/2020/NĐ-CP).</li>
</ul>
<p class="src">Nguồn: slide 14 · Luật Chứng khoán 2019 (Điều 51) · Nghị định 155/2020/NĐ-CP</p>`
  },
  {
    id: "rg-cd6-s15-d109-khoan-a-b-dieu-kien-ny",
    front: `<p class="q">Điều kiện niêm yết cổ phiếu về vốn, giá trị vốn hóa, thời gian giao dịch trên Upcom và kết quả hoạt động theo Điều 109 Nghị định 155/2020/NĐ-CP?</p>
<p class="q">a) Vốn điều lệ đã góp từ 30 tỷ đồng trở lên và giá trị vốn hóa tối thiểu 30 tỷ đồng; đã giao dịch trên Upcom tối thiểu 02 năm (trừ đã chào bán ra công chúng, doanh nghiệp cổ phần hóa); ROE năm liền trước năm đăng ký niêm yết tối thiểu 5%, 02 năm liền trước có lãi, không có nợ phải trả quá hạn trên 01 năm, không có lỗ lũy kế<br>b) Vốn điều lệ từ 50 tỷ đồng trở lên; giao dịch trên Upcom tối thiểu 01 năm; ROE tối thiểu 10%<br>c) Chỉ cần vốn điều lệ 30 tỷ đồng hoặc chỉ cần vốn hóa 30 tỷ đồng; không yêu cầu giao dịch trên Upcom<br>d) Vốn điều lệ 30 tỷ đồng trở lên; ROE 03 năm liên tiếp tối thiểu 5%; không yêu cầu không có lỗ lũy kế</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Vốn điều lệ đã góp ≥30 tỷ (BCTC kiểm toán gần nhất), vốn hóa ≥30 tỷ (giá bình quân/tham chiếu 30 phiên/bán lần đầu).</li>
  <li>ĐHĐCĐ thông qua; Upcom ≥02 năm (trừ chào bán công chúng/cổ phần hóa).</li>
  <li>ROE trước ≥5%/02 năm lãi/không lỗ lũy kế (BCTC năm gần nhất kiểm toán/bán niên soát xét); sai 50/100 tỷ, 10%, 3 năm.</li>
</ul>
<p class="src">Nguồn: slide 15, Nghị định 155/2020 (khoản 1 Điều 109; điểm c sửa bởi Nghị định 245/2025)</p>`
  },
  {
    id: "rg-cd6-s16-d109-khoan-d-e-g",
    front: `<p class="q">Nêu các điều kiện niêm yết cổ phiếu về cơ cấu cổ đông không phải cổ đông lớn, cam kết nắm giữ của người quản lý và điều kiện pháp lý theo Điều 109 Nghị định 155/2020/NĐ-CP.</p>`,
    back: `<p class="tag">Điều 109</p>
<ul>
  <li>điểm d (trừ cổ phần hóa): ≥15% biểu quyết, ≥100 cổ đông không phải cổ đông lớn; vốn ≥1.000 tỷ: ≥10%.</li>
  <li>điểm đ: người quản lý, cổ đông lớn nắm 100% 06 tháng, 50% sau (trừ Nhà nước).</li>
  <li>điểm e: không vi phạm Điều 12 02 năm; điểm g: tư vấn niêm yết.</li>
</ul>
<p class="src">Nguồn: slide 16, Nghị định 155/2020/NĐ-CP (điểm d, đ, e, g khoản 1 Điều 109; khoản 2 Điều 108), Luật Chứng khoán 2019 (Điều 12)</p>`
  },
  {
    id: "rg-cd6-s17-d110-d111-ho-so-thu-tuc",
    front: `<p class="q">Trong bao lâu Sở giao dịch chứng khoán phải quyết định chấp thuận niêm yết và tổ chức đăng ký niêm yết phải đưa chứng khoán vào giao dịch?</p>
<p class="q">a) Chấp thuận trong 30 ngày kể từ ngày nhận hồ sơ đầy đủ, hợp lệ; đưa vào giao dịch trong 90 ngày kể từ ngày được chấp thuận<br>b) Chấp thuận trong 45 ngày; đưa vào giao dịch trong 60 ngày<br>c) Chấp thuận trong 90 ngày; đưa vào giao dịch trong 30 ngày<br>d) Chấp thuận ngay, không giới hạn thời hạn đưa vào giao dịch</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Điều 111 khoản 1: chấp thuận trong 30 ngày (hồ sơ hợp lệ), từ chối văn bản nêu lý do; khoản 2: đưa vào giao dịch trong 90 ngày.</li>
  <li>Hồ sơ khoản 1 Điều 110 (mẫu 28, 29; 01 tháng; báo cáo 02 năm, Điều 107).</li>
  <li>90 ngày không giao dịch: hủy bắt buộc (điểm đ khoản 1 Điều 120).</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (Điều 111; khoản 1 Điều 110; điểm đ khoản 1 Điều 120)</p>`
  },
  {
    id: "rg-cd6-d120-huy-niem-yet-bat-buoc",
    front: `<p class="q">Nêu một số trường hợp hủy bỏ niêm yết bắt buộc cổ phiếu công ty đại chúng theo Điều 120 Nghị định 155/2020/NĐ-CP và nghĩa vụ của công ty sau khi bị hủy niêm yết.</p>`,
    back: `<p class="tag">Điều 120</p>
<ul>
  <li>Khoản 1: b) ngừng hoạt động chính ≥01 năm; d) không giao dịch 12 tháng; đ) chưa giao dịch 90 ngày; e) lỗ 03 năm/lũy kế quá vốn/vốn chủ âm.</li>
  <li>k) giả mạo hồ sơ; l) vi phạm cấm Điều 12 (khoản 1, 2, 3, 7). Khoản 2: còn là công ty đại chúng: Upcom (Điều 133).</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (khoản 1, 2 Điều 120) · Luật Chứng khoán 2019 (Điều 12)</p>`
  },
  {
    id: "rg-cd6-d121-huy-niem-yet-tu-nguyen",
    front: `<p class="q">Điều kiện hủy bỏ niêm yết tự nguyện cổ phiếu, chứng chỉ quỹ theo Điều 121 Nghị định 155/2020/NĐ-CP?</p>
<p class="q">a) Đại hội đồng cổ đông/Đại hội nhà đầu tư thông qua với trên 50% số phiếu biểu quyết của các cổ đông không phải là cổ đông lớn; chỉ thực hiện sau tối thiểu 02 năm kể từ ngày có quyết định chấp thuận niêm yết trên Sở giao dịch chứng khoán<br>b) Được Hội đồng quản trị thông qua và thực hiện bất kỳ lúc nào<br>c) Chỉ cần báo cáo Ủy ban Chứng khoán Nhà nước trước 30 ngày<br>d) Sau tối thiểu 01 năm niêm yết và được 100% cổ đông đồng ý</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>a khoản 1: ĐHĐCĐ/ĐHĐT thông qua trên 50% phiếu cổ đông không phải cổ đông lớn; b: sau ≥02 năm từ chấp thuận.</li>
  <li>Khoản 3 hồ sơ (mẫu 32): quyết định đại hội, phương án quyền lợi cổ đông. Khoản 4: Sở quyết trong 07 ngày làm việc, từ chối nêu lý do văn bản.</li>
  <li>Khoản 2 chứng quyền: hủy sau ≥30 ngày, còn ≥10% hoặc sở hữu toàn bộ.</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (Điều 121)</p>`
  },
  {
    id: "rg-cd6-d122-dang-ky-niem-yet-lai",
    front: `<p class="q">Công ty có cổ phiếu bị hủy bỏ niêm yết theo Điều 120, Điều 121 Nghị định 155/2020/NĐ-CP khi nào được đăng ký niêm yết lại?</p>
<p class="q">a) Chỉ được đăng ký niêm yết lại sau khi giao dịch tối thiểu 02 năm trên hệ thống giao dịch Upcom; điều kiện, hồ sơ, thủ tục thực hiện theo Điều 110, Điều 111 của Nghị định<br>b) Được niêm yết lại ngay nếu khắc phục được nguyên nhân<br>c) Sau 06 tháng giao dịch trên Upcom<br>d) Không được niêm yết lại</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1 Điều 122: bị hủy theo Điều 120 và Điều 121 chỉ đăng ký niêm yết lại sau ≥02 năm giao dịch Upcom. Khoản 2: điều kiện/hồ sơ/thủ tục theo Điều 110 và Điều 111; kết hợp Điều 109 (vốn, vốn hóa, ROE, cổ đông, cam kết, tư vấn).</li>
</ul>
<p class="src">Nguồn: Nghị định 155/2020/NĐ-CP (Điều 122; Điều 109, 110, 111)</p>`
  },
  {
    id: "rg-cd6-s17-tt120-khop-lenh-tap-trung",
    front: `<p class="q">Phương thức giao dịch trên hệ thống giao dịch chứng khoán theo Điều 3 Thông tư 120/2020/TT-BTC và nguyên tắc khớp lệnh?</p>
<p class="q">a) Khớp lệnh tập trung (ưu tiên giá và thời gian) và giao dịch thỏa thuận (các bên tự thỏa thuận, thống nhất nội dung giao dịch)<br>b) Chỉ khớp lệnh liên tục, không có giao dịch thỏa thuận<br>c) Chỉ giao dịch thỏa thuận trên Upcom, khớp lệnh trên sàn niêm yết<br>d) Do công ty chứng khoán tự chọn phương thức cho từng lệnh</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1: khớp lệnh tập trung (ưu tiên giá/thời gian), giao dịch thỏa thuận. Định kỳ (mở cửa/đóng cửa/lưu động) và liên tục (khoản 4 Điều 2).</li>
  <li>Khoản 2: trừ chuyển quyền ngoài hệ thống; phiên mua bắt buộc (khoản 1 Điều 1). Khoản 3: quy chế Sở gồm phương thức/thời gian/giá tham chiếu/biên độ/ngắt mạch/lệnh/sửa/hủy/tạm ngừng mã.</li>
</ul>
<p class="src">Nguồn: slide 17 · Thông tư 120/2020/TT-BTC (Điều 2, Điều 3) · Luật Chứng khoán 2019 (Điều 50)</p>`
  },
  {
    id: "rg-cd6-s18-tt120-bien-do-ngat-mach",
    front: `<p class="q">Ai quyết định biên độ dao động giá và cơ chế ngắt mạch thị trường (circuit breaker)? Khi nào Ủy ban Chứng khoán Nhà nước can thiệp?</p>`,
    back: `<p class="tag">Điều 4-5</p>
<ul>
  <li>Điều 4: Sở quyết biên độ (Ủy ban chấp thuận); Ủy ban điều chỉnh khi cần. Điều 5: Sở quyết ngắt mạch (Ủy ban chấp thuận); Ủy ban quyết áp dụng/kết hợp biên độ.</li>
  <li>Biên độ = giới hạn dao động giá/ngày theo % tham chiếu; ngắt mạch = dừng tự động khi chạm ngưỡng.</li>
</ul>
<p class="src">Nguồn: slide 18 · Thông tư 120/2020/TT-BTC (khoản 1, 2, 3 Điều 2; Điều 4; Điều 5; điểm b khoản 3 Điều 3)</p>`
  },
  {
    id: "rg-cd6-s19-tt120-dat-lenh-co-du-tien",
    front: `<p class="q">Nhà đầu tư đặt lệnh mua, lệnh bán trên thị trường giao dịch chứng khoán phải tuân thủ nguyên tắc nào theo Điều 7 Thông tư 120/2020/TT-BTC?</p>`,
    back: `<p class="tag">Điều 7</p>
<ul>
  <li>Mua (khoản 1): đủ tiền tài khoản, trừ ký quỹ Điều 9; bảo lãnh lưu ký.</li>
  <li>Bán (khoản 3): có sẵn lưu ký, trừ chứng chỉ quỹ hoán đổi/cơ cấu đủ chứng chỉ quỹ/trong ngày Điều 10/chờ về.</li>
  <li>Cấm (khoản 4): mua/bán trùng mã trùng đợt định kỳ, trừ lệnh trước hiệu lực. Khoản 5: công ty kiểm soát/kiểm tra (điểm b khoản 1).</li>
</ul>
<p class="src">Nguồn: slide 19 · Thông tư 120/2020/TT-BTC (khoản 1, 3, 4, 5 Điều 7)</p>`
  },
  {
    id: "rg-cd6-s20-tt120-ban-khong-co-bao-dam",
    front: `<p class="q">Điều kiện thực hiện giao dịch bán khống có bảo đảm theo Điều 11 Thông tư 120/2020/TT-BTC?</p>
<p class="q">a) Nhà đầu tư mở tài khoản giao dịch bán khống có bảo đảm tại công ty chứng khoán được cung cấp dịch vụ cho vay chứng khoán; hợp đồng vay chứng khoán trên hệ thống vay và cho vay chứng khoán tại Tổng công ty lưu ký và bù trừ phải ghi tài sản bảo đảm, lãi suất vay, thời hạn vay, gia hạn vay, xử lý tài sản bảo đảm; chứng khoán được phép là cổ phiếu, chứng chỉ quỹ niêm yết, đăng ký giao dịch đáp ứng tiêu chí do Ủy ban Chứng khoán Nhà nước hướng dẫn; cấm bán khống trong 05 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông<br>b) Chỉ tổ chức được bán khống; không cần tài khoản riêng<br>c) Mọi chứng khoán trên sàn đều được bán khống, không cần hợp đồng vay<br>d) Bán khống tự do, chỉ cần ký hợp đồng với ngân hàng thương mại</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1: hợp đồng (Tổng lưu ký, bù trừ): bảo đảm/lãi suất/thời hạn/gia hạn/xử lý/tranh chấp/rủi ro/chi phí.</li>
  <li>Khoản 2: tài khoản bán khống riêng/tiểu khoản tại công ty cho vay, tách ký quỹ/trong ngày/thông thường.</li>
  <li>Khoản 3: cổ phiếu/chứng chỉ quỹ niêm yết/đăng ký đạt tiêu chí. Khoản 4: cấm 05 ngày trước đăng ký cuối. Khoản 5, 6: Ủy ban triển khai/tạm ngừng.</li>
</ul>
<p class="src">Nguồn: slide 20 · Thông tư 120/2020/TT-BTC (Điều 11)</p>`
  },
  {
    id: "rg-cd6-s21-tt120-giao-dich-trong-ngay",
    front: `<p class="q">Điều kiện thực hiện giao dịch trong ngày (T+0) theo Điều 10 Thông tư 120/2020/TT-BTC?</p>
<p class="q">a) Ký hợp đồng giao dịch trong ngày với công ty chứng khoán được cung cấp dịch vụ cho vay chứng khoán; chỉ mở 01 tài khoản giao dịch trong ngày tại mỗi công ty chứng khoán; tổng số chứng khoán bán bằng tổng số chứng khoán mua cùng mã trong cùng ngày; không áp dụng cho lô lẻ và giao dịch thỏa thuận; cấm trong 05 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông<br>b) Không cần hợp đồng, chỉ cần có đủ tiền trong tài khoản<br>c) Chỉ áp dụng cho cổ phiếu niêm yết trên HOSE, mọi mã đều được<br>d) Không giới hạn số tiền giao dịch trong ngày so với vốn chủ sở hữu công ty chứng khoán</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Khoản 1: ký hợp đồng trong ngày với công ty cho vay, vay/mua bắt buộc, rủi ro/chi phí. Điểm a, b khoản 2: 01 tài khoản riêng/tiểu khoản/công ty; khoản 4 Điều 7; không lẻ/thỏa thuận.</li>
  <li>Điểm đ: bán bằng mua cùng mã cùng ngày; thiếu: công ty trả thay. Cấm 05 ngày trước đăng ký cuối (khoản 3). Điểm h: giới hạn vốn chủ sở hữu/lưu hành.</li>
</ul>
<p class="src">Nguồn: slide 21 · Thông tư 120/2020/TT-BTC (Điều 10)</p>`
  },
  {
    id: "rg-cd6-s22-tt120-giao-dich-ky-quy",
    front: `<p class="q">Điều kiện thực hiện giao dịch ký quỹ theo Điều 9 Thông tư 120/2020/TT-BTC và trường hợp gọi ký quỹ bổ sung?</p>`,
    back: `<p class="tag">Điều 9</p>
<ul>
  <li>Khoản 1: ký quỹ với công ty cho vay: bảo đảm/xử lý/tranh chấp/rủi ro/chi phí.</li>
  <li>Khoản 2: cấm nhà đầu tư nước ngoài. Khoản 3: mỗi công ty 01 tài khoản riêng/tiểu.</li>
  <li>Khoản 4, 5: đạt tiêu chí. Khoản 6: dưới duy trì: gọi bổ sung, không bổ sung bán tài sản bảo đảm.</li>
  <li>Khoản 7: ngừng ký mới/cho vay, báo Ủy ban 48 giờ (khoản 9).</li>
</ul>
<p class="src">Nguồn: slide 22 · Thông tư 120/2020/TT-BTC (Điều 9)</p>`
  },
  {
    id: "rg-cd6-s23-tt120-tao-lap-thi-truong",
    front: `<p class="q">Nguyên tắc giao dịch tạo lập thị trường của thành viên giao dịch theo Điều 12 Thông tư 120/2020/TT-BTC?</p>
<p class="q">a) Trung thực, thiện chí; được yết giá hai chiều hoặc một chiều theo quy chế Sở giao dịch chứng khoán Việt Nam và hợp đồng tạo lập thị trường; chỉ được đặt lệnh giới hạn cho giao dịch tạo lập thị trường; giao dịch trên tài khoản tạo lập thị trường; được đồng thời tự doanh nhưng phải bảo đảm nguyên tắc về giá<br>b) Được đặt mọi loại lệnh, giao dịch trên tài khoản tự doanh thông thường<br>c) Không được đồng thời tự doanh<br>d) Chỉ yết giá hai chiều, mọi mã đều được tạo lập</p>`,
    back: `<p class="tag">Đáp án: a</p>
<ul>
  <li>Trung thực, thiện chí (điểm a khoản 1); yết hai chiều/một chiều theo quy chế/hợp đồng (điểm b khoản 1).</li>
  <li>Chỉ lệnh giới hạn; tự doanh bảo đảm nguyên tắc giá (điểm c khoản 1); yết hai chiều cùng đợt trên tài khoản tạo lập (khoản 2).</li>
  <li>Quy chế Sở sau Ủy ban chấp thuận (khoản 3); Sở đình chỉ/chấm dứt khi vi phạm (khoản 4).</li>
</ul>
<p class="src">Nguồn: slide 23 · Thông tư 120/2020/TT-BTC (Điều 12)</p>`
  },
  {
    id: "rg-cd6-d12-hanh-vi-bi-cam",
    front: `<p class="q">Điều 12 Luật Chứng khoán quy định những hành vi nào bị nghiêm cấm? Vì sao giao dịch khối lượng lớn hoặc đặt lệnh ảo không thể tự động kết luận là thao túng?</p>`,
    back: `<p class="tag">Ôn tập</p>
<ul>
  <li>CD1 đủ 07 khoản cấm (Điều 12 khoản 1-7); phân tích thao túng.</li>
  <li>Giao dịch lớn thực chưa thao túng; cần tạo cung/cầu/giá giả (khoản 49 Điều 4).</li>
  <li>Lệnh ảo không chuyển sở hữu thực/luân chuyển nhóm: thao túng; không suy lệnh hủy vi phạm. Chậm báo: chế tài báo.</li>
</ul>
<p class="src">Nguồn: slide 29–31, 52 (slide 52 trùng slide 31) · Luật Chứng khoán 2019, đã sửa đổi bởi Luật 56/2024/QH15 (khoản 49 Điều 4; khoản 3 Điều 12)</p>`
  },
  {
    id: "rg-cd7-01",
    front: `<p class="q">Hệ thống đăng ký chứng khoán, lưu ký chứng khoán, bù trừ và thanh toán giao dịch chứng khoán là gì? Vì sao không thể thiếu đối với thị trường chứng khoán? Nêu mục tiêu của từng khối nghiệp vụ.</p>`,
    back: `<p class="tag">Hạ-tầng trước/sau giao-dịch</p><ul><li>Đăng-ký/lưu-ký/bù-trừ/thanh-toán chứng-khoán: giao-dịch suôn-sẻ; thiếu → chỉ song-phương tự-phát.</li><li>Quản-lý tập-trung theo loại/nhà-đầu-tư; cập-nhật người sở-hữu, thực-hiện quyền phát-sinh từ sở-hữu.</li><li>Mục-tiêu: đăng-ký chính-xác số-lượng/người sở-hữu từng mã; lưu-ký an-toàn, bảo-mật, thuận-tiện; bù-trừ/thanh-toán chính-xác, nhanh, đầy-đủ, đúng-hạn.</li></ul><p class="src">Nguồn: 2024s1; Dũng09.2025s6; TT145s6,36-37; Luật Chứng-khoán 2019; NĐ155/2020/NĐ-CP; TT119/2020/TT-BTC, TT68/2024/TT-BTC, TT18/2025/TT-BTC, TT145/2026/TT-BTC (hiệu-lực 16/11/2026; thay TT119) (chưa xác định căn cứ)</p>`
  },
  {
    id: "rg-cd7-02",
    front: `<p class="q">Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC) do cơ quan nào quyết định thành lập, giải thể? Nhà nước nắm giữ bao nhiêu vốn? Điều lệ VSDC do ai phê chuẩn hoặc ban hành?</p>`,
    back: `<p class="tag">Thành-lập, sở-hữu, điều-lệ VSDC</p><ul><li>VSDC: doanh-nghiệp theo Luật Chứng-khoán, Luật Doanh-nghiệp; Nhà-nước giữ trên 50% vốn điều-lệ/cổ-phần biểu-quyết.</li><li>Thủ-tướng quyết-định thành-lập, giải-thể, mô-hình, sở-hữu, chức-năng, cơ-cấu tổ-chức theo đề-nghị Bộ-trưởng Tài-chính; UBCKNN giám-sát.</li><li>Điều-lệ, nhân-sự chủ-chốt: Bộ-trưởng phê-chuẩn/ban-hành/bổ-nhiệm/miễn-nhiệm theo đề-nghị Hội-đồng thành-viên/quản-trị và ý-kiến Chủ-tịch UBCKNN.</li></ul><p class="src">Nguồn: 2024 slide 4-6; Luật Chứng-khoán 2019 (VSDC)</p>`
  },
  {
    id: "rg-cd7-03",
    front: `<p class="q">Quyền và nghĩa vụ cốt lõi nào thuộc về Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC)? Quy chế nghiệp vụ của VSDC có nhiệm vụ gì và phải qua thủ tục nào?</p>`,
    back: `<p class="tag">Quyền/nghĩa-vụ VSDC</p><ul><li>Quyền: ban-hành quy-chế sau chấp-thuận UBCKNN; cấp mã/ISIN; chấp-thuận/hủy đăng-ký, tư-cách thành-viên; đình-chỉ lưu-ký; dùng nguồn hỗ-trợ khi mất khả-năng thanh-toán.</li><li>Nghĩa-vụ: giám-sát nghiệp-vụ/sở-hữu nước-ngoài/tuân-thủ thành-viên (điểm b,d,đ,g,h,i,l,m khoản 2 Điều 55); bảo-mật/tách-biệt khách-hàng/các quỹ.</li><li>Từ-chối phong-tỏa/cầm-giữ/trích-chuyển chưa đồng-ý, trừ cơ-quan thẩm-quyền/kiểm-toán-viên; chịu thiệt-hại do lỗi mình (khoản 5 Điều 3 Thông-tư 145/2026/TT-BTC), trừ bất-khả-kháng/lỗi bên-khác; quy-chế cụ-thể-hóa quy-trình nghiệp-vụ.</li></ul><p class="src">Nguồn: 2024s7-11; Dũng09.2025s9; Luật Chứng-khoán 2019 (khoản 2 Điều 55); TT145 (khoản 5 Điều 3, sửa khoản 3)</p>`
  },
  {
    id: "rg-cd7-04",
    front: `<p class="q">Thành viên lưu ký (TVLK) là ai? Điều kiện đăng ký hoạt động lưu ký chứng khoán khác nhau thế nào giữa công ty chứng khoán và ngân hàng thương mại? Thời hạn cấp giấy chứng nhận và đình chỉ hoạt động lưu ký là bao lâu?</p>`,
    back: `<p class="tag">TVLK: khái-niệm, điều-kiện, thời-hạn</p><ul><li>TVLK (khoản 1 Điều 56): công-ty chứng-khoán, ngân-hàng thương-mại/chi-nhánh nước-ngoài có Giấy chứng-nhận UBCKNN, VSDC chấp-thuận.</li><li>Điều-kiện: công-ty chứng-khoán được phép môi-giới; ngân-hàng có phép gồm lưu-ký, đạt an-toàn vốn tối-thiểu, lãi năm-cuối, đủ thiết-bị.</li><li>15 ngày cấp giấy; 12 tháng đăng-ký TVLK, hoạt-động; đình-chỉ tối-đa 90 ngày; thu-hồi khi không khắc-phục/không hoạt-động 12 tháng, mất phép, chấm-dứt/chuyển-đổi, tự-chấm-dứt-được-chấp-thuận, không đạt Điều 57.</li></ul><p class="src">Nguồn: 2024s10-11,14-18; Luật Chứng-khoán 2019 (khoản 1 Điều 56; Điều 57)</p>`
  },
  {
    id: "rg-cd7-05",
    front: `<p class="q">Thành viên bù trừ (TVBT) trực tiếp và thành viên bù trừ chung khác nhau thế nào? Vốn điều lệ, vốn chủ sở hữu tối thiểu và tỷ lệ an toàn tài chính để cung cấp dịch vụ bù trừ, thanh toán là bao nhiêu? UBCKNN cấp giấy chứng nhận trong bao lâu, đình chỉ tối đa bao lâu?</p>`,
    back: `<p class="tag">TVBT trực-tiếp/chung: vốn, đình-chỉ</p><ul><li>Trực-tiếp: tự bù-trừ mình/khách-hàng; chung: thêm TVLK-giao-dịch không bù-trừ + khách-hàng của họ (ngân-hàng: phái-sinh-cho-mình).</li><li>Vốn tối-thiểu: trực-tiếp 1.000 tỷ ngân-hàng/250 tỷ CTCK; chung 7.000/900 tỷ. CTCK: nợ/vốn chủ-sở-hữu ≤05 lần, vốn khả-dụng ≥260% liên-tục 12 tháng (ngân-hàng: an-toàn-vốn 12 tháng).</li><li>Cấp 15 ngày; đăng-ký trong 12 tháng; đình-chỉ tối-đa 12 tháng (giả-mạo/sai-mục-đích/không-đạt khoản 2, khoản 3 Điều 151 NĐ155/2020 trong 06-tháng liên-tiếp; khoản 5 Điều 151: khác).</li></ul><p class="src">Nguồn: 2024s10,12,19-24; Luật Chứng-khoán 2019; NĐ155/2020/NĐ-CP (Điều 151)</p>`
  },
  {
    id: "rg-cd7-06",
    front: `<p class="q">Đăng ký chứng khoán tại Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC) là gì? Chứng khoán nào phải đăng ký, ai thực hiện đăng ký và đăng ký những thông tin gì?</p>`,
    back: `<p class="tag">Đăng-ký chứng-khoán tập-trung tại VSDC</p><ul><li>Ghi-nhận tổ-chức phát-hành/công-ty đại-chúng, chứng-khoán, người sở-hữu; VSDC quản-lý tập-trung Sổ đăng-ký người sở-hữu; chứng-khoán ghi-sổ, cấp mã/ISIN (Điều 5 TT145/2026).</li><li>Khoản 1–3 Điều 149 NĐ155/2020/NĐ-CP phải đăng-ký tập-trung; tổ-chức đăng-ký theo Điều 4 Thông-tư 145, chịu trách-nhiệm chính-xác/đầy-đủ/kịp-thời.</li><li>TT145 không điều-chỉnh: công-cụ nợ Chính-phủ, trái-phiếu Chính-phủ bảo-lãnh/chính-quyền địa-phương/doanh-nghiệp riêng-lẻ, bù-trừ/thanh-toán phái-sinh; hiệu-lực 16/11/2026 (Điều 1).</li></ul><p class="src">Nguồn: Dũng09.2025s13-15,49; TT145s10,12-14; 2024s30-31; NĐ155/2020/NĐ-CP (khoản 1–3 Điều 149); TT145/2026/TT-BTC (Điều 1,4,5; 16/11/2026)</p>`
  },
  {
    id: "rg-cd7-07",
    front: `<p class="q">Thời gian xử lý hồ sơ đăng ký chứng khoán lần đầu tại VSDC là bao lâu? VSDC cấp mã và giấy chứng nhận đăng ký gồm những gì? Khi nào phải điều chỉnh thông tin đã đăng ký?</p>`,
    back: `<p class="tag">Đăng-ký lần-đầu: 05 ngày làm-việc</p><ul><li>Cổ-phiếu/chứng-chỉ quỹ đóng/trái-phiếu doanh-nghiệp công-chúng: 05 ngày làm-việc; công-cụ nợ Chính-phủ: 01 ngày (quy-chế VSDC, TT145/2026).</li><li>Cấp mã/ISIN; giấy chứng-nhận: tên, mã, số-lượng đăng-ký, thời-gian bắt-đầu nhận lưu-ký.</li><li>Điều-chỉnh khi đổi số-lượng (phát-hành thêm/hủy/cổ-tức cổ-phiếu/chia-tách/hoán-đổi), tên, địa-chỉ, trụ-sở, thuế, người đại-diện, thông-tin nhà-đầu-tư; tổ-chức đăng-ký chịu trách-nhiệm, công-ty tư-vấn trong phạm-vi liên-quan.</li></ul><p class="src">Nguồn: Dũng09.2025s16,54-57; TT145s15; 2024s7; TT145/2026/TT-BTC (quy-chế VSDC)</p>`
  },
  {
    id: "rg-cd7-08",
    front: `<p class="q">Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC) thực hiện quyền của người sở hữu chứng khoán như thế nào? Ai mới được nhận các quyền phát sinh liên quan đến chứng khoán?</p>`,
    back: `<p class="tag">Nhận quyền: chỉ người trên Sổ ngày đăng-ký cuối-cùng</p><ul><li>VSDC lập danh-sách, tính/phân-bổ quyền theo tỷ-lệ tổ-chức phát-hành thông-báo; thay mặt chi-trả cổ-tức, trái-tức.</li><li>Ủy-quyền: bỏ-phiếu, nhận lãi/gốc trái-phiếu, cổ-tức tiền/cổ-phiếu, mua phát-hành thêm, chuyển-đổi trái-phiếu, đổi tên/tách/gộp cổ-phiếu.</li><li>Ý-nghĩa: bảo-vệ quyền hợp-pháp người sở-hữu; tiền-đề bắt-buộc để lưu-ký tại VSDC.</li></ul><p class="src">Nguồn: 2024s30,32; Dũng09.2025s17; TT145s16; Luật Chứng-khoán 2019</p>`
  },
  {
    id: "rg-cd7-09",
    front: `<p class="q">Chuyển quyền sở hữu chứng khoán đã đăng ký tập trung tại VSDC có hiệu lực khi nào? Phân biệt chuyển quyền qua Sở giao dịch chứng khoán và ngoài hệ thống giao dịch chứng khoán, cho ví dụ.</p>`,
    back: `<p class="tag">Hiệu-lực chuyển-quyền: ngày bút-toán ghi-sổ</p><ul><li>Đã lưu-ký: ngày bút-toán tài-khoản lưu-ký VSDC; khoản 1 Điều 61 Luật Chứng-khoán chưa lưu-ký: ngày ghi Sổ đăng-ký VSDC quản-lý.</li><li>Qua hệ-thống: mua-bán qua Sở, VSDC ghi-giảm bên bán/ghi-tăng bên mua. Ngoài hệ-thống: không mua-bán/không qua Sở được.</li><li>Ngoài hệ-thống gồm: cho tặng/thừa-kế, lô-lẻ, bản-án, chia/tách/hợp-nhất/sáp-nhập, góp vốn cổ-phần, hoán-đổi ETF, chào-mua công-khai, xử-lý bảo-đảm; khác/đổi tỷ-lệ ngoại cần chấp-thuận UBCKNN.</li></ul><p class="src">Nguồn: 2024s33-39; Dũng09.2025s18-19,58-59; Luật Chứng-khoán 2019 (khoản 1 Điều 61)</p>`
  },
  {
    id: "rg-cd7-10",
    front: `<p class="q">Mô hình lưu ký chứng khoán 2 cấp hoạt động thế nào? Tài khoản lưu ký chứng khoán khác tài khoản giao dịch chứng khoán ở đâu? Việc lưu ký chứng khoán tại VSDC có hiệu lực khi nào?</p>`,
    back: `<p class="tag">Lưu-ký 2 cấp: khách-hàng → TVLK → VSDC</p><ul><li>Cấp 1: tài-khoản+hợp-đồng lưu-ký tại TVLK. Cấp 2: TVLK tái lưu-ký tại VSDC (ủy-quyền khách-hàng); nhà-đầu-tư không mở trực-tiếp VSDC — trừ ngoại-lệ: Tổng-công-ty Đầu-tư/Kinh-doanh-vốn Nhà-nước, ngân-hàng/bảo-hiểm (trái-phiếu), trung-tâm ngoại.</li><li>Lưu-ký gồm: mở/quản-lý tài-khoản, ký-gửi/rút/chuyển-khoản, phong-tỏa/giải-tỏa, cầm-cố/giải-tỏa, vay/cho-vay; chứng-khoán đại-chúng/niêm-yết/đăng-ký-giao-dịch phải lưu-ký tập-trung trước (trừ Bộ Tài-chính).</li><li>Hiệu-lực: VSDC hạch-toán trên tài-khoản TVLK/mở-trực-tiếp; bút-toán ghi-sổ = chuyển-giao chứng-chỉ. Tài-khoản lưu-ký ≠ giao-dịch.</li></ul><p class="src">Nguồn: 2024s40-41,47; Dũng09.2025s4,24,62-64; TT145s19-21; TT119/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd7-11",
    front: `<p class="q">Tại mỗi thành viên lưu ký, nhà đầu tư được mở bao nhiêu tài khoản lưu ký chứng khoán? Nêu các ngoại lệ đối với thành viên lưu ký, công ty quản lý quỹ, quỹ đầu tư nước ngoài, doanh nghiệp bảo hiểm.</p>`,
    back: `<p class="tag">01 tài-khoản lưu-ký/TVLK — ngoại-lệ</p><ul><li>Nhà-đầu-tư: 01/TVLK (ngoại: sau mã giao-dịch); TVLK: 01 tại VSDC, không mở khác.</li><li>Ngoại-lệ: ETF; tự-doanh sót; ký-quỹ (không-TVBT); chứng-quyền/tạo-lập-thị-trường +01.</li><li>Quỹ: 01 tại 01 ngân-hàng lưu-ký/giám-sát duy-nhất (ngoại: 01/mã); QLQ tách công-ty/quỹ, ủy-thác 02 (01 nội/01 ngoại)/ngân-hàng, chi-nhánh-ngoại 02; CTCK ngoại 02; bảo-hiểm 02 (vốn/phí), ngoại giữ >50% vốn → vốn chủ-sở-hữu chịu ngoại.</li></ul><p class="src">Nguồn: Dũng09.2025s27-30,65-68; 2024s42-46; TT119/2020/TT-BTC (Điều 14); TT145s22</p>`
  },
  {
    id: "rg-cd7-12",
    front: `<p class="q">Ký gửi, rút, chuyển khoản chứng khoán không qua giao dịch và phong tỏa, giải tỏa chứng khoán thực hiện trong bao lâu? Người sở hữu chỉ được rút chứng khoán trong phạm vi nào?</p>`,
    back: `<p class="tag">Ký-gửi/rút/chuyển-khoản/phong-tỏa: 01 ngày làm-việc</p><ul><li>Chỉ chứng-khoán đã đăng-ký VSDC được ký-gửi (tự-do/hạn-chế chuyển-nhượng) qua TVLK; TVLK tái ký-gửi trong 01 ngày làm-việc.</li><li>Rút: chỉ trong số-lượng trên tài-khoản, trừ tạm-giữ/phong-tỏa; VSDC xác-nhận, ghi sang danh-sách chưa lưu-ký.</li><li>Chuyển-khoản không qua giao-dịch, phong-tỏa/giải-tỏa: 01 ngày làm-việc; chứng-từ điện-tử = giấy, TVLK chịu trách-nhiệm chính-xác (TT18/2025).</li></ul><p class="src">Nguồn: Dũng09.2025s73-77; TT145s20; TT119/2020/TT-BTC; TT18/2025/TT-BTC (s32)</p>`
  },
  {
    id: "rg-cd7-13",
    front: `<p class="q">Bù trừ song phương và bù trừ đa phương khác nhau thế nào? Nguyên tắc bù trừ chứng khoán, bù trừ tiền và thanh toán chuyển giao chứng khoán đồng thời với thanh toán tiền (DVP) là gì?</p>`,
    back: `<p class="tag">Song-phương/đa-phương — nghĩa-vụ ròng, DVP</p><ul><li>Song-phương: cùng ngày theo cặp đối-tác/loại chứng-khoán. Đa-phương: giữa mọi bên theo loại, không xác-định đối-tác cụ-thể.</li><li>Bù-trừ chứng-khoán theo từng mã, tách môi-giới nội/ngoại/tự-doanh; bù-trừ tiền chung nhận-trả cùng thời-gian/phương-thức.</li><li>DVP: chuyển chứng-khoán tại VSDC đồng-thời chuyển tiền tại ngân-hàng thanh-toán; TVBT chịu trách-nhiệm nghĩa-vụ khách-hàng (kể cả TVLK không bù-trừ).</li></ul><p class="src">Nguồn: 2024s48-51; Dũng09.2025s35-37,82; TT145s25-27</p>`
  },
  {
    id: "rg-cd7-14",
    front: `<p class="q">Chu kỳ thanh toán giao dịch cổ phiếu, chứng chỉ quỹ so với trái phiếu doanh nghiệp niêm yết là T+2 hay T+1? Vào những giờ nào thành viên lưu ký phải xác nhận đủ tiền, đủ chứng khoán thanh toán?</p>`,
    back: `<p class="tag">Cổ-phiếu T+2; trái-phiếu niêm-yết T+1</p><ul><li>Cổ-phiếu/chứng-chỉ quỹ/chứng-quyền: T+2 (11h00–11h30 ngày T+2); trái-phiếu doanh-nghiệp niêm-yết: T+1 (14h00–14h30), sau tức-thời từng giao-dịch (T+0→T+2).</li><li>Đa-phương netting: tiết-kiệm thanh-khoản, rủi-ro lan-truyền, cần quỹ hỗ-trợ/bù-trừ. Tức-thời gross DVP: phải có sẵn tiền/chứng-khoán.</li><li>10h45 ngày T+2 đủ tiền (thiếu: vay quỹ/ngân-hàng thanh-toán, không được sẽ lùi); thiếu chứng-khoán vay xong ≤14h45 ngày T+1.</li></ul><p class="src">Nguồn: Dũng09.2025s83-84; TT145s26-28; 2024s65</p>`
  },
  {
    id: "rg-cd7-15",
    front: `<p class="q">Đối chiếu, xác nhận giao dịch sau khi khớp lệnh thực hiện khi nào? Sửa lỗi sau giao dịch xử lý thế nào khi thành viên lưu ký là công ty chứng khoán có tài khoản tự doanh và khi không có tài khoản tự doanh?</p>`,
    back: `<p class="tag">Đối-chiếu cuối T+0; xác-nhận T+1; sửa-lỗi qua tự-doanh</p><ul><li>VSDC thông-báo cuối ngày T+0; TVLK đối-chiếu, xác-nhận T+1 16h30 (cổ-phiếu/chứng-chỉ quỹ)/08h30 (trái-phiếu); hồ-sơ sửa-lỗi 14h30/08h30 ngày T+1.</li><li>Sửa-lỗi: đặt nhầm/sai lệnh khách-hàng, thiếu số-dư thanh-toán, lỗi xác-nhận số-dư ngân-hàng lưu-ký–công-ty chứng-khoán.</li><li>Có tự-doanh: thành tự-doanh. Không: tài-khoản sửa-lỗi tạm hạch-toán, nhận chứng-khoán bán ngay phiên gần-nhất; vượt tỷ-lệ ngoại tối-đa phải bán giảm; khác chờ chấp-thuận UBCKNN.</li></ul><p class="src">Nguồn: Dũng09.2025s38-39,85-86; 2024s66-69; TT145s29</p>`
  },
  {
    id: "rg-cd7-16",
    front: `<p class="q">Theo Thông tư 145/2026/TT-BTC hiện hành, thành viên lưu ký được hỗ trợ thế nào khi thiếu tiền hoặc chứng khoán? Khi nào giao dịch bị lùi hay loại bỏ thanh toán, và bồi thường được xác định ra sao?</p>`,
    back: `<p class="tag">Thiếu tiền/chứng-khoán: Điều 54/28; lùi ≤03 ngày</p><ul><li>Thiếu tiền: quỹ hỗ-trợ (Điều 54), vay ngân-hàng. Thiếu chứng-khoán: vay; lùi trừ Điều 29; thanh-toán chung ngày kế; bồi-thường thỏa-thuận (5%/ngày cũ ≠ quy-tắc TT145).</li><li>Loại-bỏ (Điều 29): bán không-có-sẵn (trừ hướng-dẫn Bộ Tài-chính), bán trước xác-nhận, sau đình-chỉ thanh-toán, tin-trùng/sai, không-vay/hết-lùi-vẫn-thiếu, thiếu xác-nhận phong-tỏa; chỉ khoản2 Điều29 bồi-thường (trừ NPF/20% cũ) — NPF riêng Điều30, T+5 cũ bỏ.</li></ul><p class="src">Nguồn: Dũng09.2025s40-44,88-89; TT145s31-32; TT145/2026/TT-BTC (Điều 24, Điều 27, Điều 28–30, Điều 54)</p>`
  },
  {
    id: "rg-cd7-17",
    front: `<p class="q">Quỹ hỗ trợ thanh toán (trước CCP) và Quỹ bù trừ (khi triển khai CCP) khác nhau thế nào về chủ thể đóng góp, mức đóng góp và mục đích? Khi thành viên bù trừ thiếu tiền theo cơ chế CCP, thứ tự sử dụng các nguồn bảo đảm thanh toán là gì?</p>`,
    back: `<p class="tag">Quỹ hỗ-trợ ≠ Quỹ bù-trừ (CCP)</p><ul><li>Quỹ hỗ-trợ: TVLK đóng — 120-triệu-ban-đầu, 0,01%/năm,≤2,5-tỷ/năm, lũy-kế-≤15-20-tỷ; hỗ-trợ mất-khả-năng-thanh-toán+tạm-thời; chỉ-hoàn-khi-thu-hồi-giấy-TVLK (chuyển-tiếp: không-cấp TVBT sau 12 tháng; 12 tháng đầu như quỹ bù-trừ).</li><li>Quỹ bù-trừ (TVBT đóng): ≥20-tỷ trực-tiếp/30-tỷ chung ban-đầu, đánh-giá-hằng-tháng; hoàn-tất nghĩa-vụ khi-mất-khả-năng-thanh-toán.</li><li>CCP: B1:ký-quỹ-mình → B2:quỹ-mình → B3:quỹ-TVBT-khác → B4:vốn trung-tâm; vẫn-thiếu: đóng bổ-sung bất-thường; hoàn-trả ngày-liền-sau +lãi/chi-phí.</li></ul><p class="src">Nguồn: TT145s32-34; 2024s71,74-76; TT119/2020/TT-BTC (Điều 35)</p>`
  },
  {
    id: "rg-cd7-18",
    front: `<p class="q">Cơ chế đối tác bù trừ trung tâm (CCP) là gì, áp dụng cho chứng khoán nào? Ký quỹ bù trừ của nhà đầu tư và của thành viên bù trừ khác nhau thế nào về tỷ lệ tiền, chứng khoán và tài sản đủ điều kiện làm ký quỹ?</p>`,
    back: `<p class="tag">CCP thế-vị: đa-phương cổ-phiếu/chứng-chỉ quỹ/chứng-quyền</p><ul><li>Tổ-chức bù-trừ trung-tâm thế-vị thành đối-tác, kế-thừa quyền/nghĩa-vụ; trước CCP VSDC đa-phương theo mã, cùng ngày thanh-toán.</li><li>Ký-quỹ nhà-đầu-tư: ban-đầu 100% giá-trị mua; chứng-khoán ≤40%; 01 tài-khoản ký-quỹ/mỗi tài-khoản giao-dịch; tài-sản thuộc sở-hữu nhà-đầu-tư.</li><li>TVBT: tiền ≥90%; không bổ-sung đủ/kịp-thời có thể đình-chỉ giao-dịch/từ-chối thế-vị. Chứng-khoán ký-quỹ: không cảnh-báo/kiểm-soát/tạm-ngừng, không bảo-đảm/phong-tỏa/tạm-giữ, tự-do chuyển-nhượng, đã lưu-ký, thuộc quyền sở-hữu; vẫn hưởng quyền, không chuyển-nhượng/tặng-cho/thế-chấp/ký-quỹ lại.</li></ul><p class="src">Nguồn: 2024s49-50,53-64; TT145s26,33; TT119/2020/TT-BTC (Điều 29, Điều 30)</p>`
  },
  {
    id: "rg-cd7-19",
    front: `<p class="q">Mua cổ phiếu không yêu cầu đủ tiền (NPF) áp dụng cho đối tượng nào và cơ chế trách nhiệm của công ty chứng khoán, nhà đầu tư tổ chức nước ngoài khi thiếu tiền thanh toán là gì? Thông tư 18/2025/TT-BTC và Thông tư 145/2026/TT-BTC có điểm mới nào trong lĩnh vực đăng ký, lưu ký, bù trừ, thanh toán?</p>`,
    back: `<p class="tag">NPF: tổ-chức-ngoài mua không-đủ 100% tiền</p><ul><li>TT68/2024/TT-BTC: tổ-chức-ngoài mua cổ-phiếu không-cần-đủ 100% tiền lúc đặt-lệnh; CTCK đánh-giá rủi-ro định-mức-tiền-phải-có (nếu-có).</li><li>Thiếu-tiền: CTCK thanh-toán-thay (vay-quỹ-trong-đóng-góp), phong-tỏa cổ-phiếu; nhà-đầu-tư xác-nhận trước-hết phiên-chiều ngày đó, đủ-tiền ≤hết phiên-chiều hôm-sau, không→tự-doanh; ngân-hàng lưu-ký đề-nghị từ-chối ≤9h30-T+2.</li><li>TT18/2025: chứng-từ-điện-tử=giấy, TVLK chịu-trách-nhiệm-chính-xác; sửa TT119/2020. TT145/2026 (16/11/2026) thay TT119/2020, loại-trừ: phái-sinh/trái-phiếu-riêng-lẻ/công-cụ-nợ-Chính-phủ/bảo-lãnh/chính-quyền-địa-phương; lùi-≤03-ngày, bồi-thường-thỏa-thuận; quỹ hỗ-trợ 120-triệu, 0,01%, ≤2,5-tỷ/năm, lũy-kế-15/20-tỷ (môi-giới-ngân-hàng/tự-doanh); CCP 20/30 tỷ.</li></ul><p class="src">Nguồn: Dũng09.2025s32,43-44,87; TT145s10,26,28,30,32-33; TT68/2024/TT-BTC, TT18/2025/TT-BTC, TT145/2026/TT-BTC (Điều 1, 28, 30, 53–54)</p>`
  },
  {
    id: "rg-cd8-01",
    front: `<p class="q">Mục tiêu của công bố thông tin trên thị trường chứng khoán là gì? Bốn nguyên tắc công bố thông tin là gì?</p>`,
    back: `<p class="tag">Mục-tiêu: giao-dịch trôi-chảy, trật-tự; giá công-bằng, chính-xác nhất nhờ thông-tin tức-thời</p>
<ul>
<li><strong>1· Đầy-đủ, chính-xác:</strong> đủ thông-tin-ảnh-hưởng-nhà-đầu-tư; không-xuyên-tạc, không-giấu-tin-bất-lợi; tin-quan-trọng-định-kỳ phải kiểm-toán; sai-lệch chịu trách-nhiệm thiệt-hại.</li>
<li><strong>2· Kịp-thời, liên-tục:</strong> công-bố ngay-khi có tài-liệu, đồng-thời đa-phương-tiện; gồm cả tức-thời và định-kỳ.</li>
<li><strong>3· Công-bằng:</strong> tiếp-cận đồng-thời; không ưu-tiên cổ-đông đặc-biệt. Ngoại-lệ—tư-vấn, tín-nhiệm, đối-tác: bảo-mật.</li>
<li><strong>4· Trách-nhiệm:</strong> tổ-chức công-bố chịu trách-nhiệm hoàn-toàn về thông-tin đã công-bố.</li>
</ul>
<p class="src">Nguồn: slide 2, 3, 4, 5, 6 · Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-02",
    front: `<p class="q">Những đối tượng nào là đối tượng công bố thông tin? Đối tượng công bố thông tin phải tuân thủ yêu cầu nào?</p>`,
    back: `<p class="tag">Đối-tượng CBTT; yêu-cầu tuân-thủ</p>
<ul>
<li>Công-ty-đại-chúng; phát-hành/niêm-yết trái-phiếu doanh-nghiệp ra công-chúng; công-ty-chứng-khoán/quản-lý-quỹ, chi-nhánh nước-ngoài tại Việt-Nam; Sở-Giao-dịch-Chứng-khoán-Việt-Nam và công-ty con; Tổng-công-ty-Lưu-ký/Bù-trừ-Chứng-khoán-Việt-Nam.</li>
<li>Cổ-đông-lớn/nhóm-liên-quan từ 5% cổ-phiếu biểu-quyết công-ty-đại-chúng/công-ty-đầu-tư-chứng-khoán-đại-chúng, 5% chứng-chỉ-quỹ quỹ-đóng; nhóm-nhà-đầu-tư-nước-ngoài-liên-quan tương-tự; cổ-đông-sáng-lập hạn-chế chuyển-nhượng CTĐC/ĐTĐCĐC; người-nội-bộ CTĐC/quỹ-đại-chúng/ĐTĐCĐC+người-có-liên-quan-nội-bộ.</li>
<li>Yêu-cầu: đầy-đủ/chính-xác/kịp-thời; chịu trách-nhiệm pháp-luật; đổi nội-dung đã CBTT: CBTT-kịp+kèm-lý-do; Điều-118 Luật-Chứng-khoán-2019: đồng-thời báo-cáo UBCKNN/nơi niêm-yết/đăng-ký; lưu-giữ tin đã CBTT.</li>
</ul>
<p class="src">Nguồn: slide 8, 9, 10, Luật Chứng-khoán 2019 (Điều 118), Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-03",
    front: `<p class="q">Công bố thông tin thực hiện qua những phương tiện nào? Công ty đại chúng, tổ chức niêm yết phải công bố trên phương tiện nào? Nghĩa vụ phát sinh ngày nghỉ, ngày lễ xử lý thế nào?</p>`,
    back: `<p class="tag">5 phương-tiện CBTT; bắt-buộc (1)+(2), niêm-yết (1)+(2)+(3)</p>
<ul>
<li>(1)trang-điện-tử tổ-chức; (2)hệ-thống-UBCKNN; (3)trang-Sở-giao-dịch/Quy-chế-Sở; (4)trang-TCT-Lưu-ký/Bù-trừ; (5)phương-tiện-đại-chúng-khác theo pháp-luật.</li>
<li>Bắt-buộc (1)+(2): CTĐC/phát-hành/kinh-doanh-chứng-khoán; (1)+(2)+(3): niêm-yết/đăng-ký-giao-dịch, kinh-doanh-chứng-khoán, quỹ-niêm-yết, ĐTĐCĐC.</li>
<li>Nghỉ/lễ: CTĐC/phát-hành/niêm-yết/đăng-ký/kinh-doanh-CK CBTT trên-trang-mình +xong ngày-làm-việc-liền-sau (khác: ngày-làm-việc-liền-sau); đủ-phương-tiện+điện-tử: miễn-bản-giấy UBCKNN/Sở.</li>
<li>Gửi UBCKNN/Sở: văn-bản/dữ-liệu-điện-tử chữ-ký-số. Trang-bắt-buộc (CTĐC/trái-phiếu-công-chúng/kinh-doanh-chứng-khoán): ngành-nghề, Cổng-quốc-gia-đăng-ký-kinh-doanh, mục-quan-hệ-cổ-đông (Điều-lệ/Quy-chế-quản-trị-nội-bộ/Cáo-bạch nếu-có; tin-định-kỳ/bất-thường/theo-yêu-cầu); báo UBCKNN/Sở+công-khai địa-chỉ trong 03-ngày-làm-việc lập/đổi-trang.</li>
</ul>
<p class="src">Nguồn: slide 11, 12, 13, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-04",
    front: `<p class="q">Việc công bố thông tin của tổ chức, cá nhân do ai thực hiện? Cán bộ chuyên trách công bố thông tin phải đáp ứng tiêu chuẩn gì?</p>`,
    back: `<p class="tag">Người thực-hiện CBTT; tiêu-chuẩn cán-bộ chuyên-trách</p>
<ul>
<li>Tổ-chức: đại-diện-theo-pháp-luật/được-ủy-quyền CBTT. Cá-nhân: tự/ủy-quyền người-khác CBTT.</li>
<li>Thiết-lập bộ-máy CBTT, ban-hành quy-định CBTT, bổ-nhiệm cán-bộ-ủy-quyền; CTĐC: quy-chế bắt-buộc (điểm-c khoản-2 Điều-7).</li>
<li>Cán-bộ: kiến-thức kế-toán/tài-chính, kỹ-năng tin-học; đủ-giờ liên-hệ/ghi-nhận/trả-lời cổ-đông định-kỳ +việc quản-trị; trách-nhiệm CBTT trước công-chúng đầu-tư (pháp-luật/Điều-lệ); công-khai tên/số-điện-thoại.</li>
</ul>
<p class="src">Nguồn: slide 6, 10, Phụ-lục bổ-sung slide 8, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-05",
    front: `<p class="q">Khi nào đối tượng công bố thông tin được tạm hoãn công bố thông tin? Vi phạm quy định về công bố thông tin bị xử lý thế nào?</p>`,
    back: `<p class="tag">Tạm hoãn CBTT khi bất-khả-kháng; xử-lý vi-phạm</p>
<ul>
<li>Bất-khả-kháng (thiên-tai, hỏa-hoạn…): báo-cáo UBCKNN, Sở giao-dịch ngay khi xảy ra, nêu lý-do; đồng-thời CBTT việc tạm-hoãn; khắc-phục xong: CBTT đầy-đủ thông-tin chưa CBTT.</li>
<li>Vi-phạm: kỷ-luật, phạt hành-chính hoặc truy-cứu hình-sự theo tính-chất, mức-độ; gây thiệt-hại phải bồi-thường.</li>
</ul>
<p class="src">Nguồn: slide 14, 15 · Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-06",
    front: `<p class="q">Công ty đại chúng phải công bố báo cáo tài chính năm đã kiểm toán trong thời hạn nào? Là công ty mẹ hoặc đơn vị kế toán cấp trên thì công bố mấy báo cáo?</p>`,
    back: `<p class="tag">BCTC năm kiểm-toán: hạn 10 ngày, tối-đa 90 ngày</p>
<ul>
<li>Chậm-nhất 10 ngày từ ngày tổ-chức kiểm-toán được chấp-thuận ký báo-cáo kiểm-toán; không-quá 90 ngày từ kết-thúc năm tài-chính; bỏ gia-hạn.</li>
<li>Đầy-đủ báo-cáo/phụ-lục/thuyết-minh theo kế-toán doanh-nghiệp; CBTT trên trang công-ty + phương-tiện UBCKNN/Sở giao-dịch nếu niêm-yết/đăng-ký giao-dịch.</li>
<li>Công-ty mẹ: 02 báo-cáo (riêng + hợp-nhất). Đơn-vị cấp-trên có đơn-vị trực-thuộc kế-toán riêng: tổng-hợp. Vừa mẹ vừa cấp-trên: 02 (tổng-hợp + hợp-nhất).</li>
</ul>
<p class="src">Nguồn: slide 18 · Thông-tư 96/2020/TT-BTC (CBTT định-kỳ CTĐC)</p>`
  },
  {
    id: "rg-cd8-07",
    front: `<p class="q">Thời hạn công bố báo cáo thường niên, tài liệu họp Đại hội đồng cổ đông thường niên và báo cáo tình hình quản trị công ty của công ty đại chúng?</p>`,
    back: `<p class="tag">Thường-niên; ĐHĐCĐ; quản-trị CTĐC</p>
<ul>
<li>Thường-niên: ≤20-ngày sau CBTT BCTC-năm kiểm-toán; ≤110-ngày từ hết năm-tài-chính (trước 120-ngày); tài-chính khớp BCTC kiểm-toán.</li>
<li>ĐHĐCĐ thường-niên: ≥21-ngày trước khai-mạc (trước 10-ngày; Điều-lệ dài-hơn theo Điều-lệ) CBTT họp+link toàn-bộ tài-liệu (mời-họp/chương-trình/phiếu-biểu-quyết/tài-liệu-họp/dự-thảo-nghị-quyết từng-vấn-đề) trên trang công-ty/UBCKNN/Sở-giao-dịch (nếu niêm-yết/đăng-ký); cập-nhật sửa/bổ-sung; CBTT định-kỳ nghị-quyết.</li>
<li>Quản-trị: mẫu Phụ-lục TT96, trong 30-ngày từ hết 06-tháng-đầu-năm/hết-năm-đương-lịch.</li>
</ul>
<p class="src">Nguồn: slide 19, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-08",
    front: `<p class="q">Ngoài báo cáo tài chính và báo cáo thường niên, công ty đại chúng còn phải công bố định kỳ thông tin gì? Mua lại cổ phiếu của chính mình có nghĩa vụ thêm gì?</p>`,
    back: `<p class="tag">Trở-thành CTĐC: 07 ngày; định-kỳ khác; mua-lại giảm &gt;10% tài-sản</p>
<ul>
<li>Trong 07-ngày từ UBCKNN xác-nhận hoàn-tất đăng-ký CTĐC: CBTT kèm bản CBTT trên trang công-ty+hệ-thống UBCKNN.</li>
<li>Chào-bán-chứng-khoán+tiến-độ-vốn (theo quy-định chào-bán); %-sở-hữu-nước-ngoài-tối-đa+thay-đổi (trang công-ty/Sở-giao-dịch/TCT-Lưu-ký-Bù-trừ/UBCKNN); mua-lại/bán cổ-phiếu-quỹ (theo quy-định tương-ứng).</li>
<li>Mua-lại làm-tài-sản-trên-sổ-kế-toán giảm &gt;10%: sau trả-hết, báo-mọi-chủ-nợ+CBTT 15-ngày từ xong thanh-toán.</li>
</ul>
<p class="src">Nguồn: slide 17, 20, 21, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-09",
    front: `<p class="q">Công ty đại chúng phải công bố thông tin bất thường trong 24 giờ khi xảy ra các sự kiện nào về tài khoản, hoạt động kinh doanh, Đại hội đồng cổ đông bất thường, cổ tức, tổ chức lại doanh nghiệp?</p>`,
    back: `<p class="tag">Bất-thường 24-giờ: tài-khoản/HĐKD/ĐHĐCĐ-bất-thường/cổ-tức/tổ-chức-lại</p>
<ul>
<li>Phong-tỏa/mở-lại tài-khoản; gian-lận/vi-phạm tài-khoản thanh-toán; tạm-ngừng một-phần/toàn-bộ kinh-doanh; đổi/thu-hồi đăng-ký-doanh-nghiệp; giấy-phép thành-lập-hoạt-động/hoạt-động sửa-đổi/đình-chỉ/thu-hồi.</li>
<li>ĐHĐCĐ-bất-thường: nghị-quyết+biên-bản+tài-liệu-kèm/phiếu-kiểm-phiếu; hủy niêm-yết (+tỷ-lệ thông-qua của cổ-đông không-phải lớn).</li>
<li>Mua-lại/bán cổ-phiếu-quỹ; quyền-mua cổ-phần của trái-chủ, chuyển-đổi trái-phiếu-chuyển-đổi; chào-bán nước-ngoài/phát-hành; cổ-tức (mức/hình-thức/thời-gian-trả); tách/gộp cổ-phiếu.</li>
<li>Tổ-chức-lại (chia/tách/hợp-nhất/sáp-nhập/chuyển-đổi loại-hình)/giải-thể/phá-sản; đổi mã-thuế/tên/dấu/địa-điểm; lập/đóng trụ-sở-chính/chi-nhánh/nhà-máy/văn-phòng-đại-diện; Điều-lệ; chiến-lược-trung-hạn/kế-hoạch-kinh-doanh-hằng-năm; kỳ/chính-sách kế-toán (trừ do pháp-luật); kiểm-toán-năm ký/hủy/đổi-sau-ký.</li>
</ul>
<p class="src">Nguồn: slide 22, 23, Thông-tư 96/2020/TT-BTC (khoản 1 Điều 11)</p>`
  },
  {
    id: "rg-cd8-10",
    front: `<p class="q">Công ty đại chúng phải công bố thông tin bất thường trong 24 giờ khi xảy ra các sự kiện nào về giao dịch với người nội bộ, số cổ phiếu có quyền biểu quyết, nhân sự người nội bộ, giao dịch lớn, khởi tố, bản án?</p>`,
    back: `<p class="tag">Bất-thường 24-giờ: nội-bộ, &gt;15% tài-sản, nhân-sự</p>
<ul>
<li>Giao-dịch với nội-bộ/liên-quan do ĐHĐCĐ/HĐQT qua; góp-vốn/mua thành công-ty-con/liên-kết, bán mất tư-cách, giải-thể công-ty-con/liên-kết.</li>
<li>&gt;15%-tổng-tài-sản (năm kiểm-toán/06-tháng soát-xét; mẹ hợp-nhất); khởi-tố/tạm-giam/truy-cứu nội-bộ; bản-án-hiệu-lực, phạt-thuế/thụ-lý-phá-sản; tin-ảnh-hưởng giá: xác-nhận/đính-chính; ảnh-hưởng-lớn HĐKD/quản-trị; niêm-yết/hủy nước-ngoài.</li>
<li>Số biểu-quyết: phát-hành/chuyển-đổi từ báo-cáo-kết-quả UBCKNN; mua-lại/bán quỹ từ báo-cáo-kết-quả giao-dịch. Ngoại-lệ 10-ngày-đầu-tháng: cổ-phiếu-người-lao-động(quy-chế), lô-lẻ theo-yêu-cầu-cổ-đông, CTCK sửa-lỗi/lô-lẻ.</li>
<li>Nhân-sự nội-bộ: đổi/bổ-nhiệm/bãi-nhiệm; đơn từ-chức (hiệu-lực Luật-Doanh-nghiệp/Điều-lệ); gửi Bản-cung-cấp-thông-tin mẫu-Phụ-lục-TT96 UBCKNN/Sở-giao-dịch.</li>
</ul>
<p class="src">Nguồn: slide 24, 25, 26, Thông-tư 96/2020/TT-BTC (khoản 1 Điều 11)</p>`
  },
  {
    id: "rg-cd8-11",
    front: `<p class="q">Công bố thông tin theo yêu cầu của công ty đại chúng thực hiện khi nào, trong hạn bao lâu, nội dung phải nêu gì?</p>`,
    back: `<p class="tag">CBTT theo yêu-cầu UBCKNN/Sở giao-dịch: 24 giờ</p>
<ul>
<li>Trong 24 giờ từ nhận yêu-cầu (nếu niêm-yết/đăng-ký giao-dịch): sự-kiện ảnh-hưởng nghiêm-trọng lợi-ích nhà-đầu-tư; tin-ảnh-hưởng lớn giá chứng-khoán cần xác-nhận.</li>
<li>Nội-dung phải nêu: sự-kiện được yêu-cầu CBTT; nguyên-nhân, đánh-giá tính xác-thực; giải-pháp khắc-phục nếu có.</li>
<li>Phân-biệt: bất-thường—tự phát-hiện, 24 giờ; theo yêu-cầu—cơ-quan yêu-cầu xác-nhận/giải-thích, 24 giờ.</li>
</ul>
<p class="src">Nguồn: slide 27 · Thông-tư 96/2020/TT-BTC (theo yêu-cầu CTĐC)</p>`
  },
  {
    id: "rg-cd8-12",
    front: `<p class="q">Tổ chức niêm yết và công ty đại chúng quy mô lớn phải công bố báo cáo tài chính bán niên, báo cáo tài chính quý trong thời hạn nào? Khi nào phải giải trình biến động lợi nhuận sau thuế?</p>`,
    back: `<p class="tag">Niêm-yết/quy-mô-lớn: BCTC bán-niên/quý, giải-trình</p>
<ul>
<li>Bán-niên soát-xét (06-tháng-đầu, giữa-niên-độ đầy-đủ): toàn-văn+kết-luận-soát-xét, giải-trình nếu kết-luận≠chấp-nhận-toàn-phần. Hạn-05-ngày từ ký-soát-xét, ≤45-ngày từ hết 06-tháng-đầu; mẹ/cấp-trên ≤60-ngày.</li>
<li>Quý như bán-niên: hạn 20-ngày từ hết quý; soát-xét (nếu-có) 05-ngày từ-ký, ≤45-ngày từ hết quý; mẹ/cấp-trên 30-ngày. CBTT-soát-xét đúng-hạn-quý: miễn-bản-quý.</li>
<li>Giải-trình: LNST-đổi ≥10% cùng-kỳ; lỗ↔lãi cùng-kỳ; chênh trước/sau kiểm-toán/soát-xét ≥5% hoặc-lỗ↔lãi. Mẹ/cấp-trên: trên-báo-cáo mẹ/tổng-hợp+hợp-nhất.</li>
<li>Quy-mô-lớn: vốn-chủ-sở-hữu ≥120-tỷ tại BCTC-năm-kiểm-toán-gần-nhất; còn-01-năm nghĩa-vụ CTĐC/niêm-yết sau-rời-danh-sách TCT Lưu-ký/Bù-trừ.</li>
</ul>
<p class="src">Nguồn: slide 28, 29, 30, 33, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-13",
    front: `<p class="q">Ngoài các sự kiện bất thường như công ty đại chúng, tổ chức niêm yết và công ty đại chúng quy mô lớn phải công bố thông tin bất thường trong trường hợp nào?</p>`,
    back: `<p class="tag">Niêm-yết/quy-mô-lớn: bất-thường bổ-sung 24 giờ</p>
<ul>
<li>Tăng/giảm vốn điều-lệ; góp-vốn đầu-tư/vay/cho-vay/giao-dịch ≥10% tổng tài-sản (năm kiểm-toán/bán-niên soát-xét; mẹ hợp-nhất)—ngưỡng 10% khác 15% của CTĐC; góp-vốn ≥50% vốn điều-lệ tổ-chức nhận-vốn (trước góp-vốn).</li>
<li>Theo yêu-cầu: như CTĐC.</li>
</ul>
<p class="src">Nguồn: slide 31, 32 · Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-14",
    front: `<p class="q">Tổ chức phát hành trái phiếu doanh nghiệp ra công chúng phải công bố thông tin định kỳ, bất thường và về sử dụng vốn như thế nào?</p>`,
    back: `<p class="tag">Trái-phiếu công-chúng: định-kỳ/bất-thường; dùng-vốn</p>
<ul>
<li>Kỳ: từ hết đợt chào-bán công-chúng→thanh-toán-xong. Như CTĐC: BCTC-năm-kiểm-toán, thường-niên, nghị-quyết-ĐHĐCĐ-thường-niên (CTCP). Gốc/lãi: mẫu-Phụ-lục 30-ngày từ hết 06-tháng-đầu-năm/hết-năm-đương-lịch.</li>
<li>Vốn: thuyết-minh trong BCTC-năm đã-xác-nhận kiểm-toán, hoặc báo-cáo-vốn-kiểm-toán kèm BCTC-năm tại ĐHĐCĐ/HĐTV thường-niên—đến thanh-toán-xong/giải-ngân-hết tùy-trước. Tiến-độ 06-tháng: 05-ngày-LV từ-hết-kỳ.</li>
<li>Bất-thường/yêu-cầu như CTĐC. Trái-phiếu-chuyển-đổi-không bắt-buộc: thư từng trái-chủ+kèm CBTT giờ-tỷ-lệ-giá-địa-điểm ≥01-tháng trước chuyển-đổi.</li>
</ul>
<p class="src">Nguồn: slide 34, 35, 46, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-15",
    front: `<p class="q">Cổ đông lớn, nhóm người có liên quan và nhóm nhà đầu tư nước ngoài có liên quan từ 5% phải công bố thông tin khi nào? Ngưỡng 1% áp dụng thế nào?</p>`,
    back: `<p class="tag">Cổ-đông lớn ≥5%: vào/ra, qua 1%</p>
<ul>
<li>≥5% cổ-phiếu biểu-quyết 1 tổ-chức phát-hành. Vào/ra CTĐC/ĐTĐCĐC: CBTT+báo-cáo giao-dịch cho CTĐC/QLQ, UBCKNN, Sở-giao-dịch (nếu niêm-yết/đăng-ký) mẫu Phụ-lục, trong 05-ngày-LV.</li>
<li>Đổi qua 1%: CBTT+báo-cáo 05-ngày-LV từ đổi; mốc: hoàn-tất giao-dịch.</li>
<li>Mở-rộng ≥5%: nhóm-liên-quan CTĐC/ĐTĐCĐC, chứng-chỉ-quỹ quỹ-đóng; nhóm-nhà-đầu-tư-nước-ngoài-liên-quan cổ-phiếu/chứng-chỉ-quỹ (tổng-nắm-giữ). Miễn-khi không-chủ-động giao-dịch, đổi do mua-lại/phát-hành-thêm. CTĐC/QLQ CBTT 03-ngày-LV sau-nhận-báo-cáo.</li>
</ul>
<p class="src">Nguồn: slide 36, 37, Luật Chứng-khoán 2019 (khoản 18 Điều 4), Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-16",
    front: `<p class="q">Ai là người nội bộ? Ai là người có liên quan theo Luật Chứng khoán? Người có quan hệ gia đình gồm những ai?</p>`,
    back: `<p class="tag">Nội-bộ; liên-quan; gia-đình</p>
<ul>
<li>Nội-bộ DN: Chủ-tịch-HĐQT/HĐTV/công-ty, thành-viên-HĐQT/HĐTV, người-đại-diện-theo-pháp-luật, tổng-giám-đốc/giám-đốc, phó-tổng-giám-đốc/phó-giám-đốc, giám-đốc-tài-chính, kế-toán-trưởng, chức-danh tương-đương (ĐHĐCĐ bầu/HĐQT/HĐTV/Chủ-tịch bổ-nhiệm); Trưởng/thành-viên-Ban-kiểm-soát, thành-viên-Ban-kiểm-toán-nội-bộ; thư-ký-công-ty, phụ-trách-quản-trị-công-ty, người-ủy-quyền-CBTT.</li>
<li>Quỹ/ĐTĐCĐC: Ban-đại-diện-quỹ, HĐQT-công-ty-đầu-tư, người-điều-hành-quỹ/công-ty, nội-bộ-công-ty-quản-lý-quỹ-của-quỹ.</li>
<li>Liên-quan Luật-Chứng-khoán: DN+nội-bộ-của-nó; quỹ/ĐTĐC+nội-bộ-của-nó; &gt;10% biểu-quyết/vốn-góp; kiểm-soát/bị-kiểm-soát/cùng-kiểm-soát; QLQ+quỹ-nó-quản-lý; đại-diện-theo-hợp-đồng; khác theo Luật-Doanh-nghiệp.</li>
<li>Gia-đình: vợ/chồng, bố-đẻ/mẹ-đẻ/bố-nuôi/mẹ-nuôi/bố-chồng/mẹ-chồng/bố-vợ/mẹ-vợ, con-đẻ/con-nuôi/con-dâu/con-rể, anh/chị/em-ruột, anh-rể/em-rể/chị-dâu/em-dâu, anh/chị/em-ruột của vợ/chồng.</li>
</ul>
<p class="src">Nguồn: Phụ-lục bổ-sung slide 1, 3, 5, Luật Chứng-khoán 2019 (Điều 4), Luật Doanh-nghiệp 2020</p>`
  },
  {
    id: "rg-cd8-17",
    front: `<p class="q">Người nội bộ và người có liên quan giao dịch chứng khoán phải công bố thông tin trước, sau giao dịch thế nào? Ngưỡng giá trị bắt buộc là bao nhiêu?</p>`,
    back: `<p class="tag">Nội-bộ/liên-quan giao-dịch: ≥50/200tr; trước/sau</p>
<ul>
<li>Ngưỡng: ≥50-triệu/ngày, ≥200-triệu/tháng (theo mệnh-giá cổ-phiếu/trái-phiếu-chuyển-đổi/chứng-chỉ-quỹ; giá-phát-hành-gần-nhất chứng-quyền-bảo-đảm; giá-chuyển-nhượng quyền-mua; kể-cả ngoài Sở). Báo-cáo trước/sau: UBCKNN, Sở (niêm-yết/đăng-ký/chứng-chỉ-quỹ-niêm-yết), CTĐC/QLQ.</li>
<li>Trước ≥03-ngày-LV (mẫu Phụ-lục TT96); hạn ≤30-ngày-từ-đăng-ký theo-giờ/khối-lượng/giá-trị-Sở-CBTT; giao-dịch-đầu-tiên ngày-liền-sau CBTT-Sở. Miễn: mua-phát-hành/chào-mua công-khai.</li>
<li>Cấm mua+bán cùng-đợt cùng-loại-chứng-khoán/quyền (cổ-phiếu/quyền-cổ-phiếu/trái-phiếu-chuyển-đổi/quyền-trái-phiếu-chuyển-đổi/chứng-chỉ-quỹ/quyền-chứng-chỉ-quỹ/chứng-quyền-bảo-đảm); đợt-sau khi báo-cáo-xong đợt-trước. Ngoại-lệ: QLQ/chi-nhánh-nước-ngoài-liên-quan giao-dịch-cho-ETF/khách-hàng-ủy-thác—từng-khách-hàng-vẫn-cấm.</li>
<li>Sau: 05-ngày-LV kết-quả+giải-trình. Cổ-đông-lớn-đồng-thời: chỉ-nội-bộ; dưới-ngưỡng: chỉ-cổ-đông-lớn. Giải-chấp-CTCK: miễn trước/hạn/cấm. Hết-tư-cách: vẫn-báo-cáo. Sửa-lỗi-liên-quan: 24-giờ. Mẹ/chính-trị/chính-trị-xã-hội/chức-danh-Điều-lệ GD-Cty-đó: như-nội-bộ/liên-quan. CTĐC/QLQ CBTT 03-ngày-LV sau-nhận-báo-cáo.</li>
</ul>
<p class="src">Nguồn: slide 39, 40, 41, 42, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-18",
    front: `<p class="q">Cổ đông sáng lập trong thời gian bị hạn chế chuyển nhượng giao dịch cổ phiếu phải báo cáo, công bố thông tin thế nào?</p>`,
    back: `<p class="tag">Cổ-đông sáng-lập hạn-chế chuyển-nhượng: trước/sau giao-dịch</p>
<ul>
<li>Trước ≥03 ngày làm-việc: báo-cáo UBCKNN, Sở (niêm-yết/đăng-ký), TCT Lưu-ký/Bù-trừ, CTĐC, QLQ (mẫu Phụ-lục Thông-tư 96/2020/TT-BTC); chuyển-nhượng người ngoài sáng-lập: thêm nghị-quyết ĐHĐCĐ.</li>
<li>Sau 05 ngày làm-việc từ hoàn-tất/hết hạn: kết-quả + giải-trình, gửi nơi trên. CTĐC/công-ty đầu-tư đại-chúng CBTT trong 03 ngày làm-việc sau nhận báo-cáo thay-đổi tỷ-lệ sở-hữu.</li>
</ul>
<p class="src">Nguồn: slide 38 · Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-19",
    front: `<p class="q">Công ty chứng khoán, công ty quản lý quỹ đầu tư chứng khoán phải công bố thông tin định kỳ và bất thường như thế nào?</p>`,
    back: `<p class="tag">Định-kỳ như CTĐC+an-toàn-tài-chính; bất-thường như niêm-yết</p>
<ul>
<li>Như CTĐC (TNHH: ĐHĐCĐ/HĐQT→HĐTV). CTCK thêm an-toàn-tài-chính: 30/6 soát-xét, 31/12 kiểm-toán (kiểm-toán-được-chấp-thuận đơn-vị-lợi-ích-công-chúng-chứng-khoán), cùng CBTT BCTC bán-niên/năm.</li>
<li>Bất-thường 24-giờ như niêm-yết/quy-mô-lớn, thêm: xử-phạt-hành-chính-chứng-khoán (công-ty/người-hành-nghề); thu-hồi chứng-chỉ-hành-nghề tổng-giám-đốc/phó-tổng-giám-đốc/giám-đốc/phó-giám-đốc; khởi-tố/tạm-giam/truy-cứu người-hành-nghề; kiểm-soát/đặc-biệt vào/ra; đình-chỉ/tạm-ngừng hoạt-động.</li>
<li>UBCKNN chấp-thuận: lập/đóng văn-phòng-đại-diện/chi-nhánh/phòng-giao-dịch; đổi tên/địa-điểm chi-nhánh/phòng-giao-dịch/văn-phòng; đổi-nghiệp-vụ-chi-nhánh; lập-công-ty-chứng-khoán-con-nước-ngoài; đầu-tư-gián-tiếp-nước-ngoài; dịch-vụ giao-dịch-trực-tuyến/cho-vay-mua/mượn-chứng-khoán/ứng-trước-tiền-bán/lưu-ký-bảo-quản/phái-sinh; chào-bán/niêm-yết-chứng-khoán-nước-ngoài.</li>
<li>≥10% vốn-điều-lệ-đã-góp CTCK-không-CTĐC chuyển-nhượng; QLQ-không-CTĐC qua 10/25/50/75% vốn-điều-lệ; chấm-dứt/ngừng-dịch-vụ-tự-nguyện; sự-cố-công-nghệ-thông-tin ảnh-hưởng giao-dịch-khách-hàng.</li>
<li>Theo-yêu-cầu 24-giờ: tin ảnh-hưởng nghiêm-trọng lợi-ích nhà-đầu-tư.</li>
</ul>
<p class="src">Nguồn: slide 47, 48, 49, 50, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd8-20",
    front: `<p class="q">Quỹ đầu tư chứng khoán và công ty đầu tư chứng khoán đại chúng phải công bố thông tin định kỳ, bất thường như thế nào?</p>`,
    back: `<p class="tag">Quỹ/ĐTĐCĐC: định-kỳ; bất-thường 24-giờ</p>
<ul>
<li>Định-kỳ quỹ/ĐTĐC: BCTC-năm-kiểm-toán/bán-niên(06-tháng)-soát-xét/quý như-niêm-yết/quy-mô-lớn; đầu-tư tháng/quý/năm; NAV-tuần+CBTT ngày-làm-việc-sau-định-giá; tổng-kết-quản-lý bán-niên/năm. Hạn-mở: tuần-đầu-tuần-kế/ngày-sau-định-giá; tháng 05-LV, quý 20, bán-niên 45, năm 90 (từ-hết-kỳ-gần-nhất). QLQ CBTT Đại-hội-nhà-đầu-tư như ĐHĐCĐ-CTĐC.</li>
<li>Bất-thường-24-giờ: quỹ—nghị-quyết-Đại-hội-nhà-đầu-tư; vốn-quỹ-đóng; cấp/thu-hồi-giấy-chứng-nhận chào-bán-chứng-chỉ-quỹ-công-chúng; đình-chỉ/hủy/thất-bại chào-bán; đăng-ký-quỹ-cấp/điều-chỉnh; ĐTĐC—đình-chỉ/hủy-chào-bán-cổ-phiếu; tạm-ngừng-giao-dịch; thu-hồi-giấy-phép; tăng/giảm-vốn-điều-lệ; chung—sửa Điều-lệ/Cáo-bạch, hợp-nhất/sáp-nhập/chia-tách/giải-thể/thanh-lý/đổi-thời-hạn, sai-NAV, đổi-tên/QLQ/giám-sát (quỹ+thành-viên-lập-quỹ/tạo-lập-quỹ-hoán-đổi-danh-mục), vượt-hạn-chế/sai-lệch danh-mục-đầu-tư.</li>
<li>Theo-yêu-cầu-24-giờ: ảnh-hưởng chào-bán/giá chứng-chỉ-quỹ-đại-chúng/cổ-phiếu-công-ty-đầu-tư; biến-động-bất-thường giá/khối-lượng quỹ-đóng/bất-động-sản/quỹ-hoán-đổi-danh-mục/cổ-phiếu-công-ty-đầu-tư.</li>
</ul>
<p class="src">Nguồn: slide 53, 54, 55, 56, 57, 58, 59, 60, Thông-tư 96/2020/TT-BTC</p>`
  },
  {
    id: "rg-cd9-01-ubcknn-nhiem-vu-dieu9",
    front: `<p class="q">Ủy ban Chứng khoán Nhà nước có vị trí pháp lý như thế nào? Nêu các nhóm nhiệm vụ, quyền hạn chính theo Điều 9 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">UBCKNN thuộc Bộ Tài chính; không ban hành VBQPPL</p>
<ul>
  <li>Tham mưu/giúp Bộ trưởng QLNN; thực thi theo phân cấp/ủy quyền (khoản 1 Điều 9). Bộ Tài chính chịu trách nhiệm trước Chính phủ, chỉ đạo (khoản 2 Điều 8).</li>
  <li>16 nhiệm vụ: cơ chế/chính sách; QL/cấp phép/chấp thuận; giám sát/thanh tra/kiểm tra/xử lý vi phạm, khiếu nại/tố cáo; đào tạo/hợp tác QT/thống kê/CNTT.</li>
</ul>
<p class="src">Nguồn: slide 3, 5 (bản 05.2026 v3), Luật Chứng khoán 2019 (Điều 8, khoản 1 Điều 9)</p>`
  },
  {
    id: "rg-cd9-02-giam-sat-dinh-nghia-muc-tieu",
    front: `<p class="q">Giám sát thị trường chứng khoán là gì? Mục tiêu giám sát theo khoản 2 Điều 6 Luật Chứng khoán 2019 là gì?</p>`,
    back: `<p class="tag">Giám sát TTCK: theo dõi/kiểm tra chủ thể, hoạt động; đối chiếu pháp luật; phát hiện/xử lý vi phạm kịp thời</p>
<ul>
  <li>Giáo trình 2023, tr.294. Mục tiêu (khoản 2 Điều 6): công bằng, công khai, minh bạch, an toàn, hiệu quả. Chủ thể giám sát thu thập thông tin về đối tượng: UBCKNN, SGDCK, TCT, CTCK; Luật quy định nhiệm vụ/quyền hạn/nghĩa vụ.</li>
</ul>
<p class="src">Nguồn: slide 6, 11 (bản 05.2026 v3), Luật Chứng khoán 2019 (khoản 2 Điều 6, Điều 9)</p>`
  },
  {
    id: "rg-cd9-03-he-thong-giam-sat-ba-cap",
    front: `<p class="q">Hệ thống giám sát thị trường chứng khoán gồm mấy cấp? Vì sao trước năm 2021 là hai cấp, từ Luật Chứng khoán 2019 là ba cấp?</p>`,
    back: `<p class="tag">Hai cấp/hậu kiểm trước 2021 → ba cấp từ Luật Chứng khoán 2019</p>
<ul>
  <li>Ba cấp: (1) UBCKNN; (2) SGDCK, TCT; (3) CTCK.</li>
  <li>Ngân hàng giám sát QLQ liên quan quỹ đại chúng/ĐT CK được cung cấp dịch vụ. Căn cứ: Luật CK, Nghị định, Thông tư (giám sát giao dịch/tuân thủ riêng).</li>
</ul>
<p class="src">Nguồn: slide 19, 20 (bản 05.2026 v3), Luật Chứng khoán 2019 (Điều 9, Điều 46, Điều 55, Điều 89, Điều 116)</p>`
  },
  {
    id: "rg-cd9-04-noi-dung-giam-sat-cac-chu-the",
    front: `<p class="q">Nội dung giám sát của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán Việt Nam, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam, công ty chứng khoán, ngân hàng giám sát khác nhau thế nào?</p>`,
    back: `<p class="tag">Nội-dung giám-sát theo chủ-thể</p>
<ul>
  <li>UBCKNN (Điều 9): CK/TT; nghiệp-vụ SGDCK/TCT+con; TC XH-nghề: tôn-chỉ/Điều-lệ.</li>
  <li>SGDCK/con (điểm c khoản 2 Điều 46): giao-dịch CK; nghĩa-vụ thành-viên; CBTT niêm-yết/ĐK/NĐT.</li>
  <li>TCT (điểm c khoản 2 Điều 55): ĐK/lưu-ký/bù-trừ/thanh-toán; sở-hữu NN; nghĩa-vụ thành-viên.</li>
  <li>CTCK (khoản 1, khoản 11 Điều 89): xung-đột lợi-ích nội-bộ/người liên-quan; giám-sát giao-dịch.</li>
  <li>NHGS (khoản 2 Điều 116): QLQ quỹ đại-chúng/ĐT CK.</li>
</ul>
<p class="src">Nguồn: slide 7, 8, 9 (bản 05.2026 v3), Luật Chứng khoán 2019</p>`
  },
  {
    id: "rg-cd9-05-phuong-thuc-tham-quyen-giam-sat",
    front: `<p class="q">Phương thức giám sát và thẩm quyền của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán, Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam khác nhau thế nào?</p>`,
    back: `<p class="tag">UBCKNN, SGDCK: xa + tại-chỗ; TCT: chỉ xa</p>
<ul>
  <li>UBCKNN: xa (báo-cáo/CBTT), tại-chỗ (thanh-tra/kiểm-tra); yêu-cầu giải-trình/TT/tài-liệu; chấn-chỉnh; XPHC/chuyển hồ-sơ; KN/TC.</li>
  <li>SGDCK: xa, tại-chỗ (kiểm-tra thành-viên); yêu-cầu giải-trình/TT/tài-liệu; xử-lý theo quy-chế.</li>
  <li>TCT: chỉ xa; yêu-cầu giải-trình/TT/tài-liệu; xử-lý quy-chế; không thanh-tra/XPHC. Mỗi CQ: hệ-thống, CSDL, tiêu-chí/ngưỡng riêng.</li>
</ul>
<p class="src">Nguồn: slide 10, 23, 24 (bản 05.2026 v3), Luật Chứng khoán 2019 (Điều 9, Điều 46, Điều 55)</p>`
  },
  {
    id: "rg-cd9-06-giam-sat-thanh-tra-kiem-tra",
    front: `<p class="q">Phân biệt giám sát, thanh tra, kiểm tra chuyên ngành trên thị trường chứng khoán. Vì sao thanh tra, kiểm tra được coi là giám sát tại chỗ?</p>`,
    back: `<p class="tag">Cùng đánh-giá tuân-thủ PL; khác thường-xuyên/chủ-thể/căn-cứ</p>
<ul>
  <li>Giám-sát: thường-xuyên, cơ-quan QL/tổ-chức theo PL chuyên-ngành.</li>
  <li>Kiểm-tra chuyên-ngành: theo vụ-việc, cơ-quan QL (Nghị-định 217/2025/NĐ-CP); tổ-chức không-phải CQ QL: theo quy-chế (SGDCK kiểm thành-viên).</li>
  <li>Thanh-tra: đặc-thù hệ-thống CQ thanh-tra theo PL thanh-tra. Xa (off-site: hệ-thống/báo-cáo) + tại-chỗ (on-site: thanh-tra/kiểm-tra trực-tiếp).</li>
</ul>
<p class="src">Nguồn: slide 17, 18 (bản 05.2026 v3), Nghị định 217/2025/NĐ-CP; Luật Thanh tra 2025</p>`
  },
  {
    id: "rg-cd9-07-thanh-tra-chung-khoan-dieu129",
    front: `<p class="q">Thanh tra chứng khoán là gì theo Luật Thanh tra 2025 và Luật Chứng khoán 2019? Đối tượng và nội dung thanh tra trong lĩnh vực chứng khoán?</p>`,
    back: `<p class="tag">Thanh-tra CK là thanh-tra chuyên-ngành CK/TT (Điều 129)</p>
<ul>
  <li>Luật Thanh-tra 2025 (Điều 2.1): xem-xét/đánh-giá/kết-luận/kiến-nghị xử-lý. Luật 2022 (Điều 2.2): +xử-lý, chia hành-chính/chuyên-ngành; Luật 2025 chỉ chung.</li>
  <li>Đối-tượng: công-ty đại-chúng, CTCK, QLQ (UBCKNN QL/giám-sát). Nội-dung: chấp-hành PL CK (Luật, Nghị-định, Thông-tư; quản-trị DN Luật Doanh-nghiệp); chủ-yếu theo kế-hoạch.</li>
</ul>
<p class="src">Nguồn: slide 12, 13, 25, 31 (bản 05.2026 v3), Luật Thanh tra 2025 (Điều 2), Luật Chứng khoán 2019 (Điều 9, Điều 129)</p>`
  },
  {
    id: "rg-cd9-08-to-chuc-thanh-tra-cknn-2025",
    front: `<p class="q">Theo Luật Thanh tra 2025, Thanh tra Chứng khoán Nhà nước thuộc nhóm cơ quan thanh tra nào? Nêu chức năng, hình thức và thời hạn cuộc thanh tra do cơ quan này tiến hành.</p>`,
    back: `<p class="tag">Thanh-tra UBCKNN: cơ-quan thành-lập theo điều-ước QT (mới 2025)</p>
<ul>
  <li>Khoản 4 Điều 7 Luật Thanh-tra 2025; khoản 2 Điều 7 Nghị-định 216/2025/NĐ-CP (Luật 2022: Tổng-cục/Cục).</li>
  <li>Chức-năng (khoản 2 Điều 3 NĐ 216/2025): thanh-tra PL chuyên-ngành/điều-ước; tiếp-dân/KN-TC; phòng-chống tham-nhũng/lãng-phí/tiêu-cực.</li>
  <li>Nguyên-tắc (Điều 4 Luật Thanh-tra 2025): PL, dân-chủ/công-khai/khách-quan/kịp-thời/chính-xác; không cản-trở; không trùng-lặp thanh-tra khác/KTNN.</li>
  <li>Hình-thức (Điều 19): kế-hoạch/đột-xuất; trực-tiếp/trực-tuyến/từ-xa (dữ-liệu điện-tử). Hạn (điểm c khoản 1 Điều 20): ≤30 ngày; phức-tạp/miền-núi/biên-giới/hải-đảo/vùng-sâu-vùng-xa khó-đi-lại: gia-hạn 1 lần ≤10ngày.</li>
</ul>
<p class="src">Nguồn: slide 26–30 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-09-quyen-dac-thu-dieu130",
    front: `<p class="q">Ngoài quyền hạn theo pháp luật thanh tra, xử lý vi phạm hành chính, Ủy ban Chứng khoán Nhà nước có ba quyền đặc thù nào trong thanh tra, kiểm tra, xử lý hành vi bị nghiêm cấm theo Điều 130 Luật Chứng khoán 2019?</p>`,
    back: `<p class="tag">03 quyền đặc-thù (Điều 130 Luật CK 2019)</p>
<ul>
  <li>(1) Yêu-cầu TT/tài-liệu/giải-trình, đến làm-việc; (2) yêu-cầu tổ-chức tín-dụng: TT giao-dịch tài-khoản khách-hàng; (3) yêu-cầu DN viễn-thông: TT cuộc-gọi.</li>
  <li>Phối-hợp CQ QL nước-ngoài: thanh-tra/điều-tra/xác-minh/chia-sẻ TT vi-phạm xuyên biên-giới. Không khởi-tố hình-sự, không truy-thu thuế.</li>
</ul>
<p class="src">Nguồn: slide 25 (bản 05.2026 v3), Luật Chứng khoán 2019 (Điều 130)</p>`
  },
  {
    id: "rg-cd9-10-trinh-tu-cuoc-thanh-tra",
    front: `<p class="q">Trình tự, thủ tục một cuộc thanh tra theo Điều 21 Luật Thanh tra 2025 gồm ba giai đoạn nào? Nêu các mốc thời hạn quan trọng.</p>`,
    back: `<p class="tag">03 giai-đoạn (Điều 21 Luật Thanh-tra 2025)</p>
<ul>
  <li>(1) Xác-định phạm-vi/đối-tượng/nội-dung/thời-hạn; QĐ thanh-tra.</li>
  <li>(2) Công-bố QĐ ≤15 ngày; kiểm-tra/xác-minh.</li>
  <li>(3) Báo-cáo/dự-thảo ≤15 ngày (phức-tạp 25); giao dự-thảo 05 ngày làm-việc; kết-luận ≤15 ngày; công-khai ≤10 ngày, trừ bí-mật. (Điều 26, Điều 28, Điều 33–37; Nghị-định 216/2025/NĐ-CP Điều 26, Điều 30–32, Điều 35–37)</li>
  <li>Luật 2022: hai trình-tự riêng; Luật 2025: một trình-tự.</li>
</ul>
<p class="src">Nguồn: slide 32–40 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-11-kiem-tra-chuyen-nganh-217",
    front: `<p class="q">Kiểm tra chuyên ngành khác thanh tra như thế nào? Nêu định nghĩa, nguyên tắc, hình thức và trình tự kiểm tra chuyên ngành theo Nghị định 217/2025/NĐ-CP.</p>`,
    back: `<p class="tag">Kiểm-tra chuyên-ngành (Điều 3 Nghị-định 217/2025/NĐ-CP): xem-xét/đánh-giá/xử-lý chấp-hành PL chuyên-ngành</p>
<ul>
  <li>Chấn-chỉnh, nâng ý-thức chấp-hành; phòng-ngừa/phát-hiện/ngăn-chặn/xử-lý hoặc kiến-nghị xử-lý kịp-thời.</li>
  <li>Nguyên-tắc (Điều 4): PL, khách-quan/kịp-thời/chính-xác; không chồng-chéo thanh-tra/KTNN/kiểm-tra khác; phối-hợp, không cản-trở bình-thường; thẩm-quyền ngành/địa-bàn.</li>
  <li>Ưu-tiên trực-tuyến/từ-xa (dữ-liệu điện-tử); miễn thực-tế nếu tuân-thủ tốt. Hình-thức (Điều 7): dấu-hiệu vi-phạm/cấp-trên giao/kế-hoạch chuyên-đề.</li>
  <li>Trình-tự: QĐ kiểm-tra (Điều 11); KH tiến-hành (Điều 14); tiến-hành (Điều 15); xử-lý KQ, thực-hiện QĐ xử-lý (Điều 16).</li>
</ul>
<p class="src">Nguồn: slide 15, 16, 41–44 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-12-nguyen-tac-dieu132",
    front: `<p class="q">Nguyên tắc chung xử lý vi phạm trong lĩnh vực chứng khoán theo khoản 1 Điều 132 Luật Chứng khoán 2019? Ba hình thức xử lý vi phạm?</p>`,
    back: `<p class="tag">Tùy tính-chất/mức-độ: XPHC hoặc truy-cứu hình-sự; thiệt-hại bồi-thường (khoản 1 Điều 132 Luật CK 2019)</p>
<ul>
  <li>(i) XPHC: Nghị-định 156/2020/NĐ-CP (sửa Nghị-định 128/2021/NĐ-CP, Nghị-định 306/2025/NĐ-CP); (ii) hình-sự: BLHS 2015 (sửa 2017, 2025): 04 tội CK;</li>
  <li>(iii) Khác: cấm Điều 12 → phòng-ngừa/ngăn-chặn (Điều 306 Nghị-định 155/2020/NĐ-CP); tước chứng-chỉ hành-nghề (Điều 97 Luật CK 2019); hủy tư-cách đại-chúng nếu không CBTT 02 năm liên-tục.</li>
</ul>
<p class="src">Nguồn: slide 45, 46 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-13-hanh-vi-bi-nghiem-cam-dieu12",
    front: `<p class="q">Liệt kê các hành vi bị nghiêm cấm trong hoạt động về chứng khoán và thị trường chứng khoán theo Điều 12 Luật Chứng khoán 2019.</p>`,
    back: `<p class="tag">07 hành-vi nghiêm-cấm (Điều 12 Luật Chứng-khoán 2019)</p>
<ul>
  <li>1. Gian-lận/lừa-đảo/giả tài-liệu; tạo-dựng/công-bố sai sự-thật; che-giấu/bỏ-sót TT cần-thiết gây hiểu-lầm nghiêm-trọng.</li>
  <li>2. Dùng/tiết-lộ/tư-vấn TT nội-bộ mua/bán CK. 3. Thao-túng TTCK. 4. Kinh-doanh/dịch-vụ CK chưa phép/chứng-nhận/chấp-thuận.</li>
  <li>5. Dùng tài-khoản/tài-sản khách không ủy-thác/trái luật; lạm-dụng tín-nhiệm chiếm-đoạt. 6. Cho mượn tài-khoản/đứng-tên hộ → thao-túng giá. 7. Tổ-chức thị-trường GD trái Luật. +phòng-ngừa/ngăn-chặn (Điều 306 Nghị-định 155/2020/NĐ-CP).</li>
</ul>
<p class="src">Nguồn: slide 29, 30 (Chuyên đề 1), slide 46 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-14-nguyen-tac-xlvphc",
    front: `<p class="q">Vi phạm hành chính và xử phạt vi phạm hành chính được định nghĩa thế nào? Nêu các nguyên tắc xử lý vi phạm hành chính.</p>`,
    back: `<p class="tag">VPHC (Điều 2 Luật XLVPHC): lỗi, không tội-phạm; XPHC: hình-phạt/khắc-phục-hậu-quả</p>
<ul>
  <li>Nguyên-tắc (khoản 1 Điều 3): phát-hiện/ngăn-chặn kịp-thời, xử-lý nghiêm-minh, khắc-phục hậu-quả; nhanh-chóng/công-khai/khách-quan/đúng thẩm-quyền/công-bằng; theo tính-chất/mức-độ/hậu-quả/đối-tượng/giảm-nhẹ/tăng-nặng.</li>
  <li>Một hành-vi phạt một lần; cùng phạm: mỗi người bị phạt; nhiều hành-vi: phạt từng hành-vi, trừ nhiều-lần CP quy-định = tăng-nặng. Chỉ phạt khi PL quy-định; CQ chứng-minh, bị-phạt chứng-minh ngược; tổ-chức =02 lần cá-nhân.</li>
</ul>
<p class="src">Nguồn: slide 47–49 (bản 05.2026 v3), Luật Xử lý vi phạm hành chính (Điều 2, khoản 1 Điều 3)</p>`
  },
  {
    id: "rg-cd9-15-hinh-thuc-xu-phat-khac-phuc",
    front: `<p class="q">Đối tượng bị xử phạt vi phạm hành chính trong lĩnh vực chứng khoán bị áp dụng hình thức xử phạt nào? Hình thức xử phạt chính, xử phạt bổ sung và biện pháp khắc phục hậu quả khác nhau thế nào?</p>`,
    back: `<p class="tag">Chính (luôn có); bổ-sung/khắc-phục (nếu chế-tài quy-định)</p>
<ul>
  <li>Cảnh-cáo, phạt-tiền; đình-chỉ giao-dịch CK 01–24 tháng; tước GCN VPĐD/chứng-chỉ hành-nghề CK 01 tháng đến 24 tháng.</li>
  <li>Đình-chỉ chào-mua công-khai/kinh-doanh/dịch-vụ/giao-dịch CK 01 tháng đến 24 tháng; tước-quyền trên khi không là chính; tịch-thu tang-vật/phương-tiện.</li>
  <li>Thu-hồi CK, hoàn-trả tiền NĐT; hoàn-trả CK/tiền khách-hàng; CB sử-dụng vốn đã kiểm-toán; TT đúng, hủy-bỏ/cải-chính; nộp lại lợi bất-hợp-pháp; chào-mua công-khai; dừng kinh-doanh/dịch-vụ. (Nghị-định 156/2020/NĐ-CP, sửa Nghị-định 128/2021/NĐ-CP, Nghị-định 306/2025/NĐ-CP)</li>
</ul>
<p class="src">Nguồn: slide 50–52 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-16-muc-phat-toi-da-dieu132",
    front: `<p class="q">Mức phạt tiền tối đa trong lĩnh vực chứng khoán là bao nhiêu? Cho ví dụ khung phạt về công bố thông tin tại Điều 42 Nghị định 156/2020/NĐ-CP (sửa bởi Nghị định 306/2025/NĐ-CP).</p>`,
    back: `<p class="tag">Tối-đa Điều 132 Luật CK (2019): thao-túng/nội-bộ ≤10 lần khoản-thu trái luật (cá-nhân ≤05 lần); khác ≤03 tỷ (cá-nhân ≤01,5 tỷ)</p>
<ul>
  <li>Điều 42 Nghị-định 156/2020/NĐ-CP (sửa Nghị-định 306/2025/NĐ-CP): cảnh-cáo thiếu ĐK/quy-chế/trang-điện-tử CBTT; 30.000.000–50.000.000đ: sai phương-tiện/hình-thức/ngôn-ngữ CB, không lưu-giữ.</li>
  <li>50.000.000–70.000.000đ: thiếu nội-dung; CBTT cá-nhân chưa đồng-ý; chậm dưới-15 ngày. 70.000.000–100.000.000đ: chậm ≥15 ngày; không đính-chính đúng hạn.</li>
  <li>100.000.000–200.000.000đ: sai-lệch → buộc cải-chính. 200.000.000–300.000.000đ: tạo-dựng sai sự-thật/che-giấu (khoản 1 Điều 12); đình-chỉ 01–03 tháng; cải-chính.</li>
</ul>
<p class="src">Nguồn: slide 53, 57 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-17-tham-quyen-xp-theo-nd306",
    front: `<p class="q">Thẩm quyền xử phạt vi phạm hành chính trong lĩnh vực chứng khoán theo Nghị định 306/2025/NĐ-CP phân theo chức danh như thế nào? Chức danh nào mới được bổ sung so với Nghị định 156/2020/NĐ-CP?</p>`,
    back: `<p class="tag">Thẩm-quyền XPHC (Nghị-định 306/2025/NĐ-CP, từ 09/01/2026)</p>
<ul>
  <li>Chủ-tịch UBCKNN, Chủ-tịch UBND tỉnh: phạt ≤ tối-đa lĩnh-vực; chính/bổ-sung/khắc-phục.</li>
  <li>GĐ Sở Tài-chính, Chánh Thanh-tra CKNN, Trưởng đoàn KT UBCKNN: cảnh-cáo; tổ-chức ≤2.400.000.000đ, cá-nhân ≤1.200.000.000đ; đình-chỉ giao-dịch; tước GCN/chứng-chỉ; bổ-sung/khắc-phục.</li>
  <li>Trưởng-đoàn thanh-tra: cảnh-cáo; tổ-chức ≤1.500.000.000đ, cá-nhân ≤750.000.000đ; tịch-thu tang-vật/phương-tiện; khắc-phục. Không đình-chỉ/tước-quyền như Chánh. Mới: GĐ Sở TC, Trưởng đoàn KT; Chánh 100.000.000đ→80% tối-đa (2,4 tỷ). (Điều 4 Nghị-định 156/2020/NĐ-CP, sửa Nghị-định 128/2021/NĐ-CP)</li>
</ul>
<p class="src">Nguồn: slide 56 (bản 05.2026 v3), slide 54, 55 (bản 10.2026)</p>`
  },
  {
    id: "rg-cd9-18-truy-cuu-tnhs-209-212",
    front: `<p class="q">Bộ luật Hình sự quy định những tội phạm nào trong lĩnh vực chứng khoán? Ai chịu trách nhiệm hình sự, hình phạt áp dụng và thời hiệu truy cứu trách nhiệm hình sự?</p>`,
    back: `<p class="tag">04 tội CK (2015, sửa 2017, 2025): Điều 209 sai-lệch/che-giấu TT; Điều 210 nội-bộ; Điều 211 thao-túng; Điều 212 giả hồ-sơ chào-bán/niêm-yết</p>
<ul>
  <li>Cá-nhân: tiền ≤05tỷ(210,212) ≤04tỷ(211) ≤02tỷ(209); tù ≤05năm(209) ≤07năm(còn lại); CTKG-chỉ-209; bổ-sung cấm chức-vụ/hành-nghề 01–05năm, tiền-thay-chính, trục-xuất NN.</li>
  <li>Pháp-nhân TM (209,210,211): tiền ≤10tỷ(210,211) ≤05tỷ(209); đình-chỉ có-hạn/vĩnh-viễn(thao-túng); cấm kinh-doanh/huy-động vốn 01–03năm.</li>
  <li>Thời-hiệu Điều 27: 10 năm từ phạm tội; tính-lại nếu tội-mới trên-01năm tù hoặc trốn-tránh có QĐ truy-nã → đầu-thú/bắt-giữ.</li>
</ul>
<p class="src">Nguồn: slide 17–21 (2022), slide 46 (bản 05.2026 v3)</p>`
  },
  {
    id: "rg-cd9-19-thoi-hieu-xlvphc-2nam",
    front: `<p class="q">Thời hiệu xử phạt vi phạm hành chính trong lĩnh vực chứng khoán là bao lâu, tính từ thời điểm nào? Phân biệt với thời hiệu truy cứu trách nhiệm hình sự.</p>`,
    back: `<p class="tag">Thời hiệu xử phạt: 02 năm từ thực hiện; đang thực hiện từ chấm dứt (khoản 1 Điều 6)</p>
<ul>
  <li>Hết thời hiệu: không xử phạt. Hành chính 02 năm ≠ hình sự chứng khoán 10 năm ≠ khiếu nại 90 ngày.</li>
</ul>
<p class="src">Nguồn: slide 46, 53 (bản 05.2026 v3), Luật Xử lý vi phạm hành chính (Điều 6), Luật Chứng khoán 2019 (Điều 132), Bộ luật Hình sự 2015 (Điều 209–212)</p>`
  },
  {
    id: "rg-cd10-01-tranh-chap-khai-niem",
    front: `<p class="q">Tranh chấp trên thị trường chứng khoán là gì? Nêu đặc trưng về chủ thể, đối tượng, giá trị và vai trò của pháp luật về giải quyết tranh chấp.</p>`,
    back: `<p class="tag">Khái niệm tranh chấp</p>
<ul>
<li>Xung đột quyền/lợi ích giữa chủ thể tham gia thị trường chứng khoán.</li>
<li>Chủ thể: nhà đầu tư, tổ chức kinh doanh/phát hành/trung gian; đối tượng: quyền, lợi ích hợp pháp.</li>
<li>Giá trị: tùy thông tin, tâm lý nhà đầu tư, kinh tế; giá biến động nên khó xác định.</li>
<li>Pháp luật: nâng cao hiệu lực quản lý nhà nước, bảo đảm tuân thủ.</li>
</ul>
<p class="src">Nguồn: slide 23, 24, 26 (2022), Luật Chứng khoán 2019, Điều 133.</p>`
  },
  {
    id: "rg-cd10-02-co-che-dieu133",
    front: `<p class="q">Quyền, lợi ích hợp pháp bị xâm phạm hoặc phát sinh tranh chấp trong hoạt động chứng khoán tại Việt Nam được bảo vệ, giải quyết bằng những cơ chế nào theo Điều 133 Luật Chứng khoán 2019?</p>`,
    back: `<p class="tag">Bốn cơ chế (khoản 1 Điều 133)</p>
<ul>
<li>Xâm phạm quyền/lợi ích hoặc tranh chấp trong chứng khoán: thương lượng, hòa giải, trọng tài, Tòa án.</li>
<li>Thẩm quyền/thủ tục theo pháp luật (khoản 3 Điều 133); căn cứ: Luật Chứng khoán, tố tụng dân sự, trọng tài thương mại.</li>
<li>Thường gặp: nhà đầu tư–tổ chức liên quan; hợp đồng công ty đại chúng/chứng khoán.</li>
</ul>
<p class="src">Nguồn: 58 (05.2026 v3), 25, 26 (2022), Luật Chứng khoán 2019, khoản 3 Điều 133.</p>`
  },
  {
    id: "rg-cd10-03-boi-thuong-hop-dong-ngoai-hd",
    front: `<p class="q">Căn cứ bồi thường thiệt hại trên thị trường chứng khoán theo Điều 133 Luật Chứng khoán 2019? Phân biệt bồi thường theo hợp đồng và bồi thường ngoài hợp đồng.</p>`,
    back: `<p class="tag">Căn cứ bồi thường</p>
<ul>
<li>Gây thiệt-hại xâm-phạm chứng-khoán: bồi-thường, chịu trách-nhiệm dân-sự khác theo thỏa-thuận/pháp-luật (khoản 2 Điều 133, khoản 1 Điều 132).</li>
<li>Theo hợp-đồng: không/không-đúng/không-đủ nghĩa-vụ đã-ký gây thiệt-hại (môi-giới/dịch-vụ chứng-khoán).</li>
<li>Ngoài hợp-đồng: gây thiệt-hại không từ hợp-đồng, vẫn phát-sinh nghĩa-vụ bồi-thường.</li>
</ul>
<p class="src">Nguồn: slide 3, 31, 32 (2022), 45, 58 (05.2026), Luật Chứng khoán 2019, Bộ luật Dân sự 2015.</p>`
  },
  {
    id: "rg-cd10-04-can-cu-phat-sinh-584-585",
    front: `<p class="q">Theo Bộ luật Dân sự 2015, trách nhiệm bồi thường thiệt hại ngoài hợp đồng phát sinh khi nào (Điều 584), và bên bị thiệt hại góp lỗi thì mức bồi thường được xác định ra sao (Điều 585)?</p>`,
    back: `<p class="tag">Căn cứ phát sinh</p>
<ul>
<li>Khoản 1 Điều 584: xâm-phạm tính-mạng/sức-khỏe/danh-dự/nhân-phẩm/uy-tín/tài-sản/quyền/lợi-ích gây-thiệt-hại bồi-thường, trừ luật khác; yếu-tố: hành-vi/thiệt-hại/nhân-quả/lỗi (*trừ-miễn-lỗi).</li>
<li>Khoản 2 Điều 584: miễn-trừ nếu bất khả-kháng/hoàn-toàn lỗi bị-hại, trừ thỏa-thuận/luật khác.</li>
<li>Khoản 1 Điều 585: bồi-toàn-bộ/kịp-thời thiệt-hại thực-tế (thỏa-thuận mức tiền/hiện-vật/công-việc một/nhiều-lần).</li>
<li>Khoản 2: giảm mức nếu không-lỗi/vô-ý, thiệt-hại quá lớn; khoản 4: có-lỗi không bồi phần tự-gây.</li>
</ul>
<p class="src">Nguồn: slide-32(2022), Bộ-luật Dân-sự 2015 (Điều 584, Điều 585), Luật Chứng-khoán 2019 (khoản 2 Điều 133).</p>`
  },
  {
    id: "rg-cd10-05-xac-dinh-thiet-hai-589",
    front: `<p class="q">Thiệt hại do xâm phạm tài sản được xác định gồm những khoản nào theo Điều 589 Bộ luật Dân sự 2015? Áp dụng trên thị trường chứng khoán có khó khăn gì?</p>`,
    back: `<p class="tag">Thiệt hại xâm phạm tài sản (Điều 589)</p>
<ul>
<li>Tài sản mất/hủy-hoại/hư-hỏng; lợi ích gắn sử dụng/khai thác mất/giảm sút.</li>
<li>Chi phí hợp lý ngăn chặn, hạn chế, khắc phục; thiệt hại khác do luật định.</li>
<li>Chứng khoán: phải chứng minh thực tế, nhân quả, lượng hóa; giảm giá không mặc nhiên là thiệt hại.</li>
</ul>
<p class="src">Nguồn: slide 23 (2022), Bộ luật Dân sự 2015 (Điều 589), Luật Chứng khoán 2019 (khoản 2 Điều 133).</p>`
  },
  {
    id: "rg-cd10-06-chung-minh-boi-thuong",
    front: `<p class="q">Ai có nghĩa vụ chứng minh trong yêu cầu bồi thường thiệt hại trên thị trường chứng khoán? Đương sự cần chứng minh gì và đâu là các ngoại lệ tại Điều 91 Bộ luật Tố tụng dân sự?</p>`,
    back: `<p class="tag">Nghĩa-vụ chứng-minh</p>
<ul>
<li>Đương-sự tự chứng-minh yêu-cầu có-căn-cứ/hợp-pháp (khoản 1 Điều 91): quyền-bị xâm-phạm/hành-vi/thiệt-hại/nhân-quả/lỗi-khi-luật-yêu-cầu; thiếu chứng-cứ → Tòa xử theo-hồ-sơ.</li>
<li>Ngoại-lệ (điểm a–c khoản 1 Điều 91): tiêu-dùng kiện không-phải chứng-minh lỗi kinh-doanh; sử-dụng lao-động giao chứng-cứ mình-giữ khi-không-thể.</li>
<li>Phản-đối phải bằng văn-bản, tự chứng-minh (khoản 2 Điều 91).</li>
<li>Xử-phạt: thẩm-quyền chứng-minh vi-phạm; bị-phạt tự-chứng-minh-không-vi-phạm (khoản 1 Điều 3).</li>
</ul>
<p class="src">Nguồn: slide-49 (05.2026-v3), Tố-tụng dân-sự 2015 Điều 91, Dân-sự 2015 Điều 584, Điều 589, Xử-lý-vi-phạm hành-chính-khoản-1 Điều 3.</p>`
  },
  {
    id: "rg-cd10-07-khieu-nai-hanh-chinh",
    front: `<p class="q">Khiếu nại hành chính là gì? Quyết định hành chính, hành vi hành chính và giải quyết khiếu nại được hiểu thế nào theo Luật Khiếu nại?</p>`,
    back: `<p class="tag">Khiếu-nại hành-chính (Điều 2)</p>
<ul>
<li>Khoản 1 Điều 2: đề-nghị xem-xét lại quyết-định/hành-vi trái pháp-luật, xâm-phạm quyền/lợi-ích hợp-pháp của mình.</li>
<li>Khoản 8 Điều 2: văn-bản cơ-quan hành-chính quyết-định việc cụ-thể, áp-dụng một lần/đối-tượng cụ-thể.</li>
<li>Khoản 9 Điều 2: hành-vi thực-hiện/không thực-hiện nhiệm-vụ, công-vụ theo pháp-luật.</li>
<li>Khoản 11 Điều 2: thụ-lý, xác-minh, kết-luận, quyết-định giải-quyết.</li>
<li>Lĩnh-vực chứng-khoán: quyết-định/hành-vi cơ-quan quản-lý (UBCKNN, Bộ Tài-chính) xâm-phạm quyền/lợi-ích; khác khiếu-nại khách-hàng với công-ty chứng-khoán/quản-lý-quỹ.</li>
</ul>
<p class="src">Nguồn: slide 60 (05.2026-v3), 60-61 (10.2026), Luật Khiếu-nại 2011 Điều 2.</p>`
  },
  {
    id: "rg-cd10-08-hinh-thuc-don-khieu-nai",
    front: `<p class="q">Khiếu nại hành chính được thực hiện bằng hình thức nào? Đơn khiếu nại phải có nội dung gì? Rút khiếu nại thực hiện như thế nào (Điều 8, Điều 10 Luật Khiếu nại)?</p>`,
    back: `<p class="tag">Hình thức, đơn, rút</p>
<ul>
<li>Thực-hiện bằng đơn hoặc trực-tiếp (Điều 8).</li>
<li>Đơn ghi: ngày-tháng-năm, tên/địa-chỉ người khiếu-nại/bị khiếu-nại, nội-dung/lý-do, tài-liệu liên-quan, yêu-cầu giải-quyết (ký/điểm-chỉ).</li>
<li>Đại-diện: giấy-tờ chứng-minh hợp-pháp; nhiều-người-cùng cử đại-diện theo Luật Tiếp công-dân (khoản 5 Điều 8).</li>
<li>Trực-tiếp: ghi văn-bản theo luật-định.</li>
<li>Rút (Điều 10): toàn-bộ/một-phần mọi lúc bằng đơn/biên-bản (ký/điểm-chỉ) gửi thẩm-quyền; đã-rút không xử lại, trừ ép/đe-dọa.</li>
</ul>
<p class="src">Nguồn: slide 61-62 (05.2026-v3), Luật Khiếu-nại 2011 (Điều 8, Điều 10), Luật 136/2025/QH15 hiệu-lực(01/07/2026).</p>`
  },
  {
    id: "rg-cd10-09-thoi-hieu-khieu-nai-90ngay",
    front: `<p class="q">Thời hiệu khiếu nại hành chính là bao lâu? Trường hợp nào khiếu nại không được thụ lý theo Điều 9, Điều 11 Luật Khiếu nại hiện hành?</p>`,
    back: `<p class="tag">Thời-hiệu khiếu-nại</p>
<ul>
<li>Điều 9: 90 ngày từ nhận/biết quyết-định, hành-vi.</li>
<li>Ốm-đau/thiên-tai/địch-họa/công-tác/học-xa/trở-ngại khách-quan: không tính thời-hiệu.</li>
<li>Không thụ-lý Điều 11: nội-bộ/chỉ-đạo trên-dưới; chứa quy-phạm; bí-mật quốc-phòng/an-ninh/ngoại-giao; không liên-quan quyền/lợi-ích người-khiếu-nại.</li>
<li>Thiếu năng-lực hành-vi/không đại-diện hợp-pháp; đại-diện bất-hợp-pháp; đơn thiếu ký/điểm-chỉ; hết thời-hiệu không lý-do chính-đáng.</li>
<li>Đã quyết lần hai; Tòa thụ-lý/giải-quyết; đình-chỉ mà sau 30 ngày không khiếu-nại tiếp.</li>
</ul>
<p class="src">Nguồn: slide 62 (05.2026-v3), 63-65 (10.2026), Luật Khiếu-nại 2011 (Điều 9, Điều 11), Luật 136/2025/QH15 hiệu-lực(01/07/2026).</p>`
  },
  {
    id: "rg-cd10-10-tham-quyen-giai-quyet-khieu-nai",
    front: `<p class="q">Thẩm quyền giải quyết khiếu nại hành chính của Thủ trưởng cơ quan thuộc Bộ và Bộ trưởng phân định thế nào (Điều 17–26 Luật Khiếu nại)?</p>`,
    back: `<p class="tag">Thẩm-quyền cấp Bộ</p>
<ul>
<li>Điều 22: Thủ-trưởng thuộc Bộ xử-lần-đầu quyết-định/hành-vi mình + người trực-tiếp.</li>
<li>Điều 23: Bộ-trưởng xử lần-đầu (mình/trực-tiếp), lần-hai (Thủ-trưởng thuộc Bộ; Chủ-tịch UBND tỉnh thuộc Bộ), tranh-chấp thẩm-quyền nội-bộ.</li>
<li>Ủy-ban Chứng-khoán Nhà-nước thuộc Bộ Tài-chính: Chủ-tịch lần-đầu (mình/trực-tiếp); Bộ-trưởng Tài-chính lần-đầu (mình), lần-hai (cấp-dưới).</li>
<li>Sửa-đổi 2025: Điều 17 Chủ-tịch Ủy-ban nhân-dân xã; Điều 21 khoản 2 xã/tỉnh-chuyên-môn.</li>
</ul>
<p class="src">Nguồn: slide 63 (05.2026-v3), 64 (10.2026), Luật Khiếu-nại 2011 (Điều 22, Điều 23), Luật 136/2025/QH15 hiệu-lực(01/07/2026).</p>`
  },
  {
    id: "rg-cd10-11-thu-tuc-lan1-lan2-khoi-kien",
    front: `<p class="q">Thủ tục giải quyết khiếu nại lần đầu, lần hai và quyền khởi kiện ra Tòa án như thế nào theo Luật Khiếu nại, đã sửa đổi bởi Luật 136/2025/QH15?</p>`,
    back: `<p class="tag">Lần-đầu/hai-kiện-Tòa</p>
<ul>
<li>Lần-1 (Điều 27–35): thụ-lý 07 ngày-làm-việc từ-nhận-đơn (thông-báo văn-bản; không-thụ-lý nêu lý-do); giải-quyết-30-ngày, phức-tạp 45, sâu-xa 45→60; (đối-thoại/đình-chỉ-thi-hành khi-cần); gửi-quyết-định 03 ngày-làm-việc.</li>
<li>Lần-2 (Điều 36–41): khiếu-nại-30-ngày từ hết-hạn-lần-1/không-đồng-ý (sâu-xa 45); thụ-lý 07 ngày-làm-việc; giải-quyết-45/phức-tạp-60/sâu-xa-60→70; gửi-quyết-định 07 ngày.</li>
<li>Hết-hạn/không-đồng-ý lần 1/lần 2 → kiện Tòa (Điều 42). Công-khai quyết-định ≤15-ngày-làm-việc: họp/niêm-yết≥15-ngày/cổng-điện-tử (khoản 3 Điều 29, Nghị định 124/2020).</li>
</ul>
<p class="src">Nguồn: slide 66–69 (10.2026), Luật-Khiếu-nại 2011 Điều 27–42, Luật 136/2025/QH15 (01/07/2026; 10→07), Nghị-định-124/2020 khoản-3 Điều-29.</p>`
  },
  {
    id: "rg-cd10-12-to-cao-phan-loai-tham-quyen",
    front: `<p class="q">Tố cáo theo Luật Tố cáo gồm những loại nào? Cơ quan nào có thẩm quyền giải quyết tố cáo hành vi vi phạm pháp luật về quản lý nhà nước trong lĩnh vực chứng khoán (Điều 41 Luật Tố cáo)?</p>`,
    back: `<p class="tag">Tố-cáo: loại + thẩm-quyền</p>
<ul>
<li>Khoản 1 Điều 2: cá-nhân báo hành-vi vi-phạm gây/đe-dọa thiệt-hại lợi-ích Nhà-nước/cơ-quan/tổ-chức/cá-nhân.</li>
<li>Khoản 3 Điều 2: (a) vi-phạm nhiệm-vụ/công-vụ; (b) vi-phạm quản-lý nhà-nước (trừ a).</li>
<li>Khoản 7 Điều 2: giải-quyết = thụ-lý/xác-minh/kết-luận/xử-lý kết-luận.</li>
<li>Điều 41: thuộc chức-năng quản-lý nhà-nước ai, cơ-quan đó xử; chứng-khoán → Bộ Tài-chính/UBCKNN.</li>
<li>Nhiều cơ-quan: thống-nhất chủ-trì/báo cấp-trên quyết; cùng thẩm-quyền: thụ-lý đầu xử (loại a: Điều 12–21).</li>
</ul>
<p class="src">Nguồn: slide 64-65 (05.2026-v3), Luật Tố-cáo 2018.</p>`
  },
  {
    id: "rg-cd10-13-trinh-tu-thoi-han-to-cao",
    front: `<p class="q">Trình tự và thời hạn giải quyết tố cáo như thế nào? Nêu ví dụ nội dung tố cáo trên thị trường chứng khoán (Điều 22–43 Luật Tố cáo).</p>`,
    back: `<p class="tag">Thủ-tục tố-cáo</p>
<ul>
<li>Đơn Điều 22/trực-tiếp: ngày-tháng-năm, họ-tên/địa-chỉ/liên-lạc, hành-vi+bị-tố, ký/điểm-chỉ.</li>
<li>Thụ-lý (Điều 29): đúng hình-thức/năng-lực/thẩm-quyền/cơ-sở; khiếu-nại đã-xử → chỉ khi có chứng-cứ người-xử-sai.</li>
<li>Xử-lý (Điều 23–40): thụ-lý-07-ngày-làm-việc (nhiều-nơi-10); thông-báo người-tố/bị-tố 05 ngày-làm-việc; xác-minh→kết-luận→thông-báo 05; xử-lý/công-khai-kết-luận 07 ngày-làm-việc.</li>
<li>Hạn (Điều 30): 30 ngày (+30 phức-tạp; +30×2 đặc-biệt). Quản-lý nhà-nước (Điều 42, Điều 43): đủ theo Điều 22–40/rút-gọn khi rõ-chứng-cứ.</li>
<li>Ví-dụ: CTCK sai nghiệp-vụ/dịch-vụ; công-ty đại-chúng sai-công-bố/quản-trị; nội-bộ hại cổ-đông.</li>
</ul>
<p class="src">Nguồn: slide 66-67 (05.2026-v3), 73–77 (10.2026), Luật-Tố-cáo 2018, Điều 23.</p>`
  },
  {
    id: "rg-cd10-14-khieu-nai-khach-hang-ctck-ctqlq",
    front: `<p class="q">Khiếu nại của khách hàng đối với công ty chứng khoán, công ty quản lý quỹ được giải quyết thế nào? Khác khiếu nại hành chính ở điểm nào?</p>`,
    back: `<p class="tag">Khiếu-nại khách-hàng</p>
<ul>
<li>Thuộc tổ-chức kinh-doanh chứng-khoán xử, không phải khiếu-nại hành-chính nhà-nước.</li>
<li>CTCK: bộ-phận chuyên-trách liên-lạc/giải-quyết khiếu-nại khách-hàng (khoản 11 Điều 4, khoản 6 Điều 14 Thông tư 121/2020/TT-BTC).</li>
<li>Quỹ (Điều 97 Thông tư 99/2020/TT-BTC): thương-lượng/hòa-giải trước; không xong → Tòa/tổ-chức thẩm-quyền quyết cuối, bắt-buộc tuân.</li>
<li>Lưu báo-cáo xử-lý đơn-thư/khiếu-nại/bồi-thường (điểm g khoản 2 Điều 30); kiểm-soát nội-bộ đề-xuất xử tranh-chấp/xung-đột/khiếu-kiện (điểm g khoản 2 Điều 6).</li>
</ul>
<p class="src">Nguồn: slide 68-69 (05.2026-v3), Thông-tư 121/2020, 99/2020/TT-BTC.</p>`
  }
];
