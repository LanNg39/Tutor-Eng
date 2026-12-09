# 📘 Luyện Tiếng Anh Lớp 7

Web học từ vựng, luyện phát âm và đặt câu tiếng Anh lớp 7, bám theo chương trình SGK **Global Success** (12 Unit, dùng trong chương trình GDPT 2018). Thiết kế dành cho học sinh trình độ **A1**, chưa biết nhiều và còn phát âm sai.

Chạy hoàn toàn bằng HTML/CSS/JavaScript thuần (không cần cài đặt, không cần build) — có thể mở trực tiếp bằng trình duyệt hoặc deploy miễn phí lên **GitHub Pages**.

## Tính năng

- **📚 Học từ mới**: Flashcard từng từ — nghĩa tiếng Việt, phiên âm IPA, câu ví dụ, nút nghe phát âm chuẩn (Text-to-Speech).
- **🎤 Luyện phát âm**: Nghe mẫu rồi nói theo bằng micro, hệ thống tự chấm điểm độ chính xác (dùng Web Speech API — khuyên dùng Google Chrome).
- **✍️ Luyện đặt câu**: Sắp xếp từ thành câu đúng + điền từ vào chỗ trống.
- **🧩 Bài tập ôn tập**: Tự động sinh 10 câu trắc nghiệm mỗi lượt (nghĩa của từ, nghe-chọn từ, điền câu), chấm điểm ngay.
- **📊 Theo dõi tiến độ**: Lưu tiến độ học theo từng Unit trong trình duyệt (localStorage), không cần tài khoản.
- 180 từ vựng, 12 Unit theo đúng chủ đề SGK: Hobbies, Healthy living, Community service, Music and arts, Food and drink, A visit to a school, Traffic, Films, Festivals around the world, Energy sources, Travelling in the future, English speaking countries.

## Cấu trúc thư mục

```
english7-app/
├── index.html          # Trang chính
├── css/style.css        # Giao diện
├── js/
│   ├── data.js          # Dữ liệu từ vựng 12 Unit
│   ├── storage.js        # Lưu tiến độ học (localStorage)
│   ├── speech.js         # Phát âm mẫu (TTS) + nhận diện giọng nói (STT)
│   ├── flashcard.js       # Module Học từ mới
│   ├── pronunciation.js   # Module Luyện phát âm
│   ├── sentence.js       # Module Đặt câu
│   ├── quiz.js           # Module Bài tập ôn tập
│   └── app.js            # Điều hướng chính
└── README.md
```

## Cách chạy thử ngay trên máy (trước khi đưa lên GitHub)

Cách đơn giản nhất: double-click file `index.html` để mở bằng trình duyệt.

> Lưu ý: tính năng **Luyện phát âm** (micro) hoạt động tốt nhất khi trang được phục vụ qua `http://` hoặc `https://` (không phải mở file trực tiếp `file://`) và dùng trình duyệt **Google Chrome**. Nếu mở trực tiếp file mà không ghi được giọng nói, hãy làm theo bước deploy GitHub Pages bên dưới — khi đó trang sẽ chạy qua `https://`, mọi tính năng hoạt động đầy đủ.

## 🚀 Hướng dẫn đưa lên GitHub Pages (có link public, miễn phí)

### Bước 1: Tạo tài khoản & repository trên GitHub
1. Truy cập [github.com](https://github.com) và đăng nhập (hoặc đăng ký nếu chưa có tài khoản).
2. Bấm nút **"+"** góc trên bên phải → **"New repository"**.
3. Đặt tên repo, ví dụ: `english7-app` (không dấu, không khoảng trắng).
4. Chọn **Public**, **không** tick "Add a README file" (vì mình đã có sẵn).
5. Bấm **Create repository**.

### Bước 2: Đẩy (push) code lên GitHub
Mở Terminal (hoặc Git Bash trên Windows) tại thư mục `english7-app`, chạy lần lượt:

```bash
git init
git add .
git commit -m "Tạo web luyện tiếng Anh lớp 7"
git branch -M main
git remote add origin https://github.com/<TEN-TAI-KHOAN-GITHUB>/english7-app.git
git push -u origin main
```

> Thay `<TEN-TAI-KHOAN-GITHUB>` bằng tên tài khoản GitHub của bạn. Nếu được hỏi đăng nhập, dùng tên tài khoản và **Personal Access Token** (GitHub không còn cho dùng mật khẩu thường để push qua HTTPS) — tạo token tại: GitHub → Settings → Developer settings → Personal access tokens.

### Bước 3: Bật GitHub Pages
1. Vào repo vừa tạo trên GitHub → tab **Settings**.
2. Chọn mục **Pages** ở thanh bên trái.
3. Ở phần **Build and deployment** → **Source**, chọn **Deploy from a branch**.
4. Chọn branch **main**, thư mục **/ (root)** → bấm **Save**.
5. Đợi khoảng 1 phút, GitHub sẽ hiện link dạng:
   `https://<TEN-TAI-KHOAN-GITHUB>.github.io/english7-app/`
6. Mở link đó trên điện thoại hoặc máy tính là bé có thể học ngay!

### Cập nhật web sau này
Mỗi khi bạn sửa file (thêm từ vựng, đổi giao diện...), chỉ cần chạy:
```bash
git add .
git commit -m "Cập nhật nội dung"
git push
```
GitHub Pages sẽ tự cập nhật sau khoảng 1 phút.

## Mở rộng thêm (gợi ý)

- Thêm từ vựng: mở `js/data.js`, thêm vào mảng `words` của Unit tương ứng theo đúng cấu trúc đã có.
- Thêm Unit mới: copy một khối `{ id, title, titleVi, words: [...] }` trong `VOCAB_DATA.units` và chỉnh sửa.
- Đổi màu giao diện: chỉnh các biến màu ở đầu file `css/style.css` (phần `:root`).

## Lưu ý về trình duyệt

- Tính năng **nghe phát âm** (loa 🔊) dùng Web Speech API `speechSynthesis`, hoạt động trên hầu hết trình duyệt hiện đại.
- Tính năng **luyện nói** (🎤) dùng `SpeechRecognition`, hiện **chỉ được hỗ trợ tốt trên Google Chrome** (máy tính và Android). Safari/iOS có hỗ trợ hạn chế hoặc không hỗ trợ — nếu không dùng được, bé vẫn luyện được các phần còn lại bình thường.
