package com.example.demo.service.impl;

import com.example.demo.dto.CategoryDTO;
import com.example.demo.entity.Category;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.service.CategoryService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Triển khai (implementation) của CategoryService.
 * Chứa logic nghiệp vụ và xử lý lỗi.
 */
@Service // Đánh dấu đây là một Service bean, được Spring quản lý
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    // Sử dụng Constructor Injection (thay vì @Autowired) - đây là best practice
    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    /**
     * Lấy 1 category theo id.
     * Ném ResourceNotFoundException nếu không tìm thấy.
     */
    @Override
    @Transactional(readOnly = true) // Giao dịch chỉ đọc (tối ưu hiệu năng)
    public CategoryDTO findById(Long id) {
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Category", "id", id)); // <-- SỬ DỤNG EXCEPTION Ở ĐÂY
        
        return convertToDTO(category);
    }

    /**
     * Lấy tất cả category.
     */
    @Override
    @Transactional(readOnly = true)
    public List<CategoryDTO> findAll() {
        return categoryRepository.findAll().stream()
                .map(this::convertToDTO) // Sử dụng method reference
                .collect(Collectors.toList());
    }

    /**
     * Tạo 1 category mới.
     */
    @Override
    @Transactional // Giao dịch (có ghi dữ liệu)
    public CategoryDTO create(CategoryDTO categoryDTO) {
        // Chuyển DTO sang Entity
        Category category = convertToEntity(categoryDTO);
        
        // Lưu Entity
        Category savedCategory = categoryRepository.save(category);
        
        // Chuyển Entity (đã lưu) sang DTO và trả về
        return convertToDTO(savedCategory);
    }

    /**
     * Cập nhật 1 category.
     * Ném ResourceNotFoundException nếu không tìm thấy.
     */
    @Override
    @Transactional
    public CategoryDTO update(Long id, CategoryDTO categoryDTO) {
        // 1. Tìm category tồn tại, nếu không thấy, ném 404
        Category existingCategory = categoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Category", "id", id)); // <-- SỬ DỤNG EXCEPTION Ở ĐÂY

        // 2. Cập nhật các trường
        existingCategory.setName(categoryDTO.getName());
        
        // 3. Lưu lại
        Category updatedCategory = categoryRepository.save(existingCategory);

        // 4. Trả về DTO
        return convertToDTO(updatedCategory);
    }

    /**
     * Xóa 1 category.
     * Ném ResourceNotFoundException nếu không tìm thấy.
     */
    @Override
    @Transactional
    public void delete(Long id) {
        // 1. Kiểm tra xem nó có tồn tại không, nếu không, ném 404
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category", "id", id); // <-- SỬ DỤNG EXCEPTION Ở ĐÂY
        }
        
        // 2. Xóa
        categoryRepository.deleteById(id);
    }

    // --- Các hàm Helper (Hỗ trợ) để chuyển đổi Entity <-> DTO ---

    /**
     * Chuyển Entity (CSDL) sang DTO (JSON trả về).
     */
    private CategoryDTO convertToDTO(Category category) {
        return new CategoryDTO(category.getId(), category.getName());
    }

    /**
     * Chuyển DTO (JSON nhận vào) sang Entity (CSDL).
     * Bỏ qua ID vì đây là tạo mới.
     */
    private Category convertToEntity(CategoryDTO categoryDTO) {
        // Giả sử bạn có constructor (String name) trong Category Entity
        return new Category(categoryDTO.getName()); 
    }
}
