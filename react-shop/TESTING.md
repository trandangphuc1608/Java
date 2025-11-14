# Checklist Kiểm thử Thủ công (Manual Test Checklist)

## 1. Luồng Xác thực (Authentication)

- [ ] **Đăng ký:**
  - [ ] Thử đăng ký tài khoản mới (ví dụ: `user_test_01`).
  - [ ] **Test Lỗi:** Thử đăng ký lại với tên `user_test_01` -> Mong đợi: Báo lỗi "Username đã tồn tại".
  - [ ] Thử đăng ký với mật khẩu dưới 6 ký tự -> Mong đợi: Báo lỗi.
  - [ ] Thử đăng ký với mật khẩu không khớp -> Mong đợi: Báo lỗi.

- [ ] **Đăng nhập User:**
  - [ ] Đăng nhập bằng tài khoản `user`.
  - [ ] Mong đợi: Chuyển hướng về Trang chủ (`/`), Header hiển thị icon ❤️ và 👤.
  - [ ] **Test Lỗi:** Đăng nhập sai mật khẩu -> Mong đợi: Báo lỗi "Sai tên đăng nhập hoặc mật khẩu".

- [ ] **Đăng nhập Admin:**
  - [ ] Vào trang `/admin/login`.
  - [ ] Đăng nhập bằng tài khoản `admin`.
  - [ ] Mong đợi: Header chuyển sang màu xanh (Admin Panel), hiển thị các link "Quản lí...".
  - [ ] **Test Lỗi:** Thử đăng nhập bằng tài khoản `user` -> Mong đợi: Báo lỗi "Tài khoản không có quyền quản trị".

- [ ] **Đăng xuất:**
  - [ ] Nhấn "Đăng xuất" từ cả tài khoản User và Admin.
  - [ ] Mong đợi: Chuyển hướng về `/login`, header hiển thị "Login/Register".

## 2. Luồng Trang chủ & Sản phẩm (User)

- [ ] **Trang chủ:**
  - [ ] Tải trang chủ (`/`) -> Mong đợi: Slider banner tự chạy, "Sản phẩm Nổi bật" và "Hàng Mới về" hiển thị.
- [ ] **Tìm kiếm:**
  - [ ] Gõ "iPhone" vào thanh tìm kiếm Header.
  - [ ] Mong đợi: Gợi ý (suggestions) xổ xuống.
  - [ ] Nhấn Enter hoặc click gợi ý.
  - [ ] Mong đợi: Trang chủ ẩn Slider và hiển thị kết quả tìm kiếm.
  - [ ] Xóa chữ trong thanh tìm kiếm và nhấn Enter -> Mong đợi: Quay lại trang chủ bình thường.
- [ ] **Trang sản phẩm (`/products`):**
  - [ ] Lọc theo Danh mục (ví dụ: "OPPO") -> Mong đợi: Grid chỉ hiển thị sản phẩm OPPO.
  - [ ] Sắp xếp "Giá tăng dần" -> Mong đợi: Sản phẩm rẻ nhất lên đầu.
  - [ ] Sắp xếp "Giá giảm dần" -> Mong đợi: Sản phẩm đắt nhất lên đầu.
- [ ] **Trang chi tiết:**
  - [ ] Click vào 1 sản phẩm.
  - [ ] Mong đợi: Hiển thị đúng ảnh, tên, giá.
  - [ ] Tăng số lượng lên 2, nhấn "Thêm vào giỏ" -> Mong đợi: Thông báo thêm 2 sản phẩm.
  - [ ] Nhấn "Mua ngay" -> Mong đợi: Chuyển đến trang Giỏ hàng.

## 3. Luồng Yêu thích (User)

- [ ] **Thêm/Xóa:**
  - [ ] Ở Trang chủ, nhấn icon `♡` trên 1 sản phẩm -> Mong đợi: Icon đổi thành `❤️`.
  - [ ] Vào trang Yêu thích (`/wishlist`) -> Mong đợi: Thấy sản phẩm đó.
  - [ ] Nhấn icon `❤️` trên sản phẩm đó (ở trang Yêu thích).
  - [ ] Mong đợi: Sản phẩm biến mất khỏi trang Yêu thích.

## 4. Luồng Thanh toán (User)

- [ ] **Giỏ hàng (`/cart`):**
  - [ ] Đảm bảo có sản phẩm. Nhấn "Đặt hàng (Checkout)".
  - [ ] Mong đợi: Chuyển đến trang `/checkout`.
- [ ] **Thanh toán (`/checkout`):**
  - [ ] Mong đợi: Form tự điền Tên, SĐT, Địa chỉ mặc định (nếu có).
  - [ ] **Test lỗi:** Nhấn "Xác nhận Thanh toán" khi chưa điền đủ -> Mong đợi: Báo lỗi yêu cầu điền đủ.
  - [ ] Điền đủ thông tin, chọn "COD" và "Xác nhận Thanh toán".
  - [ ] Mong đợi: Báo "Đặt hàng thành công!" và chuyển đến trang Lịch sử đơn hàng (`/orders`).

## 5. Luồng Admin

- [ ] **Quản lý Sản phẩm:**
  - [ ] Nhấn "Tạo mới" -> Popup hiện ra.
  - [ ] Điền thông tin, chọn ảnh -> Nhấn "Tạo mới" -> Mong đợi: Sản phẩm mới xuất hiện trong bảng.
  - [ ] Nhấn "Edit" một sản phẩm -> Popup hiện ra.
  - [ ] Sửa giá -> Nhấn "Cập nhật" -> Mong đợi: Giá được cập nhật.
  - [ ] Nhấn "Delete" -> Mong đợi: Xóa thành công.
- [ ] **Quản lý User:**
  - [ ] Vào trang `/manage-users`.
  - [ ] Nhấn "Edit" tài khoản `user`.
  - [ ] Đổi "Role" thành "ADMIN".
  - [ ] Đăng xuất và đăng nhập lại bằng `user` -> Mong đợi: `user` thấy Header Admin.
  - [ ] Nhấn "Delete" (thử xóa 1 user) -> Mong đợi: Xóa thành công.
- [ ] **Quản lý Đơn hàng:**
  - [ ] Vào trang `/manage-orders`.
  - [ ] Tìm đơn hàng mới nhất (vừa đặt ở Luồng 4).
  - [ ] Đổi trạng thái từ "PENDING" sang "PROCESSING" -> Mong đợi: Cập nhật thành công.