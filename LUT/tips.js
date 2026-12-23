// Dữ liệu mẹo học của môn này. hoc-meo.html nạp file này khi mở trang Mẹo học.
// Schema: window.TIPS_DATA["luat-ck"] = { chapters: [{ id, title, items: [{ id, keyword, tip, ref }] }], numbers: [{ id, value, label, ref }] }.
// - keyword: dấu hiệu nhớ ngắn; tip: mẹo gợi nhớ (không sao chép câu hỏi thẻ); ref: căn cứ chương slide + điều/khoản.
// - numbers: bảng số liệu hay quên (thời hạn, tỷ lệ, mức phạt), > 40 hàng thì nhóm theo chương.
window.TIPS_DATA = window.TIPS_DATA || {};
window.TIPS_DATA["luat-ck"] = {
  chapters: [
    {
      id: "cd1",
      title: "CD1 · Tổng quan pháp luật về chứng khoán và thị trường chứng khoán",
      items: [
        {
          id: "tip-cd1-1",
          keyword: "Điều ước quốc tế và điều lệ doanh nghiệp",
          tip: "Cả hai đều KHÔNG phải văn bản quy phạm pháp luật: điều ước quốc tế hình thành qua ký kết với nước ngoài (vẫn là nguồn pháp luật, áp dụng ưu tiên khi khác văn bản quy phạm pháp luật, trừ Hiến pháp); điều lệ doanh nghiệp chỉ ràng buộc nội bộ, thiếu tính bắt buộc chung. Ngoại lệ hiếm: điều lệ mẫu ban hành kèm Thông tư 116/2020/TT-BTC là bộ phận của văn bản quy phạm pháp luật.",
          ref: "slide 7, 8, 13 · Luật Ban hành văn bản quy phạm pháp luật 2025 (Điều 2, Điều 4) · Luật Điều ước quốc tế 2016 (Điều 2, Điều 6) · Luật Doanh nghiệp 2020 (Điều 24) · Thông tư 116/2020/TT-BTC"
        },
        {
          id: "tip-cd1-2",
          keyword: "Ba chức danh không ban hành văn bản quy phạm pháp luật",
          tip: "Chỉ thị của Thủ tướng, Quyết định của Bộ trưởng, Quyết định của Tổng Kiểm toán nhà nước — nhớ \"Thủ tướng ra Quyết định chứ không ra Chỉ thị; Bộ trưởng và Tổng Kiểm toán nhà nước ra Thông tư\". Ngược lại: Quyết định của Thủ tướng, Quyết định của Chủ tịch Ủy ban nhân dân cấp tỉnh, Quyết định của Ủy ban nhân dân cấp xã đều LÀ văn bản quy phạm pháp luật.",
          ref: "slide 9 · Điều 4 Luật Ban hành văn bản quy phạm pháp luật 2025"
        },
        {
          id: "tip-cd1-3",
          keyword: "Phân chia Luật Chứng khoán và Luật Doanh nghiệp",
          tip: "Chạm đến \"công chúng\" là Luật Chứng khoán: chào bán ra công chúng (cho từ 100 nhà đầu tư trở lên, không kể nhà đầu tư chứng khoán chuyên nghiệp, hoặc cho nhà đầu tư không xác định) hoặc chào bán riêng lẻ cho công ty đại chúng, công ty chứng khoán, công ty quản lý quỹ. Còn lại (chào bán riêng lẻ của tổ chức phát hành thông thường) theo Luật Doanh nghiệp.",
          ref: "slide 15 · khoản 19, 20 Điều 4; Điều 14–16, 30, 31 Luật Chứng khoán 2019 · Điều 123–125 Luật Doanh nghiệp 2020"
        },
        {
          id: "tip-cd1-4",
          keyword: "Ủy ban Chứng khoán Nhà nước chỉ \"trình\", không ban hành",
          tip: "Ủy ban Chứng khoán Nhà nước là cơ quan thuộc Bộ Tài chính, không thuộc chủ thể ban hành văn bản quy phạm pháp luật; muốn có quy định mới phải trình Bộ Tài chính (Thông tư) hoặc trình cấp có thẩm quyền cao hơn. Bản thân Ủy ban chỉ ban hành quyết định cá biệt.",
          ref: "slide 15 · Điều 9 Luật Chứng khoán 2019 · Điều 4 Luật Ban hành văn bản quy phạm pháp luật 2025"
        },
        {
          id: "tip-cd1-5",
          keyword: "Tín phiếu, hối phiếu không nằm trong danh mục chứng khoán",
          tip: "Chứng khoán gồm: cổ phiếu, trái phiếu, chứng chỉ quỹ; chứng quyền, chứng quyền có bảo đảm, quyền mua cổ phần, chứng chỉ lưu ký; chứng khoán phái sinh; loại khác do Chính phủ quy định. Tín phiếu, hối phiếu chỉ là công cụ chuyển nhượng — câu hỏi thi thích giăng bẫy này.",
          ref: "slide 48 · khoản 1 Điều 4 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd1-6",
          keyword: "Chứng khoán phái sinh = công cụ dưới dạng hợp đồng",
          tip: "Chứng khoán phái sinh gồm hợp đồng quyền chọn, hợp đồng tương lai, hợp đồng kỳ hạn. Cổ phiếu ưu đãi biểu quyết, quyền mua cổ phần, chứng quyền là chứng khoán cơ sở — không phải chứng khoán phái sinh.",
          ref: "slide 49, 66 · khoản 9 Điều 4; điểm b khoản 1 Điều 4 Luật Chứng khoán 2019"
        }
      ]
    },
    {
      id: "cd2",
      title: "CD2 · Công ty đại chúng và quản trị công ty",
      items: [
        {
          id: "tip-cd2-1",
          keyword: "Chuỗi 30 tỷ đồng – 10% – 100 người",
          tip: "Công ty đại chúng: vốn điều lệ đã góp từ 30 tỷ đồng trở lên, đồng thời có tối thiểu 10% số cổ phiếu có quyền biểu quyết do ít nhất 100 nhà đầu tư không phải cổ đông lớn nắm giữ. Thiếu một nhịp nào trong chuỗi là không đạt.",
          ref: "slide 10, 11 · điểm a khoản 1 Điều 32 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd2-2",
          keyword: "Đăng ký giao dịch trong 30 ngày, trễ 1 năm mất tư cách",
          tip: "Sau khi Ủy ban Chứng khoán Nhà nước xác nhận hoàn tất đăng ký công ty đại chúng, phải đăng ký giao dịch cổ phiếu trong 30 ngày; không đăng ký lưu ký hoặc không niêm yết, đăng ký giao dịch trong 1 năm thì bị hủy tư cách công ty đại chúng.",
          ref: "slide 21, 23 · điểm d khoản 1 Điều 34; điểm d khoản 1 Điều 38 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd2-3",
          keyword: "Hai mô hình quản trị: đổi Ban kiểm soát lấy Ủy ban kiểm toán",
          tip: "Mô hình 1: Đại hội đồng cổ đông – Hội đồng quản trị – Ban kiểm soát. Mô hình 2: không có Ban kiểm soát, thay bằng Ủy ban kiểm toán trực thuộc Hội đồng quản trị và tối thiểu 20% số thành viên Hội đồng quản trị phải là thành viên độc lập.",
          ref: "slide 29, 32, 33 · khoản 1 Điều 137 Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC"
        },
        {
          id: "tip-cd2-4",
          keyword: "Thành viên độc lập chia ba khối 3–5 / 6–8 / 9–11 thành viên",
          tip: "Công ty niêm yết: Hội đồng quản trị 3–5 thành viên cần tối thiểu 1 thành viên độc lập; 6–8 thành viên cần 2; 9–11 thành viên cần 3. Công ty đại chúng áp cùng ba khối cho thành viên không điều hành theo Nghị định 245/2025/NĐ-CP. Ghi nhớ: mỗi khối cộng thêm 1.",
          ref: "slide 37, 39, 42 · Nghị định 155/2020/NĐ-CP (sửa đổi bởi Nghị định 245/2025/NĐ-CP) · Điều 137 Luật Doanh nghiệp 2020"
        },
        {
          id: "tip-cd2-5",
          keyword: "Ngưỡng 35% thuộc Hội đồng quản trị – 10% với cổ đông 51% thuộc Đại hội đồng cổ đông",
          tip: "Giao dịch từ 35% tổng giá trị tài sản trở lên (hoặc lũy kế 12 tháng từ 35% trở lên) với người quản lý, cổ đông sở hữu trên 10% vốn hoặc người có liên quan: Hội đồng quản trị thông qua. Giao dịch vay, bán tài sản lớn hơn 10% tổng giá trị tài sản với cổ đông sở hữu từ 51% trở lên: Đại hội đồng cổ đông chấp thuận.",
          ref: "slide 45, 46, 57, 58, 62–65 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC"
        },
        {
          id: "tip-cd2-6",
          keyword: "Đại hội đồng cổ đông thường niên: 4 tháng, dài nhất 6 tháng",
          tip: "Họp thường niên mỗi năm một lần trong 4 tháng kể từ ngày kết thúc năm tài chính, chỉ được gia hạn đến 6 tháng. Liên quan mốc hủy tư cách: không công bố thông tin trong 2 năm liên tục về nghị quyết Đại hội đồng cổ đông thường niên cũng bị hủy tư cách công ty đại chúng.",
          ref: "slide 67–69 · Luật Doanh nghiệp 2020 · điểm c khoản 1 Điều 38 Luật Chứng khoán 2019"
        }
      ]
    }
  ],
  numbers: []
};
