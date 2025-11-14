package com.example.demo.entity;

import jakarta.persistence.*;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "orders") // Đổi tên bảng thành "orders"
public class Order implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user; // Liên kết với người đặt hàng

    @Column(nullable = false)
    private LocalDateTime orderDate; // Ngày đặt hàng

    @Column(nullable = false)
    private Double totalAmount; // Tổng tiền đơn hàng

    @Column(nullable = false, length = 50)
    private String status; // Trạng thái: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELED

    // Thêm địa chỉ giao hàng nếu cần
    // private String shippingAddress;

    // Quan hệ Một-Nhiều với OrderItem
    // CascadeType.ALL: Khi lưu/xóa Order, tự động lưu/xóa OrderItem
    // orphanRemoval = true: Khi xóa OrderItem khỏi list, tự động xóa khỏi DB
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<OrderItem> items = new ArrayList<>();

    // Constructors
    public Order() {
        this.orderDate = LocalDateTime.now(); // Tự động set ngày giờ hiện tại
        this.status = "PENDING"; // Trạng thái mặc định
    }

    // --- Helper methods ---
    public void addItem(OrderItem item) {
        items.add(item);
        item.setOrder(this);
    }

    public void removeItem(OrderItem item) {
        items.remove(item);
        item.setOrder(null);
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public LocalDateTime getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }
    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public List<OrderItem> getItems() { return items; }
    public void setItems(List<OrderItem> items) { this.items = items; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Order order = (Order) o;
        return Objects.equals(id, order.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }
}
