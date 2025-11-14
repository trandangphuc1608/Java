// src/main/java/com/example/demo/mapper/ProductMapper.java
package com.example.demo.mapper;

import com.example.demo.dto.ProductDTO;
import com.example.demo.entity.Category;
import com.example.demo.entity.Product;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Mapper thủ công giữa Product <-> ProductDTO
 * Sử dụng static methods để bạn dễ gọi mà không cần spring bean.
 *
 * Lưu ý:
 * - toDto sẽ lấy thông tin categoryId/categoryName nếu category khác null.
 * - toEntity nhận thêm đối tượng Category (nếu bạn đã tìm sẵn category từ DB).
 * - updateEntityFromDto dùng để cập nhật entity cũ từ DTO (không cập nhật id).
 */
public class ProductMapper {

    private ProductMapper() {
        // utility class
    }

    // ✅ ĐÃ THAY THẾ HOÀN TOÀN PHƯƠNG THỨC toDto()
    public static ProductDTO toDto(Product p) {
        if (p == null) return null;

        ProductDTO dto = new ProductDTO();
        dto.setId(p.getId());
        dto.setName(p.getName());
        dto.setDescription(p.getDescription());
        dto.setPrice(p.getPrice());
        dto.setQuality(p.getQuality());

        // --- THÊM DÒNG NÀY ĐỂ SỬA LỖI ---
        dto.setImageUrl(p.getImageUrl());
        // ------------------------------

        Category cat = p.getCategory();
        if (cat != null) {
            dto.setCategoryId(cat.getId());
            dto.setCategoryName(cat.getName());
        }
        return dto;
    }

    public static Product toEntity(ProductDTO dto, Category category) {
        if (dto == null) return null;
        Product p = new Product();
        if (dto.getId() != null) p.setId(dto.getId());
        p.setName(dto.getName());
        p.setDescription(dto.getDescription());
        p.setPrice(dto.getPrice());
        p.setQuality(dto.getQuality());
        p.setCategory(category);
        return p;
    }

    /**
     * Cập nhật một entity Product tồn tại từ ProductDTO.
     * Không cập nhật id.
     * Nếu muốn cập nhật category, truyền category mới (có thể là null để không thay đổi).
     */
    public static void updateEntityFromDto(Product existing, ProductDTO dto, Category category) {
        if (existing == null || dto == null) return;
        if (Objects.nonNull(dto.getName())) existing.setName(dto.getName());
        existing.setDescription(dto.getDescription());
        if (Objects.nonNull(dto.getPrice())) existing.setPrice(dto.getPrice());
        if (Objects.nonNull(dto.getQuality())) existing.setQuality(dto.getQuality());
        if (category != null) {
            existing.setCategory(category);
        }
    }

    // --- List helpers ---
    public static List<ProductDTO> toDtoList(List<Product> list) {
        if (list == null) return new ArrayList<>();
        return list.stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    public static List<Product> toEntityList(List<ProductDTO> dtoList, Category categoryForAll) {
        if (dtoList == null) return new ArrayList<>();
        return dtoList.stream()
                .map(dto -> ProductMapper.toEntity(dto, categoryForAll))
                .collect(Collectors.toList());
    }
}
