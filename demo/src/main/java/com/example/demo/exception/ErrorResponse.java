package com.example.demo.exception;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * DTO (khuôn) chuẩn để trả về thông báo lỗi
 */
@JsonInclude(JsonInclude.Include.NON_NULL) // Chỉ đưa vào JSON các trường không null
public class ErrorResponse {

    private final int status;
    private final String message;
    private final LocalDateTime timestamp;
    
    // Dùng cho lỗi validation (400 Bad Request)
    private Map<String, String> validationErrors;

    // Constructor cho lỗi chung
    public ErrorResponse(int status, String message) {
        this.status = status;
        this.message = message;
        this.timestamp = LocalDateTime.now();
    }

    // Constructor cho lỗi validation
    public ErrorResponse(int status, String message, Map<String, String> validationErrors) {
        this.status = status;
        this.message = message;
        this.timestamp = LocalDateTime.now();
        this.validationErrors = validationErrors;
    }

    // Getters
    public int getStatus() { return status; }
    public String getMessage() { return message; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public Map<String, String> getValidationErrors() { return validationErrors; }
}
