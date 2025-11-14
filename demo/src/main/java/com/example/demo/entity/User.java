// src/main/java/com/example/demo/entity/User.java
package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;
import jakarta.persistence.FetchType;

import java.io.Serializable; // Thêm
import java.util.List;
import java.util.ArrayList;
import java.util.Objects; // Thêm

@Entity
@Table(name = "users")
public class User implements Serializable { // Thêm Serializable
    
    private static final long serialVersionUID = 1L; // Thêm

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false) 
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;

    // --- THÊM 2 TRƯỜNG MỚI ---
    @Column(name = "full_name") // Tên cột trong DB
    private String fullName;

    @Column(name = "phone_number", length = 20) // Tên cột trong DB
    private String phoneNumber;
    // --- KẾT THÚC THÊM MỚI ---

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<WishlistItem> wishlistItems = new ArrayList<>();

    // Constructor rỗng
    public User() {
    }

    // Constructor tiện lợi
    public User(String username, String password, String role) {
        this.username = username;
        this.password = password;
        this.role = role;
    }

    // --- GETTERS/SETTERS CŨ ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    
    // --- GETTERS/SETTERS MỚI ---
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    // --- KẾT THÚC GETTERS/SETTERS MỚI ---

    // (Getters/Setters và Helpers cho Wishlist giữ nguyên)
    public List<WishlistItem> getWishlistItems() {
        return wishlistItems;
    }
    public void setWishlistItems(List<WishlistItem> wishlistItems) {
        this.wishlistItems = wishlistItems != null ? wishlistItems : new ArrayList<>();
    }
    public void addWishlistItem(WishlistItem item) {
        if (item == null) return;
        wishlistItems.add(item);
        item.setUser(this);
    }
    public void removeWishlistItem(WishlistItem item) {
        if (item == null) return;
        wishlistItems.remove(item);
        item.setUser(null);
    }
    
    // --- CẬP NHẬT equals, hashCode, toString ---
    
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        User user = (User) o;
        return Objects.equals(id, user.id); // Chỉ so sánh ID
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0; // Chỉ hash ID
    }

    @Override
    public String toString() {
        return "User{" +
                "id=" + id +
                ", username='" + username + '\'' +
                ", role='" + role + '\'' +
                ", fullName='" + fullName + '\'' + // Thêm
                ", phoneNumber='" + phoneNumber + '\'' + // Thêm
                '}'; // Không bao giờ in mật khẩu
    }
}