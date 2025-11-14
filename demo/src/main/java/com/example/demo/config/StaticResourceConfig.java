package com.example.demo.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Cấu hình này dùng để "phục vụ" (serve) các file tĩnh (như ảnh upload)
 * từ một thư mục bên ngoài thư mục của dự án.
 */
@Configuration
public class StaticResourceConfig implements WebMvcConfigurer {

    /**
     * Đọc đường dẫn thư mục upload từ file application.properties
     * Ví dụ: D:/Java/26-9/uploads
     */
    @Value("${file.upload-dir}")
    private String uploadDir;

    /**
     * Ghi đè phương thức addResourceHandlers.
     * Ánh xạ URL '/uploads/**' tới thư mục vật lý trên ổ đĩa.
     */
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Ánh xạ URL /uploads/**
        registry.addResourceHandler("/uploads/**")
                // Chỉ định vị trí thư mục vật lý trên ổ đĩa
                // "file:" là prefix bắt buộc để trỏ đến file system
                .addResourceLocations("file:" + uploadDir + "/");
    }
}

