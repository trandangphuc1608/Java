package com.example.demo.repository;

import com.example.demo.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository cho Category.
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    /**
     * Tìm categories theo tên chứa (ignore case).
     */
    List<Category> findByNameContainingIgnoreCase(String name);

    /**
     * Kiểm tra tồn tại theo tên (dùng để validate khi tạo/cập nhật).
     */
    boolean existsByNameIgnoreCase(String name);
}
