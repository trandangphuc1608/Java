// src/main/java/com/example/demo/repository/WishlistRepository.java
package com.example.demo.repository;

import com.example.demo.entity.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface WishlistRepository extends JpaRepository<WishlistItem, Long> {

    // Tìm một mục cụ thể bằng user id và product id
    Optional<WishlistItem> findByUserIdAndProductId(Long userId, Long productId);

    // Lấy tất cả các mục của một user
    List<WishlistItem> findByUserId(Long userId);

    // Lấy CHỈ danh sách ID sản phẩm được yêu thích bởi user (Rất hiệu quả)
    @Query("SELECT wi.product.id FROM WishlistItem wi WHERE wi.user.id = :userId")
    Set<Long> findProductIdsByUserId(Long userId);
}