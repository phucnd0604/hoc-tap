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
          tip: "Điều kiện niêm yết: vốn điều lệ đã góp từ 30 tỷ đồng trở lên và giá trị vốn hóa tối thiểu 30 tỷ đồng (phải đạt đồng thời cả đôi); tỷ lệ sinh lời trên vốn chủ sở hữu (ROE) năm liền trước tối thiểu 5%; 2 năm liền trước có lãi; tối thiểu 15% cổ phiếu do ít nhất 100 cổ đông không phải cổ đông lớn nắm giữ (vốn từ 1.000 tỷ đồng thì 10%).",
          ref: "slide 15, 16 · điểm a, b, c, d khoản 1 Điều 109 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd6-3",
          keyword: "Chấp thuận niêm yết 30 ngày – đưa vào giao dịch 90 ngày",
          tip: "Sở giao dịch chứng khoán quyết định chấp thuận niêm yết trong 30 ngày kể từ ngày nhận hồ sơ đầy đủ, hợp lệ; tổ chức đăng ký niêm yết phải đưa cổ phiếu vào giao dịch trong 90 ngày kể từ ngày được chấp thuận — quá 90 ngày là một trường hợp hủy bỏ niêm yết bắt buộc.",
          ref: "slide 17 · khoản 1, khoản 2 Điều 111; điểm đ khoản 1 Điều 120 Nghị định 155/2020/NĐ-CP"
        },
        {
          id: "tip-cd6-4",
          keyword: "Hủy niêm yết bắt buộc: 1 năm ngừng kinh doanh – 12 tháng không giao dịch – 3 năm lỗ",
          tip: "Ba mốc thời gian hay ra đề: ngừng hoặc bị ngừng hoạt động sản xuất, kinh doanh chính từ 1 năm; cổ phiếu không có giao dịch trong 12 tháng; kết quả kinh doanh thua lỗ 3 năm liên tục hoặc vốn chủ sở hữu âm — đều bị hủy niêm yết bắt buộc.",
          ref: "Nghị định 155/2020/NĐ-CP (điểm b, d, e khoản 1 Điều 120) · Điều 12 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd6-5",
          keyword: "Hủy niêm yết tự nguyện sau 2 năm; niêm yết lại sau 2 năm trên hệ thống giao dịch cho chứng khoán chưa niêm yết",
          tip: "Chỉ được hủy niêm yết tự nguyện sau tối thiểu 2 năm kể từ ngày được chấp thuận niêm yết, và phải được Đại hội đồng cổ đông thông qua (trên 50% số phiếu biểu quyết của cổ đông không phải cổ đông lớn). Cổ phiếu bị hủy niêm yết chỉ đăng ký niêm yết lại sau khi giao dịch tối thiểu 2 năm trên hệ thống giao dịch cho chứng khoán chưa niêm yết (Upcom).",
          ref: "Nghị định 155/2020/NĐ-CP (khoản 1 Điều 121; khoản 1 Điều 122) · Điều 12 Luật Chứng khoán 2019"
        },
        {
          id: "tip-cd6-6",
          keyword: "Bán khống có bảo đảm và giao dịch trong ngày: cấm 5 ngày làm việc trước ngày chốt quyền",
          tip: "Không được bán khống có bảo đảm và không thực hiện giao dịch trong ngày trong khoảng 5 ngày làm việc trước ngày đăng ký cuối cùng để thực hiện quyền cho cổ đông gắn với mã chứng khoán đó. Ghi nhớ đôi hành vi này luôn đi kèm số 5.",
          ref: "slide 20, 21 · Điều 10, Điều 11 Thông tư 120/2020/TT-BTC"
        }
      ]
    }
  ],
  numbers: []
};
