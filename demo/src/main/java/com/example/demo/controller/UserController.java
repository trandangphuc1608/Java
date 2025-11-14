// src/main/java/com/example/demo/controller/UserController.java
package com.example.demo.controller;

import com.example.demo.dto.UserDTO;
import com.example.demo.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// --- THÊM IMPORT MỚI ---
import org.springframework.security.core.Authentication;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    public UserController(UserService userService) {
        this.userService = userService;
    }

    /**
     * (Admin) API này trả về danh sách tất cả UserDTO
     */
    @GetMapping
    public List<UserDTO> getAll() {
        return userService.findAll();
    }

    /**
     * (Admin) API để Admin cập nhật thông tin (username/role/profile)
     */
    @PutMapping("/{id}")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @Valid @RequestBody UserDTO userDTO) {
        UserDTO updatedUser = userService.updateUser(id, userDTO);
        return ResponseEntity.ok(updatedUser);
    }

    /**
     * (Admin) API để Admin reset mật khẩu
     */
    @PutMapping("/{id}/password")
    public ResponseEntity<Void> updateUserPassword(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        String newPassword = payload.get("newPassword");
        // (Validation cơ bản, Service sẽ validate kỹ hơn)
        if (newPassword == null || newPassword.isBlank()) {
             return ResponseEntity.badRequest().build();
        }
        userService.updateUserPassword(id, newPassword);
        return ResponseEntity.ok().build();
    }

    /**
     * (Admin) API để Admin xóa user
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build(); // Trả về 204 No Content
    }

    // --- THÊM 2 ENDPOINT MỚI CHO PROFILE CÁ NHÂN ---

    /**
     * (User) Lấy thông tin profile của user đang đăng nhập
     */
    @GetMapping("/me")
    public ResponseEntity<UserDTO> getMyProfile(Authentication auth) {
        if (auth == null) {
            return ResponseEntity.status(401).build(); // Không được xác thực
        }
        return ResponseEntity.ok(userService.getMyProfile(auth.getName()));
    }

    /**
     * (User) Cập nhật thông tin profile (fullName, phoneNumber)
     */
    @PutMapping("/me")
    public ResponseEntity<UserDTO> updateMyProfile(@Valid @RequestBody UserDTO dto, Authentication auth) {
        if (auth == null) {
            return ResponseEntity.status(401).build(); // Không được xác thực
        }
        return ResponseEntity.ok(userService.updateMyProfile(auth.getName(), dto));
    }
}