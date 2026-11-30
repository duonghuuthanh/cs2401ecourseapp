# Ứng dụng Khóa học Trực tuyến (eCourseApp)

Dự án này là một ứng dụng di động hỗ trợ học tập trực tuyến (e-learning), cho phép người dùng tìm kiếm, xem thông tin và tham gia các khóa học một cách tiện lợi. Hệ thống được phát triển theo mô hình Client-Server với sự phân tách hoàn toàn giữa Backend API và Frontend Mobile Application.

## 🛠️ Công nghệ sử dụng

Ứng dụng được xây dựng dựa trên sự kết hợp giữa các công nghệ hiện đại:

* **Backend:** **Python** kết hợp **Django REST Framework (DRF)** đóng vai trò xây dựng hệ thống API endpoints bảo mật, quản lý cơ sở dữ liệu và xử lý các logic nghiệp vụ.
* **Frontend:** **React Native** giúp phát triển ứng dụng di động đa nền tảng (iOS & Android) với giao diện mượt mà và trải nghiệm người dùng tối ưu.
* **Cơ sở dữ liệu:** Tích hợp với **SQLite** (môi trường phát triển) hoặc **PostgreSQL / MySQL** (môi trường production) để lưu trữ thông tin người dùng, khóa học, bài học và tương tác.

---

## ✨ Tính năng chính

### 1. Phía Người dùng (Mobile App)
* **Trang chủ & Danh mục:** Hiển thị danh sách các khóa học đang hoạt động (`active=True`), phân loại theo danh mục để người dùng dễ dàng tìm kiếm.
* **Danh sách bài học:** Xem chi tiết danh sách các bài học thuộc về một khóa học cụ thể khi nhấn chọn từ màn hình chính.
* **Chi tiết bài học:** Hiển thị nội dung chi tiết của bài học, số lượt xem (tự động tăng khi truy cập) và danh sách các bình luận liên quan.
* **Tương tác & Thảo luận:** Cho phép người dùng đã đăng nhập thực hiện các thao tác:
  * Viết bình luận (comment) dưới mỗi bài học.
  * Thả tim hoặc thích (like) bài học.
  * Đánh giá chất lượng bài học (rating).
* **Quản lý tài khoản:** Đăng ký, đăng nhập và xác thực người dùng thông qua Token bảo mật.

### 2. Phía Quản trị (Admin Dashboard)
* Quản lý danh mục, khóa học, bài học và nội dung đa phương tiện.
* Quản lý thông tin tài khoản người dùng và kiểm duyệt các bình luận, đánh giá.

---

## 🏗️ Cấu trúc thư mục dự án

```text
cs2401ecourseapp/
├── backend/               # Mã nguồn Django REST Framework
│   ├── manage.py          # Lệnh quản trị dự án Django
│   ├── ecourseapp/        # Cấu hình dự án chính
│   └── courses/           # App quản lý khóa học (Models, Views, Serializers, Admin)
└── frontend/              # Mã nguồn ứng dụng di động React Native
    ├── App.js             # Thành phần chính của ứng dụng
    ├── src/               # Thư mục chứa source code (Components, Screens, Utils)
    └── package.json       # Quản lý các thư viện Frontend
```

---

## 🚀 Hướng dẫn cài đặt nhanh

### 1. Khởi chạy Backend (Django)
1. Di chuyển vào thư mục backend và tạo môi trường ảo:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # Trên Windows dùng: venv\Scripts\activate
   ```
2. Cài đặt các thư viện cần thiết:
   ```bash
   pip install -r requirements.txt
   ```
3. Tạo dữ liệu và khởi chạy server:
   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

### 2. Khởi chạy Frontend (React Native)
1. Di chuyển vào thư mục frontend và cài đặt các dependencies:
   ```bash
   cd frontend
   npm install  # hoặc yarn install
   ```
2. Khởi chạy ứng dụng với Expo hoặc React Native CLI:
   ```bash
   npx expo start  # hoặc npm start
   ```
