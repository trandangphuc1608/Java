# PhucShop API (Backend Spring Boot)

Đây là máy chủ (backend) REST API cho dự án PhucShop, được xây dựng bằng Spring Boot, Spring Security và JPA (Hibernate).

## 1. Yêu cầu hệ thống

-   **Java 21**
-   **Maven 3.x**
-   **MySQL** 

## 2. Hướng dẫn Cài đặt & Cấu hình

### A. Cài đặt

1.  Clone repository này.
2.  Mở dự án bằng IDE của bạn (ví dụ: IntelliJ, VS Code).
3.  Đảm bảo Maven tải về tất cả các thư viện (dependencies) trong file `pom.xml`.

### B. Cấu hình Database

Tạo một file trong `demo/src/main/resources/` tên là `application.properties` và thêm nội dung sau (thay thế bằng thông tin của bạn):

```properties
# --- Cấu hình Database (MySQL) ---
spring.datasource.url=jdbc:mysql://localhost:3306/phucshop_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_mysql_password_here
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# --- Cấu hình JPA/Hibernate ---
spring.jpa.hibernate.ddl-auto=update
# (Dùng 'update' để tự động cập nhật bảng khi bạn thay đổi Entity)
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# --- Cấu hình Thư mục Upload Ảnh (BẮT BUỘC) ---
# (Thay thế bằng đường dẫn tuyệt đối trên máy của bạn)
# Ví dụ cho Windows:
file.upload-dir=D:/Java/26-9/uploads
# Ví dụ cho macOS/Linux:
# file.upload-dir=/Users/phuc/dev/uploads