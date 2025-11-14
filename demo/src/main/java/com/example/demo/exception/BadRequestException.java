package com.example.demo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Exception tùy chỉnh cho các lỗi 400 Bad Request (ví dụ: username đã tồn tại).
 * Kế thừa RuntimeException để không cần phải khai báo 'throws'.
 */
@ResponseStatus(HttpStatus.BAD_REQUEST) // Tự động trả về 400 khi exception này không bị bắt
public class BadRequestException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public BadRequestException(String message) {
        super(message);
    }

    public BadRequestException(String message, Throwable cause) {
        super(message, cause);
    }
}
