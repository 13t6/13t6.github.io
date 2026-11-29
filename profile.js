window.PROFILE = {
  name: "Hùng",
  badge: "Đang tìm cơ hội việc làm",
  roles: ["Lập trình ứng dụng với Rust & Tauri", "Tự động hoá quy trình làm video", "Thích làm công cụ cho người khác dùng"],
  lead: "Mình thích biến những việc lặp đi lặp lại thành công cụ chạy được: từ ứng dụng điều khiển điện thoại trên máy tính đến dây chuyền tự động làm video.",

  stats: [
    { value: 2, suffix: "", label: "dự án chính" },
    { value: 3, suffix: "", label: "ngôn ngữ: Rust, JavaScript, Python" },
    { value: 3, suffix: "", label: "hệ điều hành mục tiêu" }
  ],

  about: "Mình là Hùng, sống ở Thành phố Hồ Chí Minh. Mình thích tự tay làm ra những công cụ dùng được thật: từ ứng dụng điều khiển điện thoại Android trên máy tính đến dây chuyền tự động làm video. Mình học bằng cách làm, thử trên thiết bị thật và sửa cho đến khi nó chạy đúng.",
  facts: [
    { k: "Đang quan tâm", v: "Ứng dụng desktop, tự động hoá, xử lý video" },
    { k: "Ngôn ngữ", v: "Tiếng Việt" },
    { k: "Địa điểm", v: "Thành Phố Hồ Chí Minh" }
  ],

  projects: [
    {
      title: "UltraSrc",
      accent: "#c9a45c",
      icon: "phone",
      desc: "Ứng dụng chiếu màn hình điện thoại Android lên máy tính, nhẹ và nhiều tuỳ chỉnh. Có chế độ chơi game bằng chuột và bàn phím: tự viết bộ điều khiển nói chuyện với scrcpy-server để biến phím, chuột thành cảm ứng đa điểm.",
      tags: ["Rust", "Tauri 2", "JavaScript", "scrcpy", "Windows · macOS · Linux"],
      links: [{ label: "Mã nguồn", url: "" }, { label: "Tải về", url: "" }]
    },
    {
      title: "Dây chuyền làm video tự động",
      accent: "#9b3d4a",
      icon: "film",
      desc: "Từ tên một sản phẩm đến video dọc hoàn chỉnh: viết kịch bản, tạo giọng đọc, dựng hiệu ứng, trộn âm thanh và kiểm tra quy tắc nền tảng trước khi xuất.",
      tags: ["Python", "FFmpeg", "Tự động hoá", "Xử lý âm thanh"],
      links: [{ label: "Xem demo", url: "" }]
    },
    {
      title: "Vire",
      accent: "#3f8f7a",
      icon: "laptop",
      desc: "Ứng dụng tuỳ biến giao diện Windows viết bằng Rust, tích hợp nhiều tính năng giúp màn hình của bạn đẹp và tiện hơn.",
      tags: ["Rust", "Windows", "Tuỳ biến giao diện"],
      repo: "https://github.com/13t6/Vire",
      links: [
        { label: "Mã nguồn trên GitHub", url: "https://github.com/13t6/Vire" },
        { label: "Tải về", url: "https://github.com/13t6/Vire/releases/latest" }
      ]
    }
  ],

  skills: [
    { group: "Lập trình", items: ["Rust", "Tauri", "JavaScript", "HTML / CSS", "Python"] },
    { group: "Công cụ", items: ["Git & GitHub", "FFmpeg", "ADB / scrcpy", "GitHub Actions"] },
    { group: "Điểm mạnh", items: ["Tự học nhanh", "Làm ra sản phẩm chạy được", "Kiểm tra bằng thử nghiệm thật", "Giải thích rõ ràng"] }
  ],

  contactText: "Bạn có việc, dự án hay chỉ muốn trao đổi? Cứ nhắn cho mình.",
  contacts: [
    { label: "GitHub", value: "github.com/13t6", url: "https://github.com/13t6", icon: "github" },
    { label: "Facebook", value: "facebook.com/h13t6", url: "https://www.facebook.com/h13t6", icon: "facebook" }
  ],

  footer: "Làm bằng HTML, CSS và JavaScript thuần."
};
