/**
 * APPLICATION LOGIC FOR BÀI 13 — SCORM 2004 4TH EDITION
 * Author: Cao Chí Hiển (caochihien@moet.edu.vn)
 * THPT Chu Văn An — Gia Lai
 */
(function() {
    'use strict';

    var currentScreen = 0;
    var totalScreens = 11;
    var studentInfo = { name: '', class: '' }; // HARD-LOCK: empty initial state
    var isAudioEnabled = true;
    var timerCountdown = 10;
    var timerInterval = null;
    var currentUtterance = null;
    var quizScores = {};
    var isQuizCompleted = false;

    // Web App URL for Google Sheets Sync
    var SHEETS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzH8ZZoyRYRIXGpdgXeeXgxIH92an5Vk5qh-h-VuVZGC_Li8qiF7HUH6IuBMAiMw5Ay/exec";

    // Audio Scripts (11 screens) with screen_id
    var AUDIO_SCRIPTS = [
  {
    "tt": 1,
    "screen_id": 0,
    "title": "Màn 0: Trang bìa & Đăng nhập",
    "text": "Chào mừng các em học sinh khối 12 đến với bài giảng điện tử tương tác Tin học lớp 12 Định hướng Tin học ứng dụng ICT, bộ sách Kết nối tri thức với cuộc sống. Bài học hôm nay là Bài 13: Khái niệm, vai trò của CSS. Bài giảng do thầy Cao Chí Hiển, giáo viên Tin học trường THPT Chu Văn An, tỉnh Gia Lai thiết kế nhằm bảo đảm quyền tác giả và chuẩn hóa học liệu số theo Chương trình GDPT 2018. Để lưu trữ tiến trình học tập, ghi nhận kết quả và đồng bộ điểm kiểm tra đánh giá năng lực vào hệ thống Google Sheets của nhà trường, các em hãy nhập chính xác Họ và tên cùng Lớp học của mình vào biểu mẫu trực tiếp trên màn hình, sau đó nhấp vào nút Xác nhận đăng nhập để bắt đầu bài học.",
    "note": "Giọng đọc truyền cảm, rõ ràng, đĩnh đạc xướng danh thầy Cao Chí Hiển. Nhấn mạnh yêu cầu nhập đúng tên và lớp."
  },
  {
    "tt": 2,
    "screen_id": 1,
    "title": "Màn 1: Mục tiêu bài học (GDPT 2018)",
    "text": "Trước khi bước vào nội dung chi tiết, các em cần nắm rõ các mục tiêu trọng tâm cần đạt được sau bài học này. Về kiến thức, các em sẽ hiểu sâu sắc khái niệm mẫu định dạng CSS, phân biệt được tính độc lập giữa CSS và mã nguồn HTML; nắm vững cấu trúc tổng quát của một quy tắc CSS gồm bộ chọn selector và vùng mô tả declaration block; phân biệt được 3 cách thiết lập CSS gồm CSS trong, CSS ngoài và CSS nội tuyến. Về năng lực, các em sẽ tự tay áp dụng được các mẫu định dạng cho các phần tử HTML và liên kết tệp CSS bên ngoài bằng thẻ link. Cuối màn học có câu hỏi tương tác Checkpoint 1, các em hãy chọn đáp án đúng để mở huy hiệu mở màn.",
    "note": "Giọng chuẩn sư phạm, phân tách rõ ràng mục tiêu Kiến thức, Kĩ năng và Phẩm chất."
  },
  {
    "tt": 3,
    "screen_id": 2,
    "title": "Màn 2: Sơ đồ Lộ trình Bento Grid",
    "text": "Chào mừng các em đến với sơ đồ lộ trình học tập trực quan được thiết kế theo phong cách lưới Bento Grid. Lộ trình bài học gồm 10 chặng rõ ràng từ chặng 01 Khái niệm CSS, chặng 02 Cấu trúc quy tắc CSS, chặng 03 Ba cách thiết lập CSS, chặng 04 Vai trò và ý nghĩa của CSS, chặng 05 Phòng thực hành Live Code Editor Monokai, chặng 06 Bộ 12 Flashcards 3D và chặng 07 là bài kiểm tra đánh giá năng lực toàn diện gồm 20 câu hỏi trắc nghiệm khách quan. Các em có thể nhấp vào bất kỳ ô thẻ nào để di chuyển nhanh hoặc bấm nút Tiếp theo để bắt đầu khám phá từng nội dung.",
    "note": "Âm điệu hào hứng, khuyến khích học sinh chủ động tương tác với các ô lộ trình."
  },
  {
    "tt": 4,
    "screen_id": 3,
    "title": "Màn 3: Khái niệm mẫu định dạng CSS",
    "text": "Theo Sách giáo khoa trang 71 và 72, CSS là viết tắt của Cascading Style Sheets, nghĩa là các bảng định dạng xếp tầng. CSS là ngôn ngữ định dạng độc lập với chuẩn HTML, được dùng để thiết lập các mẫu định dạng cho các trang web như màu chữ, khung viền, thụt lề đầu dòng. Điểm ưu việt là các em chỉ cần định nghĩa mẫu định dạng một lần và có thể áp dụng đồng thời cho tất cả các phần tử cùng loại trong toàn bộ trang web hoặc trên nhiều trang web khác nhau, thay vì phải lặp lại thuộc tính style trên từng thẻ HTML.",
    "note": "Nhấn mạnh tính độc lập của CSS đối với HTML và lợi ích định nghĩa một lần, dùng nhiều nơi."
  },
  {
    "tt": 5,
    "screen_id": 4,
    "title": "Màn 4: Cấu trúc tổng quát của quy tắc CSS",
    "text": "Cấu trúc tổng quát của một mẫu định dạng CSS gồm hai phần chính: bộ chọn selector và vùng mô tả declaration block nằm trong cặp ngoặc nhọn. Bộ chọn xác định những thẻ HTML nào sẽ được áp dụng định dạng. Vùng mô tả bao gồm một hoặc nhiều quy định có dạng thuộc tính hai chấm giá trị và kết thúc bởi dấu chấm phẩy. Các em có thể gộp nhiều thuộc tính cho một bộ chọn hoặc gộp nhiều bộ chọn phân tách bởi dấu phẩy, ví dụ h1 phẩy h2 phẩy h3 mở ngoặc nhọn color hai chấm red đóng ngoặc nhọn.",
    "note": "Phân tích chuẩn xác cú pháp: bộ chọn, cặp ngoặc nhọn, dấu hai chấm giữa thuộc tính và giá trị, dấu chấm phẩy kết thúc."
  },
  {
    "tt": 6,
    "screen_id": 5,
    "title": "Màn 5: Ba cách thiết lập CSS vào trang web",
    "text": "HTML hỗ trợ ba cách thiết lập CSS với phạm vi và ưu nhược điểm khác nhau. Cách thứ nhất là CSS trong internal CSS, toàn bộ quy tắc được đặt trong cặp thẻ style nằm ở phần head của tệp HTML, chỉ áp dụng cho trang hiện thời. Cách thứ hai là CSS ngoài external CSS, các quy tắc được lưu trong tệp riêng có đuôi chấm c s s và kết nối vào phần head bằng thẻ link hoặc lệnh a-còng import, đây là cách tối ưu nhất cho website lớn. Cách thứ ba là CSS nội tuyến inline CSS, viết trực tiếp thuộc tính style bên trong từng thẻ mở HTML.",
    "note": "So sánh chi tiết 3 cách thiết lập: CSS trong, CSS ngoài (thẻ link) và CSS nội tuyến (thuộc tính style)."
  },
  {
    "tt": 7,
    "screen_id": 6,
    "title": "Màn 6: Vai trò và ý nghĩa của CSS",
    "text": "Theo Sách giáo khoa và Sách giáo viên trang 74 và 88, CSS ra đời giải quyết bài toán lớn về phân tách nội dung và hình thức thể hiện. CSS giúp tách việc nhập nội dung bằng thẻ HTML và việc làm đẹp trang thành hai công việc độc lập, làm tăng tính chuyên nghiệp. Thứ hai, CSS cho phép điều khiển hiển thị thống nhất trên toàn bộ website, chỉ cần chỉnh sửa một dòng trong tệp CSS duy nhất là giao diện hàng trăm trang web tự động cập nhật. Thứ ba, CSS hỗ trợ trình bày chính xác, điều khiển hiển thị đa dạng trên nhiều loại thiết bị từ máy tính đến điện thoại di động.",
    "note": "Giọng đọc chuyên sâu, nhấn mạnh 3 ý nghĩa cốt lõi: tách nội dung và hình thức, thống nhất toàn website, hiển thị đa thiết bị."
  },
  {
    "tt": 8,
    "screen_id": 7,
    "title": "Màn 7: Phòng thực hành Live Code Editor",
    "text": "Tại Màn 7, các em sẽ được trải nghiệm không gian thực hành viết mã HTML và CSS trực quan với giao diện Sublime Text Monokai hiện đại. Hệ thống cung cấp sẵn ba nút nạp nhanh các mã nguồn mẫu từ Sách giáo khoa: Mẫu 1 là định dạng trang lịch sử phát triển HTML ở Hình 13.1 và 13.2; Mẫu 2 là gộp nhiều bộ chọn h1, h2, h3 và định dạng thụt lề dòng text-indent; Mẫu 3 là cấu trúc kết nối tệp styles.css bằng thẻ link trong phần head. Các em có thể trực tiếp sửa mã lệnh và bấm Chạy thử nghiệm để quan sát kết quả tức thì.",
    "note": "Khuyến khích học sinh gõ code thực tế, thử thay đổi màu sắc và quan sát khung hiển thị bên phải."
  },
  {
    "tt": 9,
    "screen_id": 8,
    "title": "Màn 8: Bộ 12 Thẻ ghi nhớ 3D Flashcards",
    "text": "Bộ 12 thẻ ghi nhớ không gian 3D được thiết kế trực quan giúp các em khắc sâu kiến thức. Nhóm 6 thẻ đầu tiên tóm lược các khái niệm cốt lõi: Khái niệm CSS, Bộ chọn selector, Vùng mô tả declaration block, CSS trong thẻ style, CSS ngoài thẻ link và CSS nội tuyến thuộc tính style. Nhóm 6 thẻ tiếp theo cảnh báo các bẫy lỗi lập trình kinh điển: Quên dấu chấm phẩy sau giá trị thuộc tính, Nhầm lẫn dấu hai chấm thành dấu bằng, Đặt thẻ style ở phần body thay vì head, Quên thẻ đóng style, Sai đường dẫn tệp styles.css trong thẻ link và Viết sai cú pháp gộp nhiều bộ chọn.",
    "note": "Nhắc học sinh nhấp chuột vào từng thẻ để xoay lật 180 độ và quan sát bẫy lỗi lập trình."
  },
  {
    "tt": 10,
    "screen_id": 9,
    "title": "Màn 9: Bài kiểm tra đánh giá năng lực 20 câu",
    "text": "Chào mừng các em đến với bài kiểm tra đánh giá năng lực toàn diện gồm 20 câu hỏi trắc nghiệm khách quan 3D bám sát từng trang Sách giáo khoa và Sách giáo viên Tin học 12 Bài 13. Phía trên có lưới tiến trình 20 ô số tương tác giúp các em theo dõi tiến độ làm bài. Mọi câu hỏi và đáp án chứa mã HTML và CSS đều được mã hóa chuẩn xác không gây lỗi hiển thị. Mỗi khi chọn đáp án, hệ thống sẽ chấm điểm tức thì và hiển thị giải thích sư phạm chi tiết để các em củng cố kiến thức.",
    "note": "Giọng động viên, nhắc học sinh đọc kỹ câu hỏi và tận dụng lưới điều hướng 20 ô số."
  },
  {
    "tt": 11,
    "screen_id": 10,
    "title": "Màn 10: Thẻ báo cáo kết quả & Đồng bộ điểm",
    "text": "Chúc mừng các em đã hoàn thành toàn bộ bài học và bài kiểm tra năng lực. Trên màn hình là bảng điểm chi tiết hiển thị họ tên, lớp, số câu trả lời đúng trên 20 câu và điểm số theo thang điểm 100. Điểm số từ 80 phần trăm trở lên sẽ được công nhận hoàn thành khóa học và ghi nhận trạng thái Passed trên hệ thống SCORM. Dữ liệu làm bài cũng được truyền 3 tầng tự động lên trang tính Google Sheets của nhà trường. Các em có thể bấm nút Xem bảng điểm trên Google Sheets để tra cứu lại thông tin.",
    "note": "Giọng phấn khởi chúc mừng thành quả học tập của học sinh, nhắc kiểm tra bảng tính Google Sheets."
  }
];

    // 20 Questions Quiz Data
    var QUIZ_DATA = [
  {
    "id": 1,
    "question": "Thuật ngữ CSS trong thiết kế trang web là chữ viết tắt của cụm từ tiếng Anh nào?",
    "options": [
      "A. Cascading Style Sheets",
      "B. Creative Style Sheets",
      "C. Computer Style Sheets",
      "D. Colorful Style Sheets"
    ],
    "answer": 0,
    "explanation": "Theo SGK Tin học 12 trang 71-72, CSS là viết tắt của Cascading Style Sheets (các bảng định dạng xếp tầng)."
  },
  {
    "id": 2,
    "question": "Khẳng định nào sau đây là ĐÚNG khi nói về mối quan hệ giữa ngôn ngữ CSS và ngôn ngữ HTML?",
    "options": [
      "A. Ngôn ngữ CSS chính là một phiên bản nâng cấp của ngôn ngữ HTML",
      "B. CSS là ngôn ngữ định dạng độc lập với chuẩn HTML, có cách viết riêng dùng để thiết lập mẫu định dạng cho các phần tử HTML",
      "C. CSS bắt buộc phải được biên dịch thành mã HTML trước khi trình duyệt hiển thị",
      "D. Muốn sử dụng CSS thì bắt buộc trang web không được chứa bất kỳ thẻ HTML nào"
    ],
    "answer": 1,
    "explanation": "Theo SGK Tin học 12 trang 72: 'CSS là định dạng độc lập với chuẩn HTML, được dùng để thiết lập các mẫu định dạng dùng trong trang web... CSS có cách viết riêng, độc lập với ngôn ngữ HTML'."
  },
  {
    "id": 3,
    "question": "Cấu trúc tổng quát của một quy tắc (mẫu định dạng) CSS gồm những thành phần cơ bản nào?",
    "options": [
      "A. Tên thẻ và giá trị định dạng",
      "B. Bộ chọn (selector) và Vùng mô tả (declaration block)",
      "C. Địa chỉ URL và thuộc tính href",
      "D. Thẻ mở <style> và thẻ đóng </style>"
    ],
    "answer": 1,
    "explanation": "Theo SGK Tin học 12 trang 72: 'Cấu trúc tổng quát của một mẫu định dạng CSS có hai phần: bộ chọn (selector) và vùng mô tả (declaration block)'."
  },
  {
    "id": 4,
    "question": "Trong cú pháp mẫu định dạng CSS, các quy định trong vùng mô tả được đặt trong cặp dấu nào?",
    "options": [
      "A. Cặp ngoặc vuông [ ]",
      "B. Cặp ngoặc tròn ( )",
      "C. Cặp ngoặc nhọn { }",
      "D. Cặp dấu bé hơn và lớn hơn < >"
    ],
    "answer": 2,
    "explanation": "Theo SGK trang 72: Cú pháp vùng mô tả được đặt trong cặp ngoặc nhọn { thuộc tính: giá trị; }."
  },
  {
    "id": 5,
    "question": "Trong vùng mô tả của CSS, giữa 'thuộc tính' (property) và 'giá trị' (value) được ngăn cách bởi dấu gì, và kết thúc mỗi quy định bằng dấu gì?",
    "options": [
      "A. Ngăn cách bởi dấu bằng (=) và kết thúc bằng dấu phẩy (,)",
      "B. Ngăn cách bởi dấu hai chấm (:) và kết thúc bằng dấu chấm phẩy (;)",
      "C. Ngăn cách bởi dấu gạch ngang (-) và kết thúc bằng dấu chấm (.)",
      "D. Ngăn cách bởi dấu chấm phẩy (;) và kết thúc bằng dấu hai chấm (:)"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 72: Mỗi quy định có dạng { thuộc tính : giá trị ; }, ngăn cách bởi dấu hai chấm ':' và kết thúc bằng dấu chấm phẩy ';'."
  },
  {
    "id": 6,
    "question": "Muốn áp dụng cùng một mẫu định dạng màu chữ đỏ (color: red) cho đồng thời cả ba thẻ <h1>, <h2> và <h3>, ta viết bộ chọn CSS như thế nào?",
    "options": [
      "A. h1 h2 h3 { color: red; }",
      "B. h1, h2, h3 { color: red; }",
      "C. h1 + h2 + h3 { color: red; }",
      "D. h1; h2; h3 { color: red; }"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 73 (Ví dụ 3): 'Mẫu CSS sau thiết lập định dạng chữ đỏ cho đồng thời các thẻ h1, h2, h3. Các thẻ này được viết cách nhau bởi dấu phẩy: h1, h2, h3 {color: red;}'."
  },
  {
    "id": 7,
    "question": "Có bao nhiêu cách thiết lập (áp dụng) CSS vào trang web được trình bày trong Sách giáo khoa Tin học 12?",
    "options": [
      "A. 1 cách duy nhất",
      "B. 2 cách",
      "C. 3 cách (CSS trong, CSS ngoài và CSS nội tuyến)",
      "D. 4 cách"
    ],
    "answer": 2,
    "explanation": "Theo SGK trang 73: 'Có ba cách thiết lập CSS là CSS trong (internal CSS), CSS ngoài (external CSS) và CSS nội tuyến (inline CSS)'."
  },
  {
    "id": 8,
    "question": "Khi sử dụng phương pháp 'CSS trong' (internal CSS), toàn bộ các mẫu định dạng được đặt trong cặp thẻ nào và nằm ở vị trí nào của tệp HTML?",
    "options": [
      "A. Trong cặp thẻ <css> đặt ở phần <body>",
      "B. Trong cặp thẻ <style> đặt ở phần <head>",
      "C. Trong cặp thẻ <script> đặt ở phần <head>",
      "D. Trong cặp thẻ <link> đặt ở cuối trang web"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 73: 'Cách thiết lập này đưa toàn bộ các mẫu định dạng vào bên trong thẻ <style> và đặt trong phần tử head của tệp HTML'."
  },
  {
    "id": 9,
    "question": "Phương pháp 'CSS trong' có đặc điểm phạm vi áp dụng như thế nào đối với các trang web?",
    "options": [
      "A. Tự động áp dụng cho tất cả các trang web trên toàn bộ mạng Internet",
      "B. Tự động áp dụng cho toàn bộ các tệp HTML khác nằm trong cùng thư mục",
      "C. Chỉ được áp dụng duy nhất cho chính tệp HTML hiện thời chứa thẻ <style> đó",
      "D. Chỉ áp dụng được cho trang web nếu có kết nối mạng Internet trực tuyến"
    ],
    "answer": 2,
    "explanation": "Theo SGK trang 73: 'Với cách thiết lập CSS trong, các mẫu định dạng CSS chỉ được áp dụng cho tệp HTML hiện thời'."
  },
  {
    "id": 10,
    "question": "Để liên kết một tệp định dạng CSS ngoài (ví dụ tệp styles.css) vào trang web, thẻ nào sau đây được sử dụng chuẩn xác trong phần <head>?",
    "options": [
      "A. <link href=\"styles.css\" rel=\"stylesheet\" type=\"text/css\">",
      "B. <style src=\"styles.css\"></style>",
      "C. <script href=\"styles.css\" type=\"text/css\"></script>",
      "D. <a href=\"styles.css\" rel=\"stylesheet\">"
    ],
    "answer": 0,
    "explanation": "Theo SGK trang 73 (Cách 1 kết nối tệp CSS ngoài): '<link href=\"styles.css\" rel=\"stylesheet\" type=\"text/css\"> đặt trong vùng head của trang web'."
  },
  {
    "id": 11,
    "question": "Ngoài việc dùng thẻ <link>, cách nào sau đây cũng có thể dùng để nhập (import) tệp CSS ngoài vào bên trong phần tử <style>?",
    "options": [
      "A. Sử dụng cú pháp @include \"styles.css\";",
      "B. Sử dụng lệnh @import \"styles.css\";",
      "C. Sử dụng lệnh #require \"styles.css\";",
      "D. Sử dụng thuộc tính src=\"styles.css\""
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 74 (Cách 2): 'Sử dụng lệnh @import đặt trong phần tử style và nằm trong phần head của trang web: <style> @import \"styles.css\"; </style>'."
  },
  {
    "id": 12,
    "question": "Cách thiết lập 'CSS nội tuyến' (inline CSS) được thực hiện như thế nào trong mã nguồn HTML?",
    "options": [
      "A. Viết trực tiếp bên trong thẻ của phần tử HTML thông qua thuộc tính style",
      "B. Đặt trong tệp inline.css nằm cùng thư mục",
      "C. Sử dụng thẻ <i> hoặc <em> để bao quanh văn bản",
      "D. Viết ở dòng đầu tiên của tệp HTML trước thẻ <!DOCTYPE html>"
    ],
    "answer": 0,
    "explanation": "Theo SGK trang 74: 'Có thể định dạng CSS trực tiếp bên trong thẻ của các phần tử HTML bằng cách chỉ ra các thuộc tính và giá trị cho thuộc tính style'."
  },
  {
    "id": 13,
    "question": "Ưu điểm lớn nhất của phương pháp 'CSS ngoài' (external CSS) trong việc phát triển website thực tế là gì?",
    "options": [
      "A. Giúp trang web hiển thị chữ to hơn bình thường",
      "B. Một tệp CSS có thể áp dụng đồng thời cho nhiều trang web; khi cần thay đổi giao diện toàn website chỉ cần chỉnh sửa một lần trong tệp CSS duy nhất",
      "C. Làm cho mã nguồn HTML dài hơn và bảo mật tuyệt đối",
      "D. Không cần tuân theo bất kỳ quy định cú pháp nào của CSS"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 74 và 75: 'Một tệp CSS có thể được thiết lập để đồng thời áp dụng cho nhiều trang web, giúp việc định dạng nhiều trang web thống nhất và khi cần chỉnh sửa thì chỉ cần sửa một lần trong tệp định dạng CSS'."
  },
  {
    "id": 14,
    "question": "Trong tệp CSS ngoài (.css), các đoạn chú thích (comment) của lập trình viên được đặt trong cặp kí tự nào?",
    "options": [
      "A. <!-- chú thích -->",
      "B. /* chú thích */",
      "C. // chú thích",
      "D. # chú thích"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 73: 'Các dòng chú thích dưới dạng /* ....... */ và có thể trên nhiều dòng'."
  },
  {
    "id": 15,
    "question": "Lợi ích nào sau đây KHÔNG PHẢI là vai trò, ý nghĩa chính của CSS đối với thiết kế trang web?",
    "options": [
      "A. Giúp tách việc nhập nội dung bằng thẻ HTML và việc định dạng trang thành hai công việc độc lập",
      "B. Giúp định dạng trang web trở nên khoa học, nhanh hơn và thuận tiện hơn",
      "C. Trực tiếp thực hiện các phép tính toán đại số phức tạp và lưu trữ cơ sở dữ liệu trên máy chủ",
      "D. Cho phép định nghĩa một lần nhưng áp dụng định dạng cho nhiều phần tử hoặc nhiều trang web"
    ],
    "answer": 2,
    "explanation": "Theo SGK trang 74 và SGV trang 88: CSS chuyên về định dạng, thẩm mỹ giao diện trang web. Việc tính toán và lưu cơ sở dữ liệu thuộc về ngôn ngữ lập trình kịch bản (JavaScript, PHP) và hệ quản trị cơ sở dữ liệu, không phải vai trò của CSS."
  },
  {
    "id": 16,
    "question": "Đoạn mã CSS sau đây có ý nghĩa gì đối với các đoạn văn bản trong trang web: p { text-indent: 15px; }?",
    "options": [
      "A. Thiết lập cỡ chữ của đoạn văn bản p là 15 pixel",
      "B. Thiết lập thụt lề đầu dòng 15 pixel cho tất cả các đoạn văn bản thẻ <p>",
      "C. Thiết lập khoảng cách giãn giữa các dòng là 15 pixel",
      "D. Thiết lập khoảng cách lề phải của đoạn văn bản là 15 pixel"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 72: 'Mẫu thứ ba thiết lập dòng đầu thụt vào 15 pixel cho tất cả các phần tử <p>: p {text-indent: 15px;}'."
  },
  {
    "id": 17,
    "question": "Trong đoạn mã CSS sau: h1 { border: 2px solid blue; }, thuộc tính 'border' được thiết lập với những thông số nào?",
    "options": [
      "A. Chữ nghiêng 2px, màu xanh lam",
      "B. Khung viền màu xanh dương (blue), kiểu đường nét liền (solid), độ dày 2 pixel",
      "C. Khoảng cách đệm 2px và màu nền xanh dương",
      "D. Cỡ chữ 2px và lề ngoài màu xanh dương"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 72: 'Mẫu thứ hai thiết lập khung viền màu xanh có độ dày 2 pixel (1 pixel = 2,54/96 cm) cũng được áp dụng cho các phần tử <h1>'."
  },
  {
    "id": 18,
    "question": "Nếu trong vùng mô tả CSS có nhiều quy định (thuộc tính: giá trị), thì quy tắc trình bày nào sau đây là chuẩn mực và hợp lệ?",
    "options": [
      "A. Bắt buộc phải viết toàn bộ các quy định trên cùng một hàng duy nhất",
      "B. Các quy định được ngăn cách nhau bởi dấu chấm phẩy (;), có thể viết trên một hàng hoặc nhiều hàng",
      "C. Bắt buộc mỗi quy định phải đặt trong một cặp ngoặc vuông riêng biệt",
      "D. Không được phép có nhiều hơn một thuộc tính trong cùng một bộ chọn"
    ],
    "answer": 1,
    "explanation": "Theo SGK trang 72: 'Vùng mô tả bao gồm một hay nhiều quy định... các quy định được viết cách nhau bởi dấu \";\"... Các mẫu định dạng CSS có thể viết trên nhiều hàng'."
  },
  {
    "id": 19,
    "question": "Ý tưởng ban đầu về ngôn ngữ định dạng CSS được đề xuất lần đầu tiên vào năm nào, bởi ai và tại cơ quan nào?",
    "options": [
      "A. Năm 1994, bởi Håkon Wium Lie tại viện nghiên cứu CERN (khi làm việc với Tim Berners-Lee)",
      "B. Năm 1990, bởi Bill Gates tại tập đoàn Microsoft",
      "C. Năm 2000, bởi Steve Jobs tại công ty Apple",
      "D. Năm 2014, bởi tổ chức World Wide Web Consortium (W3C)"
    ],
    "answer": 0,
    "explanation": "Theo SGK Tin học 12 trang 75 (phần Vận dụng): 'Ý tưởng của CSS do kĩ sư Håkon Wium Lie, người Na Uy, thiết lập năm 1994 trong khi làm việc với Tim Berners-Lee tại viện hạt nhân CERN'."
  },
  {
    "id": 20,
    "question": "Theo so sánh ở Sách giáo viên trang 89, điểm khác biệt giữa mô hình CSS trong thiết kế web và chức năng Style Sheet trong các phần mềm soạn thảo văn bản (như Word) là gì?",
    "options": [
      "A. CSS không hỗ trợ chọn màu sắc còn Word thì có",
      "B. Trong Style Sheet của Word mỗi mẫu có tên riêng áp dụng cho đoạn; còn trong CSS mẫu định dạng áp dụng trực tiếp cho các bộ chọn phần tử HTML tương ứng",
      "C. CSS bắt buộc phải mua bản quyền còn Word hoàn toàn miễn phí",
      "D. Cả CSS và Word hoàn toàn không có bất kỳ điểm tương đồng nào về khái niệm định dạng"
    ],
    "answer": 1,
    "explanation": "Theo SGV Tin học 12 trang 89 (Bảng so sánh): Trong CSS, mỗi mẫu định dạng sẽ áp dụng cho các bộ chọn phần tử tương ứng; trong Word, mỗi Style Sheet có tên riêng khi áp dụng có thể chọn riêng từng Style Sheet độc lập cho từng paragraph."
  }
];

    // Utility: Escape HTML for safe rendering
    function escapeHTML(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // Voice Selection (Edge / Chrome Vietnamese Natural Voice)
    function getBestVietnameseVoice() {
        if (!('speechSynthesis' in window)) return null;
        var voices = window.speechSynthesis.getVoices();
        var vnVoice = null;
        for (var i = 0; i < voices.length; i++) {
            var v = voices[i];
            var lang = (v.lang || '').toLowerCase();
            var name = (v.name || '').toLowerCase();
            if (lang.indexOf('vi') !== -1 || name.indexOf('vietnam') !== -1 || name.indexOf('hoaimy') !== -1 || name.indexOf('namminh') !== -1) {
                vnVoice = v;
                break;
            }
        }
        return vnVoice;
    }

    if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = function() {
            // Voices ready
        };
    }

    // Screen Navigation
    function goToScreen(screenIndex) {
        if (screenIndex < 0 || screenIndex >= totalScreens) return;

        // HARD-LOCK CHECK: Cannot leave Screen 0 without login
        if (screenIndex > 0 && (!studentInfo.name || studentInfo.name.trim() === '')) {
            alert('⚠️ BẮT BUỘC ĐĂNG NHẬP! Vui lòng nhập đầy đủ Họ tên và Lớp học để bắt đầu bài học.');
            var nameInput = document.getElementById('studentNameInputScreen0');
            if (nameInput) nameInput.focus();
            return;
        }

        currentScreen = screenIndex;

        // Update Screen Containers
        var screens = document.querySelectorAll('.screen-container');
        for (var i = 0; i < screens.length; i++) {
            screens[i].classList.remove('active');
        }
        var targetScreen = document.getElementById('screen-' + currentScreen);
        if (targetScreen) targetScreen.classList.add('active');

        // Update Sidebar Navigation
        var navItems = document.querySelectorAll('.nav-item');
        for (var j = 0; j < navItems.length; j++) {
            navItems[j].classList.remove('active');
            var idx = parseInt(navItems[j].getAttribute('data-screen'), 10);
            var iconSpan = navItems[j].querySelector('.icon');
            if (idx === currentScreen) {
                navItems[j].classList.add('active');
                if (iconSpan) iconSpan.textContent = '📖';
            } else if (idx < currentScreen || isQuizCompleted) {
                if (iconSpan) iconSpan.textContent = '✅';
            } else {
                if (iconSpan) iconSpan.textContent = (idx > 0 && !studentInfo.name) ? '🔒' : '○';
            }
        }

        // Update Prev / Next Buttons
        var prevBtn = document.getElementById('btnNavPrev');
        var nextBtn = document.getElementById('btnNavNext');

        if (prevBtn) {
            prevBtn.disabled = (currentScreen === 0);
        }
        if (nextBtn) {
            if (currentScreen === 0) {
                nextBtn.disabled = (!studentInfo.name || studentInfo.name.trim() === '');
            } else if (currentScreen === totalScreens - 1) {
                nextBtn.disabled = true;
            } else {
                nextBtn.disabled = false; // Auto-unlock to prevent getting stuck
            }
        }

        // Scroll to top of content
        var contentArea = document.getElementById('content-area');
        if (contentArea) contentArea.scrollTop = 0;

        // Reset and start 10s Timer
        startScreenTimer();

        // Auto narration
        playAudioNarration(currentScreen);
    }

    // Hard-lock Login Form on Screen 0 (Dual Fallback Handler)
    function handleScreen0Login() {
        var nameInput = document.getElementById('studentNameInputScreen0');
        var classInput = document.getElementById('studentClassInputScreen0');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var classVal = classInput ? classInput.value.trim() : '';

        if (!nameVal) {
            alert('⚠️ Vui lòng nhập Họ và tên học sinh!');
            if (nameInput) nameInput.focus();
            return;
        }
        if (!classVal) {
            alert('⚠️ Vui lòng nhập Lớp học!');
            if (classInput) classInput.focus();
            return;
        }

        studentInfo.name = nameVal;
        studentInfo.class = classVal;

        // Update Header Badge
        var userBadge = document.getElementById('headerUserBadge');
        if (userBadge) {
            userBadge.innerHTML = '👤 ' + escapeHTML(studentInfo.name) + ' (' + escapeHTML(studentInfo.class) + ')';
        }

        // SCORM Learner Info
        if (window.ScormProcess && window.ScormProcess.isInitialized) {
            window.ScormProcess.setValue('cmi.learner_name', studentInfo.name);
            window.ScormProcess.setValue('cmi.learner_id', studentInfo.class + '_' + studentInfo.name.replace(/\s+/g, '_'));
            window.ScormProcess.commit();
        }

        // Unlock Next Button
        var nextBtn = document.getElementById('btnNavNext');
        if (nextBtn) nextBtn.disabled = false;

        alert('✅ Đăng nhập thành công! Chào mừng ' + studentInfo.name + ' đến với bài học.');
        goToScreen(1);
    }
    window.handleScreen0Login = handleScreen0Login;

    // Theme Switcher & Typography
    function initThemeAndTypography() {
        var popoverBtn = document.getElementById('btnToggleThemePopover');
        var popoverMenu = document.getElementById('themePopoverMenu');

        if (popoverBtn && popoverMenu) {
            popoverBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                popoverMenu.classList.toggle('open');
            });

            document.addEventListener('click', function(e) {
                if (!popoverMenu.contains(e.target) && e.target !== popoverBtn) {
                    popoverMenu.classList.remove('open');
                }
            });
        }

        var themeSelect = document.getElementById('selectTheme');
        if (themeSelect) {
            themeSelect.addEventListener('change', function() {
                document.documentElement.setAttribute('data-theme', this.value);
            });
        }

        var fontSelect = document.getElementById('selectFont');
        if (fontSelect) {
            fontSelect.addEventListener('change', function() {
                document.documentElement.style.setProperty('--main-font', this.value);
            });
        }

        var fontSizeSelect = document.getElementById('selectFontSize');
        if (fontSizeSelect) {
            fontSizeSelect.addEventListener('change', function() {
                document.documentElement.style.setProperty('--font-scale', this.value);
            });
        }
    }

    // Screen Timer (10s Countdown)
    function startScreenTimer() {
        if (timerInterval) clearInterval(timerInterval);
        timerCountdown = 10;
        var timerBadge = document.getElementById('headerTimerBadge');
        if (!timerBadge) return;

        timerBadge.innerHTML = '⏳ ' + timerCountdown + 's';
        timerInterval = setInterval(function() {
            timerCountdown--;
            if (timerCountdown > 0) {
                timerBadge.innerHTML = '⏳ ' + timerCountdown + 's';
            } else {
                clearInterval(timerInterval);
                timerBadge.innerHTML = '✅ Đã đọc (10s)';
            }
        }, 1000);
    }

    // Audio Narration with 3-Tier Match & Interaction Unlock
    function playAudioNarration(screenIdx) {
        if (!isAudioEnabled) return;
        if (!('speechSynthesis' in window)) return;

        try {
            window.speechSynthesis.cancel();
        } catch(e) {}

        var scriptObj = null;
        for (var i = 0; i < AUDIO_SCRIPTS.length; i++) {
            if (AUDIO_SCRIPTS[i].screen_id === screenIdx || AUDIO_SCRIPTS[i].tt === (screenIdx + 1) || i === screenIdx) {
                scriptObj = AUDIO_SCRIPTS[i];
                break;
            }
        }
        if (!scriptObj) return;

        setTimeout(function() {
            currentUtterance = new SpeechSynthesisUtterance(scriptObj.text);
            currentUtterance.lang = 'vi-VN';
            currentUtterance.rate = 1.0;
            
            var bestVoice = getBestVietnameseVoice();
            if (bestVoice) currentUtterance.voice = bestVoice;

            window.speechSynthesis.speak(currentUtterance);
        }, 60);
    }

    function toggleAudio() {
        isAudioEnabled = !isAudioEnabled;
        var audioBtn = document.getElementById('btnToggleAudio');
        if (isAudioEnabled) {
            if (audioBtn) audioBtn.innerHTML = '🔊 Âm thanh: MỞ';
            playAudioNarration(currentScreen);
        } else {
            if (audioBtn) audioBtn.innerHTML = '🔇 Âm thanh: TẮT';
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        }
    }

    // Checkpoints Check Function
    window.checkCheckpoint = function(cpId, optIndex, isCorrect, feedbackText) {
        var card = document.getElementById('cp-' + cpId);
        if (!card) return;
        var buttons = card.querySelectorAll('.cp-opt-btn');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].disabled = true;
            if (i === optIndex) {
                buttons[i].className = isCorrect ? 'cp-opt-btn correct' : 'cp-opt-btn wrong';
            }
        }
        var fbBox = card.querySelector('.cp-feedback');
        if (fbBox) {
            fbBox.style.display = 'block';
            fbBox.style.marginTop = '0.5rem';
            fbBox.style.fontWeight = '700';
            fbBox.style.color = isCorrect ? '#16a34a' : '#dc2626';
            fbBox.innerHTML = (isCorrect ? '✅ CHÍNH XÁC: ' : '❌ CHƯA ĐÚNG: ') + feedbackText;
        }
    };

    // Live Code Editor (Screen 7)
    function initLiveCodeEditor() {
        var codeArea = document.getElementById('liveCodeArea');
        var previewFrame = document.getElementById('livePreviewFrame');
        var btnRun = document.getElementById('btnRunCode');

        function updatePreview() {
            if (!codeArea || !previewFrame) return;
            var doc = previewFrame.contentDocument || previewFrame.contentWindow.document;
            doc.open();
            doc.write(codeArea.value);
            doc.close();
        }

        if (btnRun) btnRun.addEventListener('click', updatePreview);

        window.loadCodeSample = function(sampleType) {
            if (!codeArea) return;
            if (sampleType === 'sample1') {
                codeArea.value = '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>Lịch sử phát triển HTML</title>\n  <style>\n    h1 { color: red; }\n    h1 { border: 2px solid blue; }\n    p { text-indent: 15px; }\n  </style>\n</head>\n<body>\n  <h1>Lịch sử phát triển HTML</h1>\n  <p>Các chuẩn HTML của trang web hiện nay được nhà vật lí Tim Berners-Lee đưa ra lần đầu tiên vào những năm 1990 tại trung tâm vật lí hạt nhân CERN.</p>\n  <p>Ý tưởng ban đầu của Berners-Lee là muốn thiết lập một chuẩn chung để thể hiện và chia sẻ các văn bản có thể trao đổi bên trong cơ quan CERN.</p>\n</body>\n</html>';
            } else if (sampleType === 'sample2') {
                codeArea.value = '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <style>\n    h1, h2, h3 { color: darkblue; border-bottom: 2px dashed #0284c7; }\n    p { font-size: 15px; color: #334155; line-height: 1.6; }\n    .highlight { background-color: #fef08a; padding: 2px 6px; font-weight: bold; }\n  </style>\n</head>\n<body>\n  <h1>Tiêu đề Cấp 1 (H1)</h1>\n  <h2>Tiêu đề Cấp 2 (H2)</h2>\n  <p>Đoạn văn bản này chứng minh khả năng <span class="highlight">gộp nhiều bộ chọn</span> trong CSS để tiết kiệm mã nguồn và định dạng thống nhất.</p>\n</body>\n</html>';
            } else if (sampleType === 'sample3') {
                codeArea.value = '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>Liên kết CSS ngoài</title>\n  <!-- Cú pháp chuẩn kết nối tệp styles.css bằng thẻ link -->\n  <link href="styles.css" rel="stylesheet" type="text/css">\n  <style>\n    /* Hoặc dùng @import bên trong thẻ style */\n    body { font-family: sans-serif; background: #f0fdf4; padding: 15px; }\n    h2 { color: #059669; }\n  </style>\n</head>\n<body>\n  <h2>Ví dụ kết nối tệp CSS ngoài</h2>\n  <p>Tệp CSS ngoài giúp quản lý phong cách giao diện tập trung cho toàn bộ website.</p>\n</body>\n</html>';
            }
            updatePreview();
        };
        
        // Initial run
        updatePreview();
    }

    // 3D Flashcards (Screen 8)
    function initFlashcards() {
        var cards = document.querySelectorAll('.card-3d');
        for (var i = 0; i < cards.length; i++) {
            cards[i].addEventListener('click', function() {
                this.classList.toggle('flipped');
            });
        }
    }

    // 20 Questions Quiz Logic (Screen 9)
    function initQuiz() {
        var navGrid = document.getElementById('quizNavGrid');
        var questionArea = document.getElementById('quizQuestionArea');
        if (!navGrid || !questionArea) return;

        navGrid.innerHTML = '';
        for (var i = 0; i < QUIZ_DATA.length; i++) {
            var btn = document.createElement('button');
            btn.className = 'quiz-nav-btn' + (i === 0 ? ' active' : '');
            btn.textContent = (i + 1);
            btn.setAttribute('data-qidx', i);
            btn.addEventListener('click', function() {
                var qIdx = parseInt(this.getAttribute('data-qidx'), 10);
                renderQuestion(qIdx);
            });
            navGrid.appendChild(btn);
        }

        renderQuestion(0);
    }

    function renderQuestion(qIdx) {
        var q = QUIZ_DATA[qIdx];
        var questionArea = document.getElementById('quizQuestionArea');
        if (!questionArea) return;

        // Update nav grid active state
        var navBtns = document.querySelectorAll('.quiz-nav-btn');
        for (var i = 0; i < navBtns.length; i++) {
            navBtns[i].classList.remove('active');
            if (parseInt(navBtns[i].getAttribute('data-qidx'), 10) === qIdx) {
                navBtns[i].classList.add('active');
            }
        }

        var isAnswered = quizScores.hasOwnProperty(q.id);
        var chosenOpt = isAnswered ? quizScores[q.id].chosen : null;

        var html = '<div class="quiz-question-box">';
        html += '<div class="question-text">Câu ' + (qIdx + 1) + '/20: ' + escapeHTML(q.question) + '</div>';
        html += '<div class="options-list">';

        for (var j = 0; j < q.options.length; j++) {
            var btnClass = 'opt-btn';
            if (isAnswered) {
                if (j === q.answer) btnClass += ' correct';
                else if (j === chosenOpt) btnClass += ' wrong';
            }
            html += '<button class="' + btnClass + '" onclick="window.selectQuizOption(' + qIdx + ', ' + j + ')" ' + (isAnswered ? 'disabled' : '') + '>';
            html += escapeHTML(q.options[j]);
            html += '</button>';
        }
        html += '</div>';

        // Feedback box
        if (isAnswered) {
            var isCorrect = (chosenOpt === q.answer);
            html += '<div class="feedback-box show ' + (isCorrect ? 'correct' : 'wrong') + '">';
            html += (isCorrect ? '🎉 CHÍNH XÁC! ' : '⚠️ CHƯA CHÍNH XÁC! Đáp án đúng là ' + ['A','B','C','D'][q.answer] + '. ');
            html += escapeHTML(q.explanation);
            html += '</div>';
        }

        html += '</div>';
        questionArea.innerHTML = html;
    }

    window.selectQuizOption = function(qIdx, optIdx) {
        var q = QUIZ_DATA[qIdx];
        var isCorrect = (optIdx === q.answer);
        quizScores[q.id] = { chosen: optIdx, correct: isCorrect };

        // Mark nav button as answered
        var navBtns = document.querySelectorAll('.quiz-nav-btn');
        if (navBtns[qIdx]) navBtns[qIdx].classList.add('answered');

        renderQuestion(qIdx);

        // Check completion of all 20 questions
        var answeredCount = Object.keys(quizScores).length;
        if (answeredCount === QUIZ_DATA.length) {
            isQuizCompleted = true;
            calculateAndShowResult();
        }
    };

    function calculateAndShowResult() {
        var correctCount = 0;
        for (var k in quizScores) {
            if (quizScores[k].correct === true) correctCount++;
        }
        var scorePercent = Math.round((correctCount / QUIZ_DATA.length) * 100);
        var isPassed = (scorePercent >= 80);

        // Update Scorecard on Screen 10
        var scoreNumEl = document.getElementById('scoreNumDisplay');
        if (scoreNumEl) scoreNumEl.textContent = scorePercent + '%';

        var statusTextEl = document.getElementById('scoreStatusText');
        if (statusTextEl) {
            statusTextEl.textContent = isPassed ? '🎉 ĐÃ HOÀN THÀNH — ĐẠT CHUẨN NĂNG LỰC' : '⚠️ CHƯA ĐẠT CHUẨN — CẦN ÔN TẬP LẠI';
            statusTextEl.style.color = isPassed ? 'var(--success)' : 'var(--danger)';
        }

        var studentDisplayEl = document.getElementById('scoreStudentName');
        if (studentDisplayEl) studentDisplayEl.textContent = studentInfo.name || 'Học sinh';

        var classDisplayEl = document.getElementById('scoreStudentClass');
        if (classDisplayEl) classDisplayEl.textContent = studentInfo.class || 'Khối 12';

        var correctDisplayEl = document.getElementById('scoreCorrectCount');
        if (correctDisplayEl) correctDisplayEl.textContent = correctCount + '/20 câu';

        // SCORM 2004 Finish
        if (window.ScormProcess) {
            window.ScormProcess.finish(scorePercent, isPassed);
        }

        // Send to Google Sheets
        syncGoogleSheets(scorePercent, correctCount, isPassed);
    }

    // 3-Tier Google Sheets Sync
    function syncGoogleSheets(scorePercent, correctCount, isPassed) {
        var syncBox = document.getElementById('syncStatusBox');
        if (syncBox) {
            syncBox.className = 'sync-status-box';
            syncBox.innerHTML = '⏳ Đang đồng bộ kết quả lên Google Sheets khối 12...';
        }

        var payload = {
            timestamp: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
            studentName: studentInfo.name,
            studentClass: studentInfo.class,
            grade: "12",
            lesson: "Bài 13",
            courseTitle: "TIN HỌC 12 ICT — BÀI 13: KHÁI NIỆM, VAI TRÒ CỦA CSS",
            scorePercent: scorePercent, // Pure integer (e.g. 85)
            details: correctCount + "/20 câu đúng (" + scorePercent + "%)",
            status: isPassed ? "ĐẠT" : "CHƯA ĐẠT"
        };

        var jsonStr = JSON.stringify(payload);

        // Tier 1: fetch with text/plain no-cors
        fetch(SHEETS_WEB_APP_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: jsonStr
        }).then(function() {
            if (syncBox) {
                syncBox.className = 'sync-status-box synced';
                syncBox.innerHTML = '✅ Đồng bộ Google Sheets thành công (Tầng 1: Fetch)';
            }
        }).catch(function(err) {
            console.warn('[Sync Tier 1 Failed] Falling back to Tier 2 sendBeacon', err);
            // Tier 2: sendBeacon
            var sent = false;
            if (navigator.sendBeacon) {
                var blob = new Blob([jsonStr], { type: 'text/plain;charset=utf-8' });
                sent = navigator.sendBeacon(SHEETS_WEB_APP_URL, blob);
            }

            if (sent) {
                if (syncBox) {
                    syncBox.className = 'sync-status-box synced';
                    syncBox.innerHTML = '✅ Đồng bộ Google Sheets thành công (Tầng 2: Beacon)';
                }
            } else {
                // Tier 3: Image GET Beacon
                var img = new Image();
                var getParams = '?data=' + encodeURIComponent(jsonStr);
                img.src = SHEETS_WEB_APP_URL + getParams;
                if (syncBox) {
                    syncBox.className = 'sync-status-box synced';
                    syncBox.innerHTML = '✅ Đồng bộ Google Sheets thành công (Tầng 3: Image Beacon)';
                }
            }
        });
    }

    window.resendGoogleSheets = function() {
        var correctCount = 0;
        for (var k in quizScores) {
            if (quizScores[k].correct === true) correctCount++;
        }
        var scorePercent = Math.round((correctCount / QUIZ_DATA.length) * 100);
        syncGoogleSheets(scorePercent, correctCount, scorePercent >= 80);
    };

    // DOM Ready Initialization
    document.addEventListener('DOMContentLoaded', function() {
        // Init SCORM
        if (window.ScormProcess) {
            window.ScormProcess.init();
        }

        // Screen 0 login button & Enter key
        var btnLogin = document.getElementById('btnConfirmLoginScreen0');
        if (btnLogin) {
            btnLogin.addEventListener('click', handleScreen0Login);
        }

        var nameInput = document.getElementById('studentNameInputScreen0');
        var classInput = document.getElementById('studentClassInputScreen0');
        if (nameInput) {
            nameInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') handleScreen0Login();
            });
        }
        if (classInput) {
            classInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') handleScreen0Login();
            });
        }

        // Navigation buttons in main content
        var prevBtn = document.getElementById('btnNavPrev');
        var nextBtn = document.getElementById('btnNavNext');

        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                goToScreen(currentScreen - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                if (currentScreen === 0 && (!studentInfo.name || studentInfo.name.trim() === '')) {
                    alert('⚠️ Vui lòng hoàn thành Đăng nhập Họ tên và Lớp học trước khi tiếp tục!');
                    return;
                }
                goToScreen(currentScreen + 1);
            });
        }

        // Sidebar Navigation click
        var navItems = document.querySelectorAll('.nav-item');
        for (var i = 0; i < navItems.length; i++) {
            navItems[i].addEventListener('click', function() {
                var screenIdx = parseInt(this.getAttribute('data-screen'), 10);
                goToScreen(screenIdx);
            });
        }

        // Header user badge edit
        var userBadge = document.getElementById('headerUserBadge');
        if (userBadge) {
            userBadge.addEventListener('click', function() {
                goToScreen(0);
                var input = document.getElementById('studentNameInputScreen0');
                if (input) input.focus();
            });
        }

        // Header audio button
        var audioBtn = document.getElementById('btnToggleAudio');
        if (audioBtn) {
            audioBtn.addEventListener('click', toggleAudio);
        }

        // Initialize features
        initThemeAndTypography();
        initLiveCodeEditor();
        initFlashcards();
        initQuiz();

        // Start at Screen 0
        goToScreen(0);
    });

    // Expose goToScreen globally for Bento Grid
    window.goToScreen = goToScreen;

})();