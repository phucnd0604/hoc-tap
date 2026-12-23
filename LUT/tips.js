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
          tip: "Chạm đến \"công chúng\" là Luật Chứng khoán: chào bán ra công chúng (cho từ 100 nhà đầu tư trở lên, không kể nhà đầu tư chứng khoán chuyên nghiệp, hoặc cho nhà đầu tư không xác định) hoặc chào bán riêng lẻ của công ty đại chúng, công ty chứng khoán, công ty quản lý quỹ. Còn lại (chào bán riêng lẻ của tổ chức phát hành không thuộc nhóm trên) theo Luật Doanh nghiệp.",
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
          keyword: "Chuỗi 30 tỷ – 30 tỷ – 10% – 100 người",
          tip: "Công ty đại chúng: vốn điều lệ đã góp từ 30 tỷ đồng trở lên và vốn chủ sở hữu từ 30 tỷ đồng trở lên, đồng thời có tối thiểu 10% số cổ phiếu có quyền biểu quyết do ít nhất 100 nhà đầu tư không phải cổ đông lớn nắm giữ. Thiếu một mốc nào là không đạt.",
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
          keyword: "Trên 35% thuộc Đại hội đồng cổ đông – dưới 35% thuộc Hội đồng quản trị",
          tip: "Giao dịch từ 35% tổng giá trị tài sản trở lên (hoặc lũy kế 12 tháng từ 35% trở lên) với thành viên Hội đồng quản trị, thành viên Ban kiểm soát, Giám đốc, Tổng giám đốc, người quản lý khác, cổ đông sở hữu trên 10% vốn cổ phần phổ thông và người có liên quan của họ: phải được Đại hội đồng cổ đông chấp thuận; giao dịch dưới 35% do Hội đồng quản trị chấp thuận. Kèm ngưỡng riêng: hợp đồng, giao dịch vay, bán tài sản có giá trị lớn hơn 10% tổng giá trị tài sản với cổ đông sở hữu từ 51% cổ phần có quyền biểu quyết trở lên cũng phải được Đại hội đồng cổ đông chấp thuận.",
          ref: "slide 45, 46, 57, 58, 62–65 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC"
        },
        {
          id: "tip-cd2-6",
          keyword: "Đại hội đồng cổ đông thường niên: 4 tháng, dài nhất 6 tháng",
          tip: "Họp thường niên mỗi năm một lần trong 4 tháng kể từ ngày kết thúc năm tài chính, chỉ được gia hạn đến 6 tháng. Liên quan mốc hủy tư cách: không công bố thông tin trong 2 năm liên tục về nghị quyết Đại hội đồng cổ đông thường niên cũng bị hủy tư cách công ty đại chúng.",
          ref: "slide 67–69 · Luật Doanh nghiệp 2020 · điểm c khoản 1 Điều 38 Luật Chứng khoán 2019"
        }
      ]
    },
    {
      id: "cd3",
      title: "CD3 · Công ty chứng khoán",
      items: [
        {
          id: "tip-cd3-1",
          keyword: "Bốn mức vốn điều lệ: 25 – 50 – 165 – 10 tỷ đồng",
          tip: "Môi giới chứng khoán 25 tỷ đồng; tự doanh chứng khoán 50 tỷ đồng; bảo lãnh phát hành chứng khoán 165 tỷ đồng; tư vấn đầu tư chứng khoán 10 tỷ đồng. Cấp phép nhiều nghiệp vụ thì vốn bằng tổng các mức cộng lại — nhớ cặp \"bảo lãnh cao nhất (165), tư vấn thấp nhất (10)\".",
          ref: "slide 17, 19, 20, 22 · khoản 1 Điều 74 Luật Chứng khoán 2019 · Điều 175 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd3-2",
          keyword: "Chi nhánh công ty chứng khoán nước ngoài: chỉ 01 chi nhánh",
          tip: "Công ty chứng khoán nước ngoài được lập một chi nhánh tại Việt Nam; vốn cấp cho chi nhánh tối thiểu 120 tỷ đồng; mỗi nghiệp vụ cần tối thiểu 3 nhân viên có chứng chỉ hành nghề và 1 nhân viên kiểm soát tuân thủ.",
          ref: "slide 38, 41 · khoản 3 Điều 76; khoản 1 Điều 74; khoản 5 Điều 74 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd3-3",
          keyword: "Ba chứng chỉ hành nghề: môi giới – phân tích tài chính – quản lý quỹ",
          tip: "Cá nhân được cấp một trong ba chứng chỉ hành nghề chứng khoán: môi giới chứng khoán, phân tích tài chính, quản lý quỹ; làm nghiệp vụ nào phải có chứng chỉ phù hợp với nghiệp vụ đó.",
          ref: "slide 16 · khoản 2 Điều 85 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd3-4",
          keyword: "Vốn khả dụng 180%: cảnh báo – kiểm soát – kiểm soát đặc biệt",
          tip: "Tỷ lệ vốn khả dụng tối thiểu 180%. Từ 150% đến dưới 180% là tình trạng cảnh báo; từ 120% đến dưới 150% là kiểm soát; dưới 120% là kiểm soát đặc biệt. Thoát kiểm soát đặc biệt khi đạt 180% trở lên trong 3 tháng liên tục.",
          ref: "slide 10, 19, 20 · khoản 1 Điều 89; Điều 92 Luật Chứng khoán 2019 · Thông tư 91/2020/TT-BTC"
        },
        {
          id: "tip-cd3-5",
          keyword: "Bảo lãnh phát hành: không quá 100% vốn chủ sở hữu và 15 lần vốn điều lệ",
          tip: "Tổng giá trị các hợp đồng bảo lãnh phát hành không vượt quá 100% vốn chủ sở hữu và không vượt quá 15 lần vốn điều lệ tại thời điểm cuối quý gần nhất. Phải có nghiệp vụ tự doanh trước; không được bảo lãnh khi công ty chứng khoán, công ty con hoặc người có liên quan sở hữu từ 10% vốn điều lệ của tổ chức phát hành.",
          ref: "slide 20, 21 · khoản 3 Điều 72 Luật Chứng khoán 2019 · Điều 23 Thông tư 121/2020/TT-BTC"
        },
        {
          id: "tip-cd3-6",
          keyword: "Giới hạn tài chính của công ty chứng khoán: 5/3 – 70% – 20% – 50% – 5%",
          tip: "Tỷ lệ nợ trên vốn chủ sở hữu không vượt quá 5/3; đầu tư trái phiếu doanh nghiệp, cổ phiếu niêm yết và dự án không quá 70% vốn chủ sở hữu; công ty chưa niêm yết không quá 20%; bất động sản không quá 50% tổng tài sản; không quá 5% vốn điều lệ vào một công ty chứng khoán khác.",
          ref: "slide 10, 15 · khoản 6 Điều 91; Điều 92 Luật Chứng khoán 2019 · Thông tư 91/2020/TT-BTC"
        }
      ]
    },
    {
      id: "cd4",
      title: "CD4 · Chào bán chứng khoán",
      items: [
        {
          id: "tip-cd4-1",
          keyword: "Ranh giới chào bán ra công chúng: 100 nhà đầu tư",
          tip: "Chào bán ra công chúng là chào bán qua phương tiện thông tin đại chúng, hoặc cho từ 100 nhà đầu tư trở lên không kể nhà đầu tư chứng khoán chuyên nghiệp, hoặc cho nhà đầu tư không xác định. Dưới ngưỡng đó và không qua thông tin đại chúng là chào bán riêng lẻ.",
          ref: "slide 7 · khoản 19, 20 Điều 4 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd4-2",
          keyword: "Chào bán lần đầu 2 năm lãi – chào bán thêm 1 năm lãi",
          tip: "Chào bán cổ phiếu lần đầu ra công chúng: hoạt động kinh doanh 2 năm liên tục liền trước năm đăng ký phải có lãi và không có lỗ lũy kế. Chào bán thêm ra công chúng chỉ cần năm liền trước có lãi, không có lỗ lũy kế — nhớ \"lần đầu 2, thêm 1\".",
          ref: "slide 17, 18, 23 · khoản 1, khoản 2 Điều 15 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd4-3",
          keyword: "Bán 15% cho 100 nhà đầu tư, vốn từ 1.000 tỷ đồng thì 10%",
          tip: "Chào bán lần đầu ra công chúng phải bán tối thiểu 15% số cổ phiếu có quyền biểu quyết cho ít nhất 100 nhà đầu tư không phải cổ đông lớn; nếu vốn điều lệ từ 1.000 tỷ đồng trở lên thì tỷ lệ tối thiểu là 10%. Mốc 15% – 100 nhà đầu tư cũng là điều kiện niêm yết.",
          ref: "slide 17, 18 · khoản 1 Điều 15 Luật Chứng khoán 2019 · điểm d khoản 1 Điều 109 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd4-4",
          keyword: "Cổ đông lớn cam kết nắm giữ 20% trong 1 năm",
          tip: "Khi chào bán ra công chúng, cổ đông lớn phải cam kết cùng nhau nắm giữ ít nhất 20% vốn điều lệ trong tối thiểu 1 năm. Đi kèm điều kiện tổ chức phát hành không thuộc trường hợp bị truy cứu trách nhiệm hình sự hoặc kết án chưa xóa án tích về tội xâm phạm trật tự quản lý kinh tế.",
          ref: "slide 17, 18 · khoản 1 Điều 15 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd4-5",
          keyword: "Đình chỉ tối đa 60 ngày, quá hạn thì hủy bỏ",
          tip: "Ủy ban Chứng khoán Nhà nước đình chỉ đợt chào bán ra công chúng tối đa 60 ngày để khắc phục thiếu sót; trong 7 ngày phải công bố việc đình chỉ, thu hồi chứng khoán và hoàn trả tiền trong 15 ngày nếu nhà đầu tư yêu cầu. Quá 60 ngày không khắc phục được thì hủy bỏ đợt chào bán.",
          ref: "slide 54–57 · Điều 27, Điều 28 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd4-6",
          keyword: "Chào mua công khai: ngưỡng 25% và bậc thang 35–45–55–65–75%",
          tip: "Dự kiến mua đạt từ 25% số cổ phiếu có quyền biểu quyết của công ty đại chúng phải chào mua công khai; đang nắm từ 25% trở lên mà mua thêm đạt hoặc vượt 35%, 45%, 55%, 65%, 75% phải chào mua tiếp. Đã chào mua toàn bộ mà nắm giữ từ 80% trở lên thì phải mua nốt phần cổ phiếu của cổ đông còn lại trong 30 ngày.",
          ref: "slide 74–76 · Điều 36 Luật Chứng khoán 2019 · Điều 54 Nghị định 155/2020/NĐ-CP"
        }
      ]
    },
    {
      id: "cd5",
      title: "CD5 · Quỹ đầu tư chứng khoán",
      items: [
        {
          id: "tip-cd5-1",
          keyword: "Công ty quản lý quỹ vốn 25 tỷ đồng – quỹ và công ty đầu tư 50 tỷ đồng",
          tip: "Vốn điều lệ tối thiểu của công ty quản lý quỹ đầu tư chứng khoán là 25 tỷ đồng; tổng giá trị chứng chỉ quỹ đăng ký chào bán ra công chúng và vốn điều lệ thực góp của công ty đầu tư chứng khoán tối thiểu 50 tỷ đồng — nhớ \"quản lý 25, bản thân quỹ 50\".",
          ref: "slide 10, 26, 27 · Điều 74 Luật Chứng khoán 2019 · khoản 3 Điều 175 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd5-2",
          keyword: "Quỹ đại chúng từ 100 nhà đầu tư – quỹ thành viên 2 đến 99 nhà đầu tư chuyên nghiệp",
          tip: "Quỹ mở, quỹ đóng đại chúng: chứng chỉ quỹ bán cho tối thiểu 100 nhà đầu tư không kể nhà đầu tư chứng khoán chuyên nghiệp. Quỹ thành viên: từ 2 đến 99 thành viên, tất cả là nhà đầu tư chứng khoán chuyên nghiệp, vốn góp tối thiểu 50 tỷ đồng.",
          ref: "slide 25, 26, 27, 32, 34 · Thông tư 99/2020/TT-BTC"
        },
        {
          id: "tip-cd5-3",
          keyword: "Ba loại quỹ: mở mua lại – đóng niêm yết – thành viên chỉ chuyên nghiệp",
          tip: "Quỹ mở: mua lại chứng chỉ quỹ theo yêu cầu, không niêm yết. Quỹ đóng: không mua lại, được niêm yết trên hệ thống giao dịch. Quỹ thành viên: không mua lại, không niêm yết, nhà đầu tư toàn là nhà đầu tư chứng khoán chuyên nghiệp.",
          ref: "slide 32, 34 · Thông tư 99/2020/TT-BTC"
        },
        {
          id: "tip-cd5-4",
          keyword: "Ngân hàng giám sát trông giữ tài sản quỹ đại chúng",
          tip: "Tài sản của quỹ đại chúng được lưu ký, giám sát bởi ngân hàng giám sát; ngân hàng giám sát đối chiếu, xác nhận số liệu với công ty quản lý quỹ. Quỹ thành viên không bắt buộc ngân hàng giám sát — chỉ cần lưu ký tại ngân hàng lưu ký độc lập.",
          ref: "slide 25, 32, 33, 37 · Thông tư 99/2020/TT-BTC"
        },
        {
          id: "tip-cd5-5",
          keyword: "Quỹ hoán đổi danh mục: tối thiểu 50% số chứng khoán cơ sở và 95% giá trị",
          tip: "Danh mục chứng khoán cơ cấu của quỹ hoán đổi danh mục gồm tối thiểu 50% số chứng khoán cơ sở hình thành chỉ số tham chiếu và đạt tối thiểu 95% giá trị danh mục tương ứng. Thành viên lập quỹ phải là công ty chứng khoán có nghiệp vụ môi giới và tự doanh hoặc ngân hàng lưu ký, tỷ lệ vốn khả dụng tối thiểu 220% trong 12 tháng gần nhất.",
          ref: "slide 27, 35, 36 · Thông tư 99/2020/TT-BTC"
        },
        {
          id: "tip-cd5-6",
          keyword: "Hạn mức đầu tư 10% và 20% của quỹ đại chúng",
          tip: "Quỹ đại chúng không được đầu tư vào chứng chỉ quỹ của chính quỹ đó; chỉ được nắm tối đa 10% tổng giá trị chứng khoán đang lưu hành của một tổ chức (trừ trái phiếu Chính phủ) và tối đa 20% giá trị tài sản ròng vào chứng khoán của một tổ chức phát hành (trừ trái phiếu Chính phủ).",
          ref: "slide 28–31 · Thông tư 99/2020/TT-BTC"
        }
      ]
    },
    {
      id: "cd6",
      title: "CD6 · Sở giao dịch chứng khoán và hoạt động giao dịch",
      items: [
        {
          id: "tip-cd6-1",
          keyword: "Sở Giao dịch Chứng khoán Việt Nam: doanh nghiệp do Nhà nước nắm giữ trên 50%",
          tip: "Sở Giao dịch Chứng khoán Việt Nam là doanh nghiệp được thành lập theo Luật Chứng khoán và Luật Doanh nghiệp, do Nhà nước nắm giữ trên 50% vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết — không phải tổ chức sự nghiệp, không do Ủy ban Chứng khoán Nhà nước nắm vốn.",
          ref: "slide 6 · khoản 1 Điều 43 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd6-2",
          keyword: "Niêm yết cổ phiếu: đôi 30 tỷ – 30 tỷ, sinh lời 5%, 2 năm có lãi",
          tip: "Điều kiện niêm yết: vốn điều lệ đã góp từ 30 tỷ đồng trở lên và giá trị vốn hóa tối thiểu 30 tỷ đồng (phải đạt đồng thời cả đôi); tỷ lệ sinh lời trên vốn chủ sở hữu (ROE) năm liền trước tối thiểu 5%; 2 năm liền trước có lãi; tối thiểu 15% cổ phiếu do ít nhất 100 cổ đông không phải cổ đông lớn nắm giữ (vốn từ 1.000 tỷ đồng thì 10%). Tổ chức đăng ký niêm yết còn phải được Đại hội đồng cổ đông thông qua niêm yết và đã giao dịch trên Upcom tối thiểu 2 năm (trừ tổ chức đã chào bán cổ phiếu ra công chúng hoặc doanh nghiệp cổ phần hóa).",
          ref: "slide 15, 16 · điểm a, b, c, d khoản 1 Điều 109 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd6-3",
          keyword: "Chấp thuận niêm yết 30 ngày – đưa vào giao dịch 90 ngày",
          tip: "Sở giao dịch chứng khoán quyết định chấp thuận niêm yết trong 30 ngày kể từ ngày nhận hồ sơ đầy đủ, hợp lệ; tổ chức đăng ký niêm yết phải đưa cổ phiếu vào giao dịch trong 90 ngày kể từ ngày được chấp thuận — quá 90 ngày là một trường hợp hủy bỏ niêm yết bắt buộc.",
          ref: "khoản 1, khoản 2 Điều 111; điểm đ khoản 1 Điều 120 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd6-4",
          keyword: "Hủy niêm yết bắt buộc: 1 năm ngừng kinh doanh – 12 tháng không giao dịch – 3 năm lỗ",
          tip: "Ba mốc thời gian hay ra đề: ngừng hoặc bị ngừng hoạt động sản xuất, kinh doanh chính từ 1 năm; cổ phiếu không có giao dịch trong 12 tháng; kết quả kinh doanh thua lỗ 3 năm liên tục hoặc vốn chủ sở hữu âm — đều bị hủy niêm yết bắt buộc.",
          ref: "điểm b, d, e khoản 1 Điều 120 Nghị định 155/2020/NĐ-CP · Điều 12 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd6-5",
          keyword: "Hủy niêm yết tự nguyện sau 2 năm; niêm yết lại sau 2 năm trên hệ thống giao dịch cho chứng khoán chưa niêm yết",
          tip: "Chỉ được hủy niêm yết tự nguyện sau tối thiểu 2 năm kể từ ngày được chấp thuận niêm yết, và phải được Đại hội đồng cổ đông thông qua (trên 50% số phiếu biểu quyết của cổ đông không phải cổ đông lớn). Cổ phiếu bị hủy niêm yết chỉ đăng ký niêm yết lại sau khi giao dịch tối thiểu 2 năm trên hệ thống giao dịch cho chứng khoán chưa niêm yết (Upcom).",
          ref: "khoản 1 Điều 121; khoản 1 Điều 122 Nghị định 155/2020/NĐ-CP · Điều 12 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd6-6",
          keyword: "Bán khống có bảo đảm và giao dịch trong ngày: cấm 5 ngày làm việc trước ngày chốt quyền",
          tip: "Không được bán khống có bảo đảm và không thực hiện giao dịch trong ngày trong khoảng 5 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông gắn với mã chứng khoán đó. Ghi nhớ đôi hành vi này luôn đi kèm số 5.",
          ref: "slide 20, 21 · Điều 10, Điều 11 Thông tư 120/2020/TT-BTC"
        }
      ]
    },
    {
      id: "cd7",
      title: "CD7 · Đăng ký, lưu ký, bù trừ và thanh toán chứng khoán",
      items: [
        {
          id: "tip-cd7-1",
          keyword: "Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam: Nhà nước nắm trên 50%",
          tip: "Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam là doanh nghiệp thành lập theo Luật Chứng khoán và Luật Doanh nghiệp, do Nhà nước nắm giữ trên 50% vốn điều lệ hoặc tổng số cổ phần có quyền biểu quyết — cùng công thức sở hữu như Sở Giao dịch Chứng khoán Việt Nam.",
          ref: "slide 4–6 (bản 2024) · Điều 54 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd7-2",
          keyword: "Thành viên bù trừ trực tiếp 1.000 / 250 tỷ – thành viên bù trừ chung 7.000 / 900 tỷ",
          tip: "Thành viên bù trừ trực tiếp: vốn điều lệ, vốn chủ sở hữu tối thiểu 1.000 tỷ đồng nếu là ngân hàng thương mại, chi nhánh ngân hàng nước ngoài; 250 tỷ đồng nếu là công ty chứng khoán. Thành viên bù trừ chung: 7.000 tỷ đồng (ngân hàng) hoặc 900 tỷ đồng (công ty chứng khoán).",
          ref: "slide 10, 12, 19–24 (bản 2024) · Điều 151 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd7-3",
          keyword: "Một nhà đầu tư – một tài khoản lưu ký tại mỗi thành viên lưu ký",
          tip: "Tại mỗi thành viên lưu ký, nhà đầu tư mở một tài khoản lưu ký chứng khoán, trừ trường hợp luật định riêng: công ty chứng khoán nước ngoài được mở 2 tài khoản tách biệt (cho chính mình và cho khách hàng); doanh nghiệp bảo hiểm mở 2 tài khoản theo nguồn vốn.",
          ref: "slide 27–30, 65–68 (bản 09.2025) · Điều 14 Thông tư 119/2020/TT-BTC"
        },
        {
          id: "tip-cd7-4",
          keyword: "Thanh toán T+2 cổ phiếu, chứng chỉ quỹ – T+1 trái phiếu doanh nghiệp niêm yết",
          tip: "Ngày thanh toán của giao dịch cổ phiếu, chứng chỉ quỹ là T+2; trái phiếu doanh nghiệp niêm yết hiện hành là T+1. Tiền và chứng khoán về tài khoản nhà đầu tư vào đúng ngày thanh toán — nhớ \"cổ phiếu chờ 2 ngày, trái phiếu 1 ngày\".",
          ref: "slide 83, 84 (bản 09.2025) · Thông tư 145/2026/TT-BTC và quy chế nghiệp vụ của Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam"
        },
        {
          id: "tip-cd7-5",
          keyword: "Hai mốc giờ: 10 giờ 45 ngày T+2 tiền đủ – 14 giờ 45 ngày T+1 vay chứng khoán xong",
          tip: "Thành viên lưu ký phải có đủ tiền chậm nhất 10 giờ 45 ngày thanh toán T+2; nếu thiếu chứng khoan thì phải đi vay và vay xong chậm nhất 14 giờ 45 ngày T+1 — không kịp thì giao dịch bị lùi thanh toán tối đa 3 ngày giao dịch.",
          ref: "slide 83, 84 (bản 09.2025) · Điều 28 Thông tư 145/2026/TT-BTC"
        },
        {
          id: "tip-cd7-6",
          keyword: "Quỹ hỗ trợ thanh toán đóng góp lũy kế tối đa 15–20 tỷ đồng",
          tip: "Trước đối tác bù trừ trung tâm, quỹ hỗ trợ thanh toán do thành viên lưu ký đóng góp: mức cố định ban đầu 120 triệu đồng; hằng năm 0,01% tổng giá trị giao dịch được thanh toán (không tính tự doanh), tối đa 2,5 tỷ đồng/năm; mức lũy kế tối đa 15 tỷ đồng với thành viên lưu ký là ngân hàng hoặc công ty chứng khoán chỉ có nghiệp vụ môi giới, 20 tỷ đồng với công ty chứng khoán có nghiệp vụ môi giới và tự doanh.",
          ref: "slide 32–34 (bản rà soát Thông tư 145) · Điều 35 Thông tư 119/2020/TT-BTC"
        }
      ]
    },
    {
      id: "cd8",
      title: "CD8 · Công bố thông tin trên thị trường chứng khoán",
      items: [
        {
          id: "tip-cd8-1",
          keyword: "Bộ bốn thời hạn công bố định kỳ: 90 – 110 – 21 – 45 ngày",
          tip: "Báo cáo tài chính năm chậm nhất 90 ngày kể từ kết thúc năm tài chính (quy định gia hạn đã bỏ); báo cáo thường niên chậm nhất 20 ngày sau ngày công bố báo cáo tài chính năm nhưng không quá 110 ngày; tài liệu họp Đại hội đồng cổ đông thường niên tối thiểu 21 ngày trước ngày khai mạc; báo cáo tài chính bán niên không quá 45 ngày (tổ chức niêm yết, công ty đại chúng quy mô lớn).",
          ref: "slide 18, 19, 28, 29 · Thông tư 96/2020/TT-BTC"
        },
        {
          id: "tip-cd8-2",
          keyword: "Thời hạn 24 giờ: bất thường và theo yêu cầu",
          tip: "Sự kiện bất thường trong danh mục phải công bố trong 24 giờ kể từ khi xảy ra; thông tin theo yêu cầu của Ủy ban Chứng khoán Nhà nước, Sở giao dịch chứng khoán cũng trong 24 giờ kể từ khi nhận yêu cầu.",
          ref: "slide 22–27 · khoản 1 Điều 11 và quy định công bố theo yêu cầu Thông tư 96/2020/TT-BTC"
        },
        {
          id: "tip-cd8-3",
          keyword: "Cổ đông lớn từ 5% – thay đổi qua ngưỡng 1% báo cáo 5 ngày làm việc",
          tip: "Cổ đông lớn là cổ đông sở hữu từ 5% số cổ phiếu có quyền biểu quyết trở lên. Khi trở thành, không còn là cổ đông lớn hoặc thay đổi qua các ngưỡng 1%: công bố thông tin và báo cáo trong 5 ngày làm việc kể từ ngày có sự thay đổi.",
          ref: "slide 36, 37 · khoản 18 Điều 4 Luật Chứng khoán 2019 · Thông tư 96/2020/TT-BTC"
        },
        {
          id: "tip-cd8-4",
          keyword: "Người nội bộ: báo trước 3 ngày làm việc – kết quả 5 ngày làm việc",
          tip: "Người nội bộ, người có liên quan dự kiến giao dịch trong ngày từ 50 triệu đồng trở lên (hoặc trong tháng từ 200 triệu đồng trở lên): công bố trước tối thiểu 3 ngày làm việc; sau đó công bố kết quả trong 5 ngày làm việc kể từ ngày hoàn tất giao dịch.",
          ref: "slide 39–42 · Thông tư 96/2020/TT-BTC"
        },
        {
          id: "tip-cd8-5",
          keyword: "Ngưỡng sự kiện 15% và 10% tổng tài sản",
          tip: "Công ty đại chúng: mua, bán tài sản hoặc giao dịch lớn hơn 15% tổng tài sản là sự kiện bất thường. Tổ chức niêm yết, công ty đại chúng quy mô lớn: ngưỡng hạ xuống 10% trở lên. Mua lại cổ phiếu làm giảm tài sản trên 10% thì trong 15 ngày phải thông báo chủ nợ và công bố.",
          ref: "slide 24–26, 31, 32, 17, 20, 21 · Thông tư 96/2020/TT-BTC"
        },
        {
          id: "tip-cd8-6",
          keyword: "Công ty đại chúng quy mô lớn: vốn góp từ 120 tỷ đồng",
          tip: "Bắt đầu nghĩa vụ công bố như tổ chức niêm yết kể từ thời điểm có vốn góp của chủ sở hữu từ 120 tỷ đồng trở lên tại báo cáo tài chính năm gần nhất đã kiểm toán.",
          ref: "slide 28–33 · Thông tư 96/2020/TT-BTC"
        }
      ]
    },
    {
      id: "cd9",
      title: "CD9 · Giám sát, thanh tra và xử lý vi phạm",
      items: [
        {
          id: "tip-cd9-1",
          keyword: "Giám sát thị trường ba cấp từ năm 2021",
          tip: "Trước năm 2021: giám sát hai cấp (Ủy ban Chứng khoán Nhà nước; Sở giao dịch chứng khoán và Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam), theo chế độ hậu kiểm. Từ Luật Chứng khoán 2019: giám sát ba cấp — (1) Ủy ban Chứng khoán Nhà nước; (2) Sở giao dịch chứng khoán và Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam; (3) công ty chứng khoán.",
          ref: "slide 19, 20 (bản 05.2026) · Điều 9, Điều 46, Điều 55, Điều 89, Điều 116 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd9-2",
          keyword: "Mức phạt tối đa Điều 132: 10 lần khoản thu và 3 tỷ đồng",
          tip: "Thao túng thị trường, sử dụng thông tin nội bộ: phạt tối đa 10 lần khoản thu trái pháp luật đối với tổ chức, 5 lần đối với cá nhân. Hành vi vi phạm khác: tối đa 3 tỷ đồng đối với tổ chức, 1,5 tỷ đồng đối với cá nhân.",
          ref: "slide 53, 57 (bản 05.2026) · Điều 132 Luật Chứng khoán 2019 · Điều 42 Nghị định 156/2020/NĐ-CP"
        },
        {
          id: "tip-cd9-3",
          keyword: "Thời hiệu xử phạt 2 năm – thời hạn truy cứu trách nhiệm hình sự 10 năm",
          tip: "Vi phạm hành chính về chứng khoán có thời hiệu xử phạt 2 năm kể từ ngày thực hiện hành vi (đang thực hiện thì tính từ ngày chấm dứt); tội phạm về chứng khoán có thời hạn truy cứu trách nhiệm hình sự 10 năm — cặp số 2 và 10 dễ bẫy nhau.",
          ref: "slide 46, 53 (bản 05.2026) · Điều 6 Luật Xử lý vi phạm hành chính · Điều 132 Luật Chứng khoán 2019 · Điều 27 Bộ luật Hình sự 2015"
        },
        {
          id: "tip-cd9-4",
          keyword: "Bốn tội danh Điều 209–212 Bộ luật Hình sự",
          tip: "Điều 209: tội cố ý công bố thông tin sai lệch hoặc che giấu thông tin trong hoạt động chứng khoán; Điều 210: tội sử dụng thông tin nội bộ để mua bán chứng khoán; Điều 211: tội thao túng thị trường chứng khoán; Điều 212: tội làm giả tài liệu trong hồ sơ chào bán, niêm yết chứng khoán. Cá nhân tù có thời hạn tối đa 7 năm (riêng Điều 209 là 5 năm); pháp nhân thương mại phạt tiền tối đa 10 tỷ đồng (Điều 210, Điều 211), riêng Điều 209 tối đa 5 tỷ đồng.",
          ref: "slide 17–21 (bản 2022) · Điều 209, Điều 210, Điều 211, Điều 212; Điều 27 Bộ luật Hình sự 2015"
        },
        {
          id: "tip-cd9-5",
          keyword: "Thẩm quyền xử phạt mới: Chánh Thanh tra 2,4 tỷ – Trưởng đoàn thanh tra 1,5 tỷ",
          tip: "Theo Nghị định 306/2025/NĐ-CP: Chánh Thanh tra Chứng khoán Nhà nước, Giám đốc Sở Tài chính, Trưởng đoàn kiểm tra phạt tối đa 2,4 tỷ đồng (tổ chức) / 1,2 tỷ đồng (cá nhân); Trưởng đoàn thanh tra tối đa 1,5 tỷ đồng / 750 triệu đồng; Chủ tịch Ủy ban Chứng khoán Nhà nước và Chủ tịch Ủy ban nhân dân cấp tỉnh phạt đến mức tối đa của lĩnh vực.",
          ref: "slide 54–56 · Điều 4, Điều 47 Nghị định 156/2020/NĐ-CP (sửa đổi bởi Nghị định 128/2021/NĐ-CP, Nghị định 306/2025/NĐ-CP)"
        },
        {
          id: "tip-cd9-6",
          keyword: "Hình thức bổ sung và biện pháp khắc phục: đình chỉ 1 đến 24 tháng",
          tip: "Đình chỉ hoạt động giao dịch chứng khoán, hoạt động kinh doanh dịch vụ chứng khoán, chào mua công khai có thời hạn từ 1 tháng đến 24 tháng; tước quyền sử dụng giấy chứng nhận đăng ký hoạt động văn phòng đại diện, chứng chỉ hành nghề chứng khoán cũng từ 1 đến 24 tháng.",
          ref: "slide 50–52 (bản 05.2026) · Nghị định 156/2020/NĐ-CP (sửa đổi theo Nghị định 128/2021/NĐ-CP, Nghị định 306/2025/NĐ-CP)"
        }
      ]
    },
    {
      id: "cd10",
      title: "CD10 · Tranh chấp và bồi thường thiệt hại",
      items: [
        {
          id: "tip-cd10-1",
          keyword: "Bốn cơ chế giải quyết tranh chấp: thương lượng – hòa giải – trọng tài – tòa án",
          tip: "Quyền, lợi ích hợp pháp bị xâm phạm hoặc phát sinh tranh chấp trong hoạt động chứng khoán được giải quyết bằng thương lượng, hòa giải, trọng tài hoặc tòa án — đúng bốn con đường tại khoản 1 Điều 133.",
          ref: "slide 25, 26, 58 · khoản 1 Điều 133 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd10-2",
          keyword: "Bộ ba Điều 584 – 585 – 589 Bộ luật Dân sự",
          tip: "Điều 584: căn cứ phát sinh trách nhiệm bồi thường (hành vi trái pháp luật, thiệt hại thực tế, mối quan hệ nhân quả). Điều 585: nguyên tắc bồi thường toàn bộ và kịp thời. Điều 589: thiệt hại do xâm phạm tài sản gồm tài sản bị mất, bị hủy hoại, lợi ích gắn liền với việc sử dụng tài sản, chi phí ngăn chặn, hạn chế thiệt hại.",
          ref: "slide 23, 32 (bản 2022) · Điều 584, Điều 585, Điều 589 Bộ luật Dân sự 2015 · khoản 2 Điều 133 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd10-3",
          keyword: "Khiếu nại hành chính: thời hiệu 90 ngày – giải quyết lần đầu 30 ngày",
          tip: "Thời hiệu khiếu nại 90 ngày kể từ ngày nhận được hoặc biết được quyết định hành chính, hành vi hành chính. Thụ lý trong 7 ngày làm việc (Luật 136/2025/QH15 thay mốc 10 ngày); giải quyết lần đầu không quá 30 ngày, phức tạp 45 ngày; khiếu nại lần hai trong 30 ngày (vùng sâu, vùng xa 45 ngày).",
          ref: "slide 62, 63, 66–69 · Điều 9, Điều 27–42 Luật Khiếu nại 2011 (sửa đổi bởi Luật 136/2025/QH15)"
        },
        {
          id: "tip-cd10-4",
          keyword: "Tố cáo: giải quyết 30 ngày, mỗi lần gia hạn thêm 30 ngày",
          tip: "Tổng thời hạn giải quyết tố cáo không quá 30 ngày kể từ ngày thụ lý; vụ việc phức tạp gia hạn một lần không quá 30 ngày; đặc biệt phức tạp gia hạn hai lần, mỗi lần không quá 30 ngày. Thông báo việc thụ lý cho người tố cáo trong 5 ngày làm việc.",
          ref: "slide 66, 67 (bản 05.2026) · Điều 29, Điều 30, Điều 42, Điều 43 Luật Tố cáo 2018"
        },
        {
          id: "tip-cd10-5",
          keyword: "Hết khiếu nại lần hai chưa thỏa đáng thì khởi kiện ra Tòa án",
          tip: "Hết thời hạn giải quyết lần một, lần hai mà khiếu nại không được giải quyết hoặc không đồng ý với quyết định giải quyết thì có quyền khởi kiện vụ án hành chính tại Tòa án theo pháp luật về tố tụng hành chính.",
          ref: "slide 66–69 (bản 10.2026) · Điều 42 Luật Khiếu nại 2011"
        },
        {
          id: "tip-cd10-6",
          keyword: "Khiếu nại của khách hàng công ty chứng khoán: tổ chức tự giải quyết",
          tip: "Đây là khiếu nại của khách hàng do chính tổ chức kinh doanh chứng khoán giải quyết, không phải khiếu nại hành chính: công ty chứng khoán phải có bộ phận chuyên trách tiếp nhận, giải quyết; với công ty quản lý quỹ, tranh chấp trước hết qua thương lượng, hòa giải, không thỏa thuận thì đưa ra tòa án hoặc tổ chức có thẩm quyền.",
          ref: "slide 68, 69 (bản 05.2026) · khoản 11 Điều 4, khoản 6 Điều 14 Thông tư 121/2020/TT-BTC · Điều 97 Thông tư 99/2020/TT-BTC"
        }
      ]
    }
  ],
  numbers: [
    { id: "num-1", value: "30 tỷ đồng (vốn góp và vốn chủ sở hữu)", label: "Công ty đại chúng: vốn điều lệ đã góp từ 30 tỷ đồng trở lên và vốn chủ sở hữu từ 30 tỷ đồng trở lên, kèm tối thiểu 10% cổ phiếu cho từ 100 nhà đầu tư không phải cổ đông lớn", ref: "CD1, CD2 · điểm a khoản 1 Điều 32 Luật Chứng khoán 2019" },
    { id: "num-2", value: "100 nhà đầu tư", label: "Ngưỡng chào bán ra công chúng, không kể nhà đầu tư chứng khoán chuyên nghiệp", ref: "CD1, CD4 · khoản 19 Điều 4 Luật Chứng khoán 2019" },
    { id: "num-3", value: "5%", label: "Cổ đông lớn: sở hữu từ 5% số cổ phiếu có quyền biểu quyết trở lên; thay đổi qua ngưỡng 1% báo cáo trong 5 ngày làm việc", ref: "CD1, CD8 · khoản 18 Điều 4 Luật Chứng khoán 2019 · Thông tư 96/2020/TT-BTC" },
    { id: "num-4", value: "24 giờ", label: "Thời hạn công bố thông tin bất thường của công ty đại chúng, kể từ khi xảy ra sự kiện", ref: "CD1, CD8 · khoản 1 Điều 11 Thông tư 96/2020/TT-BTC" },
    { id: "num-5", value: "30 ngày", label: "Công ty đại chúng đăng ký giao dịch cổ phiếu sau khi hoàn tất đăng ký công ty đại chúng", ref: "CD2 · điểm d khoản 1 Điều 34 Luật Chứng khoán 2019" },
    { id: "num-6", value: "1 năm", label: "Không đăng ký lưu ký, không niêm yết hoặc đăng ký giao dịch trong 1 năm thì bị hủy tư cách công ty đại chúng", ref: "CD2 · điểm d khoản 1 Điều 38 Luật Chứng khoán 2019" },
    { id: "num-7", value: "2 năm liên tục", label: "Không công bố báo cáo tài chính năm đã kiểm toán (hoặc nghị quyết Đại hội đồng cổ đông thường niên) thì bị hủy tư cách công ty đại chúng", ref: "CD2 · điểm b, c khoản 1 Điều 38 Luật Chứng khoán 2019" },
    { id: "num-8", value: "20%", label: "Mô hình 2: tối thiểu 20% thành viên Hội đồng quản trị là thành viên độc lập, thay Ban kiểm soát bằng Ủy ban kiểm toán", ref: "CD2 · khoản 1 Điều 137 Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC" },
    { id: "num-9", value: "35% tổng tài sản", label: "Giao dịch từ 35% tổng giá trị tài sản trở lên với thành viên Hội đồng quản trị, Ban kiểm soát, Giám đốc, Tổng giám đốc, người quản lý khác, cổ đông trên 10% và người có liên quan: Đại hội đồng cổ đông chấp thuận; dưới 35% do Hội đồng quản trị chấp thuận", ref: "CD2 · Luật Doanh nghiệp 2020 · Thông tư 116/2020/TT-BTC" },
    { id: "num-10", value: "25 – 50 – 165 – 10 tỷ đồng", label: "Vốn điều lệ tối thiểu của công ty chứng khoán: môi giới, tự doanh, bảo lãnh phát hành, tư vấn đầu tư; nhiều nghiệp vụ thì cộng dồn", ref: "CD3 · khoản 1 Điều 74 Luật Chứng khoán 2019 · Điều 175 Nghị định 155/2020/NĐ-CP" },
    { id: "num-11", value: "180%", label: "Tỷ lệ vốn khả dụng tối thiểu của công ty chứng khoán; cảnh báo từ 150%, kiểm soát từ 120%, kiểm soát đặc biệt dưới 120%", ref: "CD3 · Điều 92 Luật Chứng khoán 2019 · Thông tư 91/2020/TT-BTC" },
    { id: "num-12", value: "100% vốn chủ và 15 lần vốn điều lệ", label: "Tổng giá trị hợp đồng bảo lãnh phát hành không vượt quá 100% vốn chủ sở hữu và 15 lần vốn điều lệ", ref: "CD3 · khoản 3 Điều 72 Luật Chứng khoán 2019" },
    { id: "num-13", value: "5/3", label: "Tỷ lệ nợ trên vốn chủ sở hữu tối đa của công ty chứng khoán (không tính một số quỹ, tiền gửi khách hàng)", ref: "CD3 · khoản 6 Điều 91 Luật Chứng khoán 2019" },
    { id: "num-14", value: "01 chi nhánh", label: "Số chi nhánh công ty chứng khoán nước ngoài được lập tại Việt Nam; vốn cấp tối thiểu 120 tỷ đồng", ref: "CD3 · khoản 3 Điều 76 Luật Chứng khoán 2019" },
    { id: "num-15", value: "2 năm – 1 năm", label: "Chào bán lần đầu ra công chúng cần 2 năm liên tục có lãi; chào bán thêm chỉ cần năm liền trước có lãi", ref: "CD4 · khoản 1, khoản 2 Điều 15 Luật Chứng khoán 2019" },
    { id: "num-16", value: "15% và 100 nhà đầu tư", label: "Chào bán lần đầu bán tối thiểu 15% cổ phiếu cho từ 100 nhà đầu tư không phải cổ đông lớn; vốn từ 1.000 tỷ đồng thì 10%", ref: "CD4 · khoản 1 Điều 15 Luật Chứng khoán 2019" },
    { id: "num-17", value: "60 ngày", label: "Đình chỉ đợt chào bán ra công chúng tối đa 60 ngày; quá hạn không khắc phục thì hủy bỏ đợt chào bán", ref: "CD4 · Điều 27, Điều 28 Luật Chứng khoán 2019" },
    { id: "num-18", value: "25% và 35–45–55–65–75%", label: "Ngưỡng chào mua công khai; đang nắm từ 25% mua thêm đạt các mức 35%, 45%, 55%, 65%, 75% phải chào mua; nắm từ 80% sau chào mua toàn bộ phải mua nốt trong 30 ngày", ref: "CD4 · Điều 36 Luật Chứng khoán 2019 · Điều 54 Nghị định 155/2020/NĐ-CP" },
    { id: "num-19", value: "25 tỷ / 50 tỷ đồng", label: "Công ty quản lý quỹ vốn tối thiểu 25 tỷ đồng; chứng chỉ quỹ đăng ký chào bán, công ty đầu tư chứng khoán tối thiểu 50 tỷ đồng", ref: "CD5 · Điều 74 Luật Chứng khoán 2019 · khoản 3 Điều 175 Nghị định 155/2020/NĐ-CP" },
    { id: "num-20", value: "2 đến 99 thành viên", label: "Quỹ thành viên: từ 2 đến 99 nhà đầu tư chứng khoán chuyên nghiệp, vốn góp tối thiểu 50 tỷ đồng", ref: "CD5 · Thông tư 99/2020/TT-BTC" },
    { id: "num-21", value: "220%", label: "Tỷ lệ vốn khả dụng tối thiểu trong 12 tháng gần nhất của thành viên lập quỹ hoán đổi danh mục", ref: "CD5 · Thông tư 99/2020/TT-BTC" },
    { id: "num-22", value: "30 tỷ và 30 tỷ đồng", label: "Niêm yết: vốn điều lệ từ 30 tỷ đồng và giá trị vốn hóa tối thiểu 30 tỷ đồng; sinh lời trên vốn chủ sở hữu năm liền trước tối thiểu 5%, 2 năm liền trước có lãi", ref: "CD6 · điểm a, b, c khoản 1 Điều 109 Nghị định 155/2020/NĐ-CP" },
    { id: "num-23", value: "30 ngày / 90 ngày", label: "Sở giao dịch chấp thuận niêm yết trong 30 ngày; phải đưa vào giao dịch trong 90 ngày kể từ ngày được chấp thuận", ref: "CD6 · khoản 1, khoản 2 Điều 111 Nghị định 155/2020/NĐ-CP" },
    { id: "num-24", value: "12 tháng", label: "Cổ phiếu không có giao dịch trong 12 tháng thì bị hủy niêm yết bắt buộc", ref: "CD6 · điểm d khoản 1 Điều 120 Nghị định 155/2020/NĐ-CP" },
    { id: "num-25", value: "2 năm", label: "Hủy niêm yết tự nguyện chỉ sau tối thiểu 2 năm kể từ ngày được chấp thuận; đăng ký niêm yết lại sau 2 năm giao dịch trên hệ thống giao dịch cho chứng khoán chưa niêm yết (Upcom)", ref: "CD6 · khoản 1 Điều 121; khoản 1 Điều 122 Nghị định 155/2020/NĐ-CP" },
    { id: "num-26", value: "5 ngày làm việc", label: "Cấm bán khống có bảo đảm và giao dịch trong ngày trong khoảng 5 ngày làm việc trước ngày đăng ký cuối cùng thực hiện quyền", ref: "CD6 · Điều 10, Điều 11 Thông tư 120/2020/TT-BTC" },
    { id: "num-27", value: "1.000 / 250 – 7.000 / 900 tỷ đồng", label: "Vốn tối thiểu của thành viên bù trừ trực tiếp (ngân hàng / công ty chứng khoán) và thành viên bù trừ chung", ref: "CD7 · Điều 151 Nghị định 155/2020/NĐ-CP" },
    { id: "num-28", value: "T+2 / T+1", label: "Thanh toán cổ phiếu, chứng chỉ quỹ ngày T+2; trái phiếu doanh nghiệp niêm yết ngày T+1", ref: "CD7 · Thông tư 145/2026/TT-BTC và quy chế nghiệp vụ của Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam" },
    { id: "num-29", value: "90 – 110 – 21 – 45 ngày", label: "Công bố định kỳ: báo cáo tài chính năm 90 ngày; báo cáo thường niên không quá 110 ngày; tài liệu Đại hội đồng cổ đông trước 21 ngày; báo cáo bán niên 45 ngày", ref: "CD8 · Thông tư 96/2020/TT-BTC" },
    { id: "num-30", value: "3 – 5 ngày làm việc", label: "Người nội bộ, người có liên quan báo trước tối thiểu 3 ngày làm việc; công bố kết quả trong 5 ngày làm việc (ngưỡng 50 triệu đồng/ngày, 200 triệu đồng/tháng)", ref: "CD8 · Thông tư 96/2020/TT-BTC" },
    { id: "num-31", value: "120 tỷ đồng", label: "Vốn góp của chủ sở hữu từ 120 tỷ đồng trở lên khiến công ty đại chúng thành công ty đại chúng quy mô lớn", ref: "CD8 · Thông tư 96/2020/TT-BTC" },
    { id: "num-32", value: "10 lần – 3 tỷ đồng", label: "Mức phạt tối đa: thao túng, sử dụng thông tin nội bộ 10 lần khoản thu trái pháp luật (cá nhân 5 lần); hành vi khác 3 tỷ đồng tổ chức, 1,5 tỷ đồng cá nhân", ref: "CD9 · Điều 132 Luật Chứng khoán 2019" },
    { id: "num-33", value: "2 năm – 10 năm", label: "Thời hiệu xử phạt vi phạm hành chính 2 năm; thời hạn truy cứu trách nhiệm hình sự về tội chứng khoán 10 năm", ref: "CD9 · Điều 6 Luật Xử lý vi phạm hành chính · Điều 27 Bộ luật Hình sự 2015" },
    { id: "num-34", value: "1 đến 24 tháng", label: "Đình chỉ hoạt động giao dịch, kinh doanh dịch vụ chứng khoán, chào mua công khai; tước chứng chỉ hành nghề có thời hạn", ref: "CD9 · Nghị định 156/2020/NĐ-CP" },
    { id: "num-35", value: "2,4 tỷ / 1,5 tỷ đồng", label: "Chánh Thanh tra Chứng khoán Nhà nước, Giám đốc Sở Tài chính phạt tối đa 2,4 tỷ đồng (tổ chức); Trưởng đoàn thanh tra 1,5 tỷ đồng", ref: "CD9 · Điều 47 Nghị định 156/2020/NĐ-CP, sửa đổi bởi Nghị định 306/2025/NĐ-CP" },
    { id: "num-36", value: "90 ngày", label: "Thời hiệu khiếu nại hành chính, kể từ ngày nhận được hoặc biết được quyết định hành chính, hành vi hành chính", ref: "CD10 · Điều 9 Luật Khiếu nại 2011" },
    { id: "num-37", value: "30 ngày (+45)", label: "Giải quyết khiếu nại lần đầu không quá 30 ngày, phức tạp 45 ngày; giải quyết tố cáo 30 ngày, mỗi lần gia hạn thêm không quá 30 ngày", ref: "CD10 · Điều 30 Luật Khiếu nại 2011 · Điều 30 Luật Tố cáo 2018" },
  ]
};
