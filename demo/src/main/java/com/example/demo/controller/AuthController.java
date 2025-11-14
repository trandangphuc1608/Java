package com.example.demo.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority; // Import thêm
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping; // Import PostMapping nếu cần cho /register
import org.springframework.web.bind.annotation.RequestBody; // Import RequestBody nếu cần cho /register
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.userdetails.UserDetails;

import com.example.demo.dto.RegisterRequest; // Import nếu cần cho /register
import com.example.demo.dto.UserDTO;       // Import nếu cần cho /register
import com.example.demo.service.UserService; // Import nếu cần cho /register

import jakarta.validation.Valid; // Import nếu cần cho /register

import java.util.List; // Import List
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors; // Import Collectors

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    // Inject UserService nếu bạn đã tạo API register
    private final UserService userService; 

    // Constructor Injection (cách tốt nhất để inject)
    public AuthController(UserService userService) {
        this.userService = userService;
    }

    /**
     * API này dùng để lấy thông tin user đang đăng nhập.
     * SỬA LỖI: Đảm bảo trả về authorities là List<String>.
     */
    @GetMapping("/me")
    public ResponseEntity<?> getLoggedInUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body("No user authenticated");
        }

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();

        // LẤY DANH SÁCH QUYỀN DƯỚI DẠNG CHUỖI (ĐÂY LÀ PHẦN SỬA)
        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority) // Lấy chuỗi tên quyền (vd: "ROLE_ADMIN")
                .collect(Collectors.toList());      // Gom thành List<String>

        Map<String, Object> userData = new HashMap<>();
        userData.put("username", userDetails.getUsername());
        userData.put("authorities", roles); // Bây giờ trả về là ["ROLE_ADMIN"]

        return ResponseEntity.ok(userData);
    }

    /**
     * API Đăng ký (nếu bạn đã thêm từ các bước trước)
     */
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        try {
            UserDTO registeredUser = userService.register(registerRequest);
            // Có thể trả về 201 Created hoặc 200 OK tùy thiết kế
            return ResponseEntity.ok(registeredUser); 
        } catch (RuntimeException e) { 
            // Bắt lỗi nếu username đã tồn tại (ném từ Service)
            // GlobalExceptionHandler sẽ bắt lỗi cụ thể hơn nếu có
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}

