// =====================================================================
//  CHỈ CẦN SỬA FILE NÀY để đổi nội dung trang. Lưu lại rồi tải lại trang.
//  Các mục có chữ "THAY" là thông tin giữ chỗ, hãy thay bằng thông tin thật của bạn.
// =====================================================================
window.PROFILE = {
  // ---- Thông tin chung ----
  name: "Hùng",
  badge: "Đang tìm cơ hội việc làm",          // dòng nhỏ có chấm xanh nhấp nháy; để "" nếu không muốn hiện
  // Các dòng tự gõ ở đầu trang (có thể thêm/bớt)
  roles: ["Lập trình ứng dụng với Rust & Tauri", "Tự động hoá quy trình làm video", "Thích làm công cụ cho người khác dùng"],
  lead: "Mình thích biến những việc lặp đi lặp lại thành công cụ chạy được: từ ứng dụng điều khiển điện thoại trên máy tính đến dây chuyền tự động làm video.",

  // ---- Con số nổi bật (số có thể tự chạy lên; suffix là ký tự đi kèm) ----
  stats: [
    { value: 2, suffix: "", label: "dự án chính" },
    { value: 3, suffix: "", label: "ngôn ngữ: Rust, JavaScript, Python" },
    { value: 3, suffix: "", label: "hệ điều hành mục tiêu" }
  ],

  // ---- Giới thiệu ----
  // BẢN NHÁP do Claude viết từ những gì bạn đã làm, hãy sửa lại cho đúng giọng của bạn.
  about: "Mình là Hùng, sống ở Thành phố Hồ Chí Minh. Mình thích tự tay làm ra những công cụ dùng được thật: từ ứng dụng điều khiển điện thoại Android trên máy tính đến dây chuyền tự động làm video. Mình học bằng cách làm, thử trên thiết bị thật và sửa cho đến khi nó chạy đúng.",
  facts: [
    { k: "Đang quan tâm", v: "Ứng dụng desktop, tự động hoá, xử lý video" },
    { k: "Cách làm việc", v: "Làm cùng trợ lý AI để đi nhanh hơn, tự kiểm tra và chịu trách nhiệm với từng phần" },
    { k: "Ngôn ngữ", v: "Tiếng Việt" },
    { k: "Địa điểm", v: "Thành Phố Hồ Chí Minh" }
  ],

  // ---- Dự án (accent là màu của thẻ) ----
  projects: [
    {
      title: "UltraSrc",
      accent: "#0ea5b7",
      icon: "phone",
      desc: "Ứng dụng chiếu màn hình điện thoại Android lên máy tính, nhẹ và nhiều tuỳ chỉnh. Có chế độ chơi game bằng chuột và bàn phím: tự viết bộ điều khiển nói chuyện với scrcpy-server để biến phím, chuột thành cảm ứng đa điểm.",
      tags: ["Rust", "Tauri 2", "JavaScript", "scrcpy", "Windows · macOS · Linux"],
      links: [{ label: "Mã nguồn", url: "" }, { label: "Tải về", url: "" }]
    },
    {
      title: "Dây chuyền làm video tự động",
      accent: "#ec4899",
      icon: "film",
      desc: "Từ tên một sản phẩm đến video dọc hoàn chỉnh: viết kịch bản, tạo giọng đọc, dựng hiệu ứng, trộn âm thanh và kiểm tra quy tắc nền tảng trước khi xuất.",
      tags: ["Python", "FFmpeg", "Tự động hoá", "Xử lý âm thanh"],
      links: [{ label: "Xem demo", url: "" }]
    }
  ],

  // ---- Kỹ năng ----
  skills: [
    { group: "Lập trình", items: ["Rust", "Tauri", "JavaScript", "HTML / CSS", "Python"] },
    { group: "Công cụ", items: ["Git & GitHub", "FFmpeg", "ADB / scrcpy", "GitHub Actions"] },
    { group: "Điểm mạnh", items: ["Tự học nhanh", "Làm ra sản phẩm chạy được", "Kiểm tra bằng thử nghiệm thật", "Giải thích rõ ràng"] }
  ],

  // ---- Liên hệ (để url rỗng thì mục đó sẽ không hiện) ----
  contactText: "Bạn có việc, dự án hay chỉ muốn trao đổi? Cứ nhắn cho mình.",
  contacts: [
    { label: "GitHub", value: "github.com/13t6", url: "https://github.com/13t6", icon: "github" },
    { label: "Email", value: "hnffcocga@gmail.com", url: "mailto:hnffcocga@gmail.com", icon: "mail" },
    { label: "Zalo / Facebook", value: "SĐT:0382123772", url: "", icon: "chat" }
  ],

  footer: "Làm bằng HTML, CSS và JavaScript thuần."
};
