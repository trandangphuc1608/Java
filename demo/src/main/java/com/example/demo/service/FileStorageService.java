package com.example.demo.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.PostConstruct;

@Service
public class FileStorageService {

    /**
     * Nơi lưu trữ file, đọc từ application.properties
     * Ví dụ: D:/Java/26-9/uploads
     */
    private final Path rootLocation;

    // Inject giá trị từ application.properties
    public FileStorageService(@Value("${file.upload-dir}") String uploadDir) {
        // Khởi tạo đường dẫn gốc
        this.rootLocation = Paths.get(uploadDir);
    }

    /**
     * Hàm này được Spring gọi một lần ngay sau khi Service được khởi tạo.
     * Dùng để tạo thư mục uploads nếu nó chưa tồn tại.
     */
    @PostConstruct
    public void init() {
        try {
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize storage location", e);
        }
    }

    /**
     * Lưu file được upload.
     * @param file File nhận từ request
     * @return Tên file duy nhất đã được lưu (ví dụ: "abc-123.png")
     */
    public String store(MultipartFile file) {
        try {
            // Kiểm tra file rỗng
            if (file.isEmpty()) {
                throw new RuntimeException("Failed to store empty file.");
            }

            // Lấy tên file gốc (ví dụ: "my-image.png")
            String originalFilename = file.getOriginalFilename();
            if (originalFilename == null) {
                throw new RuntimeException("File has no original filename.");
            }

            // Lấy phần mở rộng (extension) của file (ví dụ: ".png")
            String extension = "";
            int i = originalFilename.lastIndexOf('.');
            if (i > 0) {
                extension = originalFilename.substring(i);
            }

            // Tạo tên file duy nhất (ví dụ: 550e8400-e29b-41d4-a716-446655440000.png)
            // Điều này giúp tránh trùng tên file và các vấn đề bảo mật
            String storedFilename = UUID.randomUUID().toString() + extension;

            // Đường dẫn lưu file đầy đủ (ví dụ: D:/Java/26-9/uploads/550e8400...png)
            Path destinationFile = this.rootLocation.resolve(Paths.get(storedFilename))
                                                    .normalize().toAbsolutePath();

            // Kiểm tra bảo mật: Đảm bảo file không bị lưu ra ngoài thư mục upload
            if (!destinationFile.getParent().equals(this.rootLocation.toAbsolutePath())) {
                throw new RuntimeException("Cannot store file outside current directory.");
            }

            // Thực hiện copy file vào thư mục đích
            try (InputStream inputStream = file.getInputStream()) {
                Files.copy(inputStream, destinationFile, StandardCopyOption.REPLACE_EXISTING);
            }

            // Trả về tên file đã lưu (để lưu vào CSDL)
            return storedFilename;

        } catch (IOException e) {
            // Xử lý lỗi I/O (Input/Output)
            throw new RuntimeException("Failed to store file.", e);
        }
    }
}

