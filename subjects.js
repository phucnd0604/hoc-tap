// Danh sách môn học hiển thị trong dropdown ở flashcards.html.
// Thêm môn mới: tạo folder (vd "TTTT/"), thêm file TTTT/cards.js theo khuôn LUT/cards.js,
// rồi thêm một dòng { id, name, src } vào mảng dưới đây (src tính từ folder gốc này).
// Môn có chế độ Ngắn (bản rút gọn): thêm trường short: { id, src } trỏ tới dữ liệu rút gọn.
window.SUBJECTS = [
  { id: "luat-ck", name: "Luật Chứng khoán & TTCK", src: "LUT/cards.js",
    short: { id: "luat-ck-rut-gon", src: "LUT/cards-rut-gon.js" },
    tips: { src: "LUT/tips.js" } }
];
