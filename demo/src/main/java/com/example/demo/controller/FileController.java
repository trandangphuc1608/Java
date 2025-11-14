package com.example.demo.controller;

import com.example.demo.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

/**
 * Controller này xử lý các API liên quan đến file.
 * Hiện tại chỉ có chức năng upload.
 */
@RestController
@RequestMapping("/api") // Đặt URL gốc là /api
public class FileController {

    private final FileStorageService fileStorageService;

    // Tiêm (Inject) FileStorageService
    public FileController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    /**
     * API để upload một file.
     * Frontend sẽ gọi POST /api/upload với dữ liệu 'multipart/form-data'
     *
     * @param file Dữ liệu file được gửi lên với key là "file"
     * @return JSON chứa đường dẫn URL đầy đủ (ví dụ: { "imageUrl": "/uploads/uuid-abc-123.png" })
     */
    @PostMapping("/upload")
    public ResponseEntity<?> uploadFile(@RequestParam("file") MultipartFile file) {

        // 1. Gọi Service để lưu file và lấy về tên file duy nhất đã lưu
        String storedFilename = fileStorageService.store(file);

        // 2. Tạo đường dẫn URL đầy đủ (thêm /uploads/ vào trước)
        // Đây là đường dẫn mà StaticResourceConfig sẽ phục vụ
        String imageUrl = "/uploads/" + storedFilename;

        // 3. Trả về JSON chứa đường dẫn URL
        // Đổi key từ "fileName" thành "imageUrl" để ProductForm (frontend) nhận diện
        Map<String, String> response = Map.of("imageUrl", imageUrl);

        // 4. Trả về 200 OK
        return ResponseEntity.ok(response);
    }
}