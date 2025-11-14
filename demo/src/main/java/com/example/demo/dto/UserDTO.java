package com.example.demo.dto;

import java.io.Serializable;
import java.util.Objects;

/**
 * DTO (Data Transfer Object) cho User.
 * Dùng để truyền tải thông tin User một cách an toàn (không lộ password)
 * giữa Service, Controller và Frontend.
 */
public class UserDTO implements Serializable {
    private static final long serialVersionUID = 1L;

    private Long id;
    private String username;
    private String role; // Ví dụ: "ROLE_USER", "ROLE_ADMIN"

    // --- THÊM TRƯỜNG MỚI ---
    private String fullName;
    private String phoneNumber;
    // --- KẾT THÚC THÊM MỚI ---

    // Constructor rỗng (bắt buộc cho nhiều thư viện)
    public UserDTO() {
    }

    // Constructor đầy đủ (tiện lợi) - ĐÃ CẬP NHẬT
    public UserDTO(Long id, String username, String role, String fullName, String phoneNumber) {
        this.id = id;
        this.username = username;
        this.role = role;
        this.fullName = fullName;
        this.phoneNumber = phoneNumber;
    }

    // --- GETTERS ---
    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getRole() {
        return role;
    }

    // --- THÊM GETTERS MỚI ---
    public String getFullName() {
        return fullName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }
    // --- KẾT THÚC GETTERS MỚI ---


    // --- SETTERS ---
    public void setId(Long id) {
        this.id = id;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setRole(String role) {
        this.role = role;
    }

    // --- THÊM SETTERS MỚI ---
    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    // --- KẾT THÚC SETTERS MỚI ---


    // --- equals, hashCode, toString (ĐÃ CẬP NHẬT) ---
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        UserDTO userDTO = (UserDTO) o;
        return Objects.equals(id, userDTO.id) &&
               Objects.equals(username, userDTO.username) &&
               Objects.equals(role, userDTO.role) &&
               Objects.equals(fullName, userDTO.fullName) && // Thêm
               Objects.equals(phoneNumber, userDTO.phoneNumber); // Thêm
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, username, role, fullName, phoneNumber); // Thêm
    }

    @Override
    public String toString() {
        return "UserDTO{" +
                "id=" + id +
                ", username='" + username + '\'' +
                ", role='" + role + '\'' +
                ", fullName='" + fullName + '\'' + // Thêm
                ", phoneNumber='" + phoneNumber + '\'' + // Thêm
                '}';
    }
}