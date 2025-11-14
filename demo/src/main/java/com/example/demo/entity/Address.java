// src/main/java/com/example/demo/entity/Address.java
package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "addresses")
public class Address {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore // Tránh vòng lặp vô hạn khi serialize
    private User user;

    @Column(nullable = false, length = 100)
    private String addressName; // Ví dụ: "Nhà", "Công ty"

    @Column(nullable = false, length = 255)
    private String fullAddress; // Ví dụ: "123 Đường A, Phường B, Quận C, TP. HCM"
    
    @Column(nullable = false)
    private boolean isDefault;

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getAddressName() { return addressName; }
    public void setAddressName(String addressName) { this.addressName = addressName; }
    public String getFullAddress() { return fullAddress; }
    public void setFullAddress(String fullAddress) { this.fullAddress = fullAddress; }
    public boolean getIsDefault() { return isDefault; }
    public void setDefault(boolean isDefault) { this.isDefault = isDefault; }
}