window.PROFILE = {
  name: "Hùng",
  badge: "Nhận làm web theo yêu cầu",
  roles: ["Làm web và ứng dụng", "Tự động hoá việc lặp lại"],
  lead: "Nhận làm web giới thiệu, web quà tặng, thiệp tặng người thân. Có sẵn mẫu để chọn, hoặc nhắn mình làm riêng cho bạn.",

  stats: [
    { value: 3, suffix: "", label: "dự án" },
    { value: 2, suffix: "", label: "mẫu quà tặng" }
  ],

  about: "Mình là Hùng, ở TP. Hồ Chí Minh. Mình thích tự làm ra những thứ dùng được thật, thử trên thiết bị thật rồi sửa cho đến khi chạy đúng.",
  facts: [
    { k: "Làm gì", v: "Web, ứng dụng, tự động hoá" },
    { k: "Ở", v: "TP. Hồ Chí Minh" }
  ],

  projects: [
    {
      title: "UltraSrc",
      accent: "#c9a45c",
      icon: "phone",
      desc: "Chiếu màn hình điện thoại Android lên máy tính, có chế độ chơi game bằng chuột và bàn phím.",
      tags: ["Rust", "Tauri 2", "JavaScript", "scrcpy", "Windows · macOS · Linux"],
      links: [{ label: "Mã nguồn", url: "" }, { label: "Tải về", url: "" }]
    },
    {
      title: "Dây chuyền làm video tự động",
      accent: "#9b3d4a",
      icon: "film",
      desc: "Từ tên sản phẩm đến video dọc hoàn chỉnh, làm tự động.",
      tags: ["Python", "FFmpeg", "Tự động hoá", "Xử lý âm thanh"],
      links: [{ label: "Xem demo", url: "" }]
    },
    {
      title: "Vire",
      accent: "#3f8f7a",
      icon: "laptop",
      desc: "Ứng dụng làm đẹp giao diện Windows, viết bằng Rust.",
      tags: ["Rust", "Windows", "Tuỳ biến giao diện"],
      repo: "https://github.com/13t6/Vire",
      links: [
        { label: "Mã nguồn trên GitHub", url: "https://github.com/13t6/Vire" },
        { label: "Tải về", url: "https://github.com/13t6/Vire/releases/latest" }
      ]
    }
  ],

  // Web trang trí miễn phí (tab "Quà tặng"). Thêm mẫu mới: chép nguyên một khối { ... } rồi sửa.
  giftsIntro: "Xem thử, tải về, sửa chữ rồi đem tặng. Muốn làm riêng thì nhắn mình, mình nhận làm web hộ.",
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
    },
    {
      title: "Bánh Sinh Nhật Neon",
      desc: "Hàng nghìn hạt sáng xoáy thành cơn lốc rồi ghép lại thành chiếc bánh kem neon ba tầng và con số tuổi, nến tự thắp lửa, kèm tấm thiệp lời chúc và nhạc hộp “Happy Birthday” có sẵn. Chạm vào nến hoặc thổi vào micro để tắt nến, pháo hoa và câu chúc sẽ hiện ra. Có 3 màu để chọn.",
      tags: ["Sinh nhật", "3 màu", "Thổi nến bằng micro", "Sửa chữ ở 1 file"],
      options: [
        { label: "Màu hồng", preview: "https://13t6.github.io/qua_tang/xem-truoc/banh-sinh-nhat-neon.jpg", demo: "https://13t6.github.io/qua_tang/banh-sinh-nhat-neon/" },
        { label: "Màu xanh", preview: "https://13t6.github.io/qua_tang/xem-truoc/banh-sinh-nhat-neon-xanh.jpg", demo: "https://13t6.github.io/qua_tang/banh-sinh-nhat-neon/#xanh" },
        { label: "Màu vàng", preview: "https://13t6.github.io/qua_tang/xem-truoc/banh-sinh-nhat-neon-vang.jpg", demo: "https://13t6.github.io/qua_tang/banh-sinh-nhat-neon/#vang" }
      ],
      preview: "https://13t6.github.io/qua_tang/xem-truoc/banh-sinh-nhat-neon.jpg",
      demo: "https://13t6.github.io/qua_tang/banh-sinh-nhat-neon/",
      download: "https://13t6.github.io/qua_tang/banh-sinh-nhat-neon.zip",
      source: "https://github.com/13t6/qua_tang/tree/main/banh-sinh-nhat-neon",
      guide: [
        "Bấm “Tải về”, rồi giải nén file .zip (chuột phải > Extract All).",
        "Chuột phải vào file noi-dung.js > Open with > Notepad.",
        "Chỉ sửa chữ nằm giữa hai dấu ngoặc kép, ví dụ \"GỬI: người thương của tôi\" thành \"GỬI: tên người nhận\". Dòng tuoi là số tuổi hiện trên nến (để trống \"\" thì cắm 5 cây nến thường); dòng mau chọn màu \"hong\", \"xanh\" hoặc \"vang\".",
        "Bấm Ctrl + S để lưu, rồi nhấp đúp index.html để xem thử. Bấm “Mở quà”, chờ nến sáng rồi chạm vào nến để thổi.",
        "Nén cả thư mục lại và gửi cho người nhận, dặn họ mở file index.html. Người nhận cũng tự sửa chữ được ngay trên trang bằng nút bút chì (ghi choPhepSua: false để ẩn nút này).",
        "Nhạc: trang có sẵn bài Happy Birthday kiểu hộp nhạc. Muốn dùng bài của bạn, chép file .mp3 vào cùng thư mục rồi ghi đúng tên file vào dòng nhac trong noi-dung.js.",
        "Lưu ý iPhone: iPhone không chạy được file HTML mở trực tiếp. Với người dùng iPhone, hãy đăng thư mục lên một trang web rồi gửi link https://… để họ mở bằng Safari. Thổi bằng micro cũng cần link https://. Máy yếu: thêm ?q=low vào cuối địa chỉ để chạy bản nhẹ."
      ]
    }
  ],

  skills: [
    { group: "Lập trình", items: ["Rust", "JavaScript", "HTML / CSS", "Python"] },
    { group: "Công cụ", items: ["Git & GitHub", "FFmpeg"] }
  ],

  contactText: "Muốn làm web? Nhắn cho mình.",
  contacts: [
    { label: "GitHub", value: "github.com/13t6", url: "https://github.com/13t6", icon: "github" },
    { label: "Facebook", value: "facebook.com/h13t6", url: "https://www.facebook.com/h13t6", icon: "facebook" }
  ],

  footer: "Làm bằng HTML, CSS và JavaScript thuần."
};
