package com.example.demo.repository;

import com.example.demo.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository cho Product.
 * Kế thừa JpaRepository để có sẵn CRUD + paging.
 * Thêm một vài method tìm kiếm tiện dụng.
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /**
     * Tìm products theo tên (không phân biệt hoa thường, chứa).
     * Ví dụ: findByNameContainingIgnoreCase("bike") sẽ tìm "Mountain Bike", "bike light", ...
     */
    List<Product> findByNameContainingIgnoreCase(String name);

    /**
     * Lấy tất cả product thuộc một category (theo category id).
     * Spring Data JPA sẽ ánh xạ tới product.category.id
     */
    List<Product> findByCategoryId(Long categoryId);

    /**
     * Kiểm tra tồn tại theo tên (nếu cần phòng trường hợp duplicate)
     */
    boolean existsByNameIgnoreCase(String name);
    // Lấy 8 sản phẩm mới nhất (sắp xếp theo ID giảm dần)
    List<Product> findTop8ByOrderByIdDesc();

    // Lấy 8 sản phẩm "nổi bật" (giả lập bằng cách lấy 8 sp đắt nhất)
    List<Product> findTop8ByOrderByPriceDesc();
}
