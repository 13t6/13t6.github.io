window.PROFILE = {
  name: "Hùng",
  badge: "Đang tìm cơ hội việc làm",
  roles: ["Lập trình ứng dụng với Rust & Tauri", "Tự động hoá quy trình làm video", "Thích sáng tạo nhưng lười sáng tạo, thích làm nhưng lười làm, thích mọi thứ nhưng lười"],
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

  // Web trang trí miễn phí (tab "Quà tặng"). Thêm mẫu mới: chép nguyên một khối { ... } rồi sửa.
  giftsIntro: "Các trang web trang trí miễn phí: xem thử, tải về, sửa lời chúc bằng Notepad rồi đem tặng. Không cần biết code.",
  gifts: [
    {
      title: "Cây Thông Neon",
      desc: "Cây thông Giáng Sinh mọc dần từ gốc lên ngọn, dải LED xoắn chạy lên ngôi sao, cực quang và mặt nước phản chiếu, kèm tấm thiệp lời chúc. Có 2 kiểu để chọn, đổi ngay trong trang. Bấm vào hộp quà để hiện câu chúc ngẫu nhiên.",
      tags: ["Giáng Sinh", "2 kiểu", "Sửa chữ ở 1 file", "Thêm nhạc tuỳ ý"],
      options: [
        { label: "Kiểu 1 · hồng", preview: "https://13t6.github.io/qua_tang/xem-truoc/cay-thong-neon.jpg", demo: "https://13t6.github.io/qua_tang/cay-thong-neon/#1" },
        { label: "Kiểu 2 · xanh", preview: "https://13t6.github.io/qua_tang/xem-truoc/cay-thong-neon-2.jpg", demo: "https://13t6.github.io/qua_tang/cay-thong-neon/#2" }
      ],
      preview: "https://13t6.github.io/qua_tang/xem-truoc/cay-thong-neon.jpg",
      demo: "https://13t6.github.io/qua_tang/cay-thong-neon/",
      download: "https://13t6.github.io/qua_tang/cay-thong-neon.zip",
      source: "https://github.com/13t6/qua_tang/tree/main/cay-thong-neon",
      guide: [
        "Bấm “Tải về”, rồi giải nén file .zip (chuột phải > Extract All).",
        "Chuột phải vào file noi-dung.js > Open with > Notepad.",
        "Chỉ sửa chữ nằm giữa hai dấu ngoặc kép, ví dụ \"GỬI: người thương của tôi\" thành \"GỬI: tên người nhận\". Sửa một chỗ này, cả hai kiểu cây thông đều đổi theo.",
        "Bấm Ctrl + S để lưu, rồi nhấp đúp index.html để xem thử. Bấm Kiểu 1 / Kiểu 2 ở giữa phía trên để đổi kiểu.",
        "Nén cả thư mục lại và gửi cho người nhận, dặn họ mở file index.html. Muốn gửi thẳng Kiểu 2, thêm #2 vào cuối địa chỉ.",
        "Muốn có nhạc nền: chép file .mp3 vào cùng thư mục, rồi ghi đúng tên file vào dòng nhac trong noi-dung.js. Windows hay ẩn đuôi .mp3 nên dễ đổi tên nhầm thành .mp3.mp3; trang đã tự tìm cả trường hợp này.",
        "Lưu ý iPhone: iPhone không chạy được file HTML mở trực tiếp (chỉ hiện chữ trên nền trắng). Với người dùng iPhone, hãy đăng thư mục lên một trang web rồi gửi link https://… để họ mở bằng Safari."
      ]
    },
    {
      title: "The Heart of Code",
      desc: "Một chương trình nhỏ viết riêng cho người ấy: khung code Python gõ từng dòng, rồi trái tim 3D bằng hàng nghìn hạt sáng hiện dần, xoay nhẹ và đập theo nhịp. Có đồng hồ, bộ đếm ngày bên nhau và lời nhắn hiện ra ở cuối. Tự chạy nhẹ hơn trên máy yếu.",
      tags: ["Tình yêu", "Trái tim 3D", "Sửa chữ ở 1 file", "Thêm nhạc tuỳ ý"],
      preview: "https://13t6.github.io/qua_tang/xem-truoc/trai-tim-code.jpg",
      demo: "https://13t6.github.io/qua_tang/trai-tim-code/",
      download: "https://13t6.github.io/qua_tang/trai-tim-code.zip",
      source: "https://github.com/13t6/qua_tang/tree/main/trai-tim-code",
      guide: [
        "Bấm “Tải về”, rồi giải nén file .zip (chuột phải > Extract All).",
        "Chuột phải vào file noi-dung.js > Open with > Notepad.",
        "Chỉ sửa chữ nằm giữa hai dấu ngoặc kép, ví dụ \"My dearest\" thành tên người nhận, và sửa lời nhắn, ngày kỷ niệm (viết năm-tháng-ngày, ví dụ 2024-02-14).",
        "Bấm Ctrl + S để lưu, rồi nhấp đúp index.html để xem thử. Bấm “Run the program” để chạy.",
        "Người nhận cũng tự đổi được tên, lời nhắn, ngày ngay trên trang bằng nút bút chì ở góc dưới bên phải.",
        "Muốn có nhạc nền: chép file .mp3 vào cùng thư mục, rồi ghi đúng tên file vào dòng nhac trong noi-dung.js. Không có nhạc thì nút nhạc tự ẩn.",
        "Lưu ý iPhone: iPhone không chạy được file HTML mở trực tiếp. Với người dùng iPhone, hãy đăng thư mục lên một trang web rồi gửi link https://… để họ mở bằng Safari. Máy yếu: thêm ?q=low vào cuối địa chỉ để chạy bản nhẹ."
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
