package com.example.demo.mapper;

import com.example.demo.dto.CategoryDTO;
import com.example.demo.entity.Category;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Mapper giữa Category <-> CategoryDTO
 *
 * Hiện tại CategoryDTO không chứa products để tránh payload lớn.
 * Nếu bạn bật products trong DTO, hãy viết mapping tương ứng và
 * cẩn thận tránh vòng lặp (ProductDTO không nên chứa CategoryDTO).
 */
public class CategoryMapper {

    private CategoryMapper() {
        // utility class
    }

    public static CategoryDTO toDto(Category c) {
        if (c == null) return null;
        CategoryDTO dto = new CategoryDTO();
        dto.setId(c.getId());
        dto.setName(c.getName());
        // nếu dùng products trong DTO: map danh sách ở đây (không làm trong phiên bản hiện tại)
        return dto;
    }

    public static Category toEntity(CategoryDTO dto) {
        if (dto == null) return null;
        Category c = new Category();
        if (dto.getId() != null) c.setId(dto.getId());
        c.setName(dto.getName());
        return c;
    }

    public static void updateEntityFromDto(Category existing, CategoryDTO dto) {
        if (existing == null || dto == null) return;
        if (Objects.nonNull(dto.getName())) existing.setName(dto.getName());
        // nếu có trường khác, cập nhật tương tự
    }

    public static List<CategoryDTO> toDtoList(List<Category> list) {
        if (list == null) return new ArrayList<>();
        return list.stream().map(CategoryMapper::toDto).collect(Collectors.toList());
    }

    public static List<Category> toEntityList(List<CategoryDTO> dtoList) {
        if (dtoList == null) return new ArrayList<>();
        return dtoList.stream().map(CategoryMapper::toEntity).collect(Collectors.toList());
    }
}
