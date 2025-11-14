package com.example.demo.service;

import com.example.demo.dto.CategoryDTO;

import java.util.List;

/**
 * Service interface cho Category.
 */
public interface CategoryService {

    /**
     * Lấy tất cả categories.
     * @return danh sách CategoryDTO
     */
    List<CategoryDTO> findAll();

    /**
     * Lấy category theo id.
     * @param id id của category
     * @return CategoryDTO nếu tồn tại
     */
    CategoryDTO findById(Long id);

    /**
     * Tạo mới category.
     * @param categoryDTO payload
     * @return CategoryDTO đã lưu
     */
    CategoryDTO create(CategoryDTO categoryDTO);

    /**
     * Cập nhật category theo id.
     * @param id id của category cần cập nhật
     * @param categoryDTO dữ liệu mới
     * @return CategoryDTO đã cập nhật
     */
    CategoryDTO update(Long id, CategoryDTO categoryDTO);

    /**
     * Xóa category theo id.
     * @param id id của category cần xóa
     */
    void delete(Long id);
}
