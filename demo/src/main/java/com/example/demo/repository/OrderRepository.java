package com.example.demo.repository;

import com.example.demo.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    // Tìm đơn hàng theo User ID, sắp xếp theo ngày giảm dần
    List<Order> findByUserIdOrderByOrderDateDesc(Long userId);
}
