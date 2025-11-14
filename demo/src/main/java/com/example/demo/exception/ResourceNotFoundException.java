package com.example.demo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Exception tùy chỉnh cho lỗi 404 Not Found.
 * Kế thừa từ RuntimeException để không phải check (try-catch) ở mọi nơi.
 */
@ResponseStatus(HttpStatus.NOT_FOUND) // Đánh dấu exception này sẽ trả về 404
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }

    public ResourceNotFoundException(String resourceName, String fieldName, Object fieldValue) {
        // Tạo một thông báo lỗi chuẩn
        // Ví dụ: "Product not found with id : 1"
        super(String.format("%s not found with %s : '%s'", resourceName, fieldName, fieldValue));
    }
}
