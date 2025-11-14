// src/main/java/com/example/demo/service/UserService.java
package com.example.demo.service;

import com.example.demo.dto.RegisterRequest;
import com.example.demo.dto.UserDTO;
import java.util.List;

public interface UserService {

    /**
     * Lấy danh sách tất cả người dùng
     * @return Danh sách UserDTO (an toàn, không chứa password)
     */
    List<UserDTO> findAll();

    /**
     * Đăng ký một tài khoản người dùng mới
     * @param registerRequest DTO chứa username và password
     * @return UserDTO của người dùng vừa được tạo
     */
    UserDTO register(RegisterRequest registerRequest);

    /**
     * Cập nhật thông tin (username, role) cho user (dùng bởi Admin).
     * @param id ID của user
     * @param userDTO DTO chứa thông tin mới (username, role)
     * @return UserDTO đã cập nhật
     */
    UserDTO updateUser(Long id, UserDTO userDTO);

    /**
     * Đặt lại mật khẩu cho user (dùng bởi Admin).
     * @param id ID của user
     * @param newPassword Mật khẩu mới (chưa mã hóa)
     */
    void updateUserPassword(Long id, String newPassword);

    /**
     * Xóa một user (dùng bởi Admin).
     * @param id ID của user cần xóa
     */
    void deleteUser(Long id);

    // --- THÊM 2 HÀM MỚI ---

    /**
     * Lấy thông tin profile của user đang đăng nhập.
     * @param username Tên username (lấy từ security context)
     * @return UserDTO (bao gồm fullName, phoneNumber)
     */
    UserDTO getMyProfile(String username);

    /**
     * Cập nhật thông tin profile (fullName, phoneNumber) của user đang đăng nhập.
     * @param username Tên username (lấy từ security context)
     * @param profileDto DTO chứa thông tin mới
     * @return UserDTO đã cập nhật
     */
    UserDTO updateMyProfile(String username, UserDTO profileDto);
}