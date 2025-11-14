package com.example.demo.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.util.HashMap;
import java.util.Map;

/**
 * Bộ xử lý Exception toàn cục, "bắt" các lỗi và
 * chuyển đổi chúng thành ErrorResponse (JSON) thân thiện.
 */
@RestControllerAdvice // Đánh dấu đây là "cái lưới" bắt lỗi cho tất cả @RestController
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    /**
     * Bắt lỗi 404 (Không tìm thấy) mà Service ném ra.
     * Ví dụ: productService.findById(id).orElseThrow(() -> new ResourceNotFoundException(...))
     */
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleResourceNotFoundException(ResourceNotFoundException ex) {
        
        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.NOT_FOUND.value(), ex.getMessage());
        return new ResponseEntity<>(errorResponse, HttpStatus.NOT_FOUND);
    }

    /**
     * Bắt lỗi 400 (Bad Request) - Lỗi validation từ DTO.
     * Xảy ra khi @Valid trên @RequestBody thất bại (ví dụ: @NotBlank, @PositiveOrZero)
     */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {

        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.BAD_REQUEST.value(), "Validation Failed", errors);
        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
    }

    /**
     * Bắt lỗi 409 (Conflict) - Lỗi vi phạm ràng buộc CSDL.
     * Xảy ra khi vi phạm @Column(unique=true) (ví dụ: trùng username)
     */
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponse> handleDataIntegrityViolationException(DataIntegrityViolationException ex) {
        
        // Bạn có thể kiểm tra ex.getMessage() để biết lỗi unique hay lỗi khóa ngoại
        String message = "Data integrity violation. Perhaps a unique constraint was violated (e.g., duplicate username).";
        
        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.CONFLICT.value(), message);
        return new ResponseEntity<>(errorResponse, HttpStatus.CONFLICT);
    }

    /**
     * Bắt tất cả các lỗi 500 (Internal Server Error) khác.
     * Đây là "cái lưới" cuối cùng để tránh lộ stack trace cho client.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGlobalException(Exception ex) {
        
        // Log lỗi này ra console (quan trọng cho việc debug)
        ex.printStackTrace(); 
        
        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR.value(), "An unexpected internal server error occurred.");
        return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
