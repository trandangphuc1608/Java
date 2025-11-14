# PhucShop Giao diện (Frontend React)

Đây là giao diện người dùng (frontend) cho dự án PhucShop, được xây dựng bằng React.

## 1. Yêu cầu hệ thống

-   [Node.js](https://nodejs.org/) (phiên bản 16.x trở lên)
-   `npm` (thường đi kèm với Node.js)
-   Backend Spring Boot **phải đang chạy** tại `http://localhost:8081`.

## 2. Hướng dẫn Cài đặt & Cấu hình

### A. Cài đặt

1.  Clone repository này.
2.  Mở terminal tại thư mục gốc `react-shop`.
3.  Chạy lệnh `npm install` để cài đặt tất cả các thư viện từ `package.json`.

### B. Cấu hình (Quan trọng)

Đảm bảo backend của bạn đang chạy trên đúng cổng. Code frontend này được cấu hình để kết nối với `http://localhost:8081`.

Nếu backend của bạn chạy ở cổng khác, bạn cần cập nhật 2 vị trí:

1.  **File `src/api/axiosClient.js`:**
    * Sửa dòng `baseURL: 'http://localhost:8081/api'`.
2.  **File `src/pages/HomePage.js` và các file khác (nếu có):**
    * Sửa hàm `getImageUrl` để trỏ đúng cổng (ví dụ: `return 'http://localhost:8081' + imgUrl;`).

## 3. Chạy Ứng dụng

1.  Mở terminal tại thư mục gốc `react-shop`.
2.  Chạy lệnh: `npm start`
3.  Mở trình duyệt và truy cập `http://localhost:3000`.

## 4. Các Tính năng / Trang chính

-   **Trang chủ (`/`):** Slider, danh mục, sản phẩm nổi bật, tìm kiếm (trên header).
-   **Đăng nhập User (`/login`):** Dành cho khách hàng.
-   **Đăng nhập Admin (`/admin/login`):** Dành cho quản trị viên.
-   **Trang sản phẩm (`/products`):** Giao diện lưới (Grid) cho User với Lọc/Sắp xếp nâng cao.
-   **Trang chi tiết (`/products/:id`):** Thư viện ảnh, chọn số lượng, Thêm vào giỏ, Mua ngay.
-   **Trang Hồ sơ (`/profile`):** Giao diện dashboard cho phép User quản lý Thông tin, Địa chỉ, Đơn hàng, Yêu thích.
-   **Thanh toán (`/checkout`):** Tự động điền thông tin từ Hồ sơ, tóm tắt đơn hàng.
-   **Giao diện Admin:**
    -   Quản lý Sản phẩm (CRUD, Popup Modal)
    -   Quản lý Danh mục
    -   Quản lý Người dùng (Sửa Role, Reset Pass)
    -   Quản lý Đơn hàng (Cập nhật trạng thái)