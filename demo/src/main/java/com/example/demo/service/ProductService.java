package com.example.demo.service;

import com.example.demo.dto.ProductDTO;
import java.util.List;

/**
 * Service interface cho Product.
 * Định nghĩa các hành vi (business operations) mà ProductServiceImpl sẽ cài đặt.
 */
public interface ProductService {

    /**
     * Lấy tất cả products dưới dạng DTO.
     * @return danh sách ProductDTO (có thể rỗng, không null)
     */
    List<ProductDTO> findAll();

    /**
     * Lấy product theo id.
     * @param id id của product
     * @return ProductDTO nếu tồn tại
     * @throws com.example.demo.exception.ResourceNotFoundException nếu không tìm thấy
     */
    ProductDTO findById(Long id);

    /**
     * Tạo 1 product mới.
     * @param productDTO payload product từ client
     * @return ProductDTO đã được lưu (kèm id)
     * @throws com.example.demo.exception.ResourceNotFoundException nếu categoryId không tồn tại
     * @throws com.example.demo.exception.BadRequestException nếu categoryId là null
     */
    ProductDTO create(ProductDTO productDTO);

    /**
     * Tạo nhiều product cùng lúc (batch).
     * Behavior (atomic hay partial) tùy vào cài đặt ở implementation.
     * @param productDTOs danh sách payload
     * @return danh sách ProductDTO đã lưu
     */
    List<ProductDTO> createBatch(List<ProductDTO> productDTOs);

    /**
     * Cập nhật product theo id.
     * @param id id của product cần cập nhật
     * @param productDTO dữ liệu mới
     * @return ProductDTO đã cập nhật
     * @throws com.example.demo.exception.ResourceNotFoundException nếu product hoặc categoryId không tồn tại
     */
    ProductDTO update(Long id, ProductDTO productDTO);

    /**
     * Xóa product theo id.
     * @param id id của product cần xóa
     * @throws com.example.demo.exception.ResourceNotFoundException nếu không tìm thấy
     */
    void delete(Long id);

    /**
     * Tìm kiếm sản phẩm theo tên (chứa, không phân biệt hoa thường).
     * @param name Tên cần tìm.
     * @return Danh sách ProductDTO khớp (có thể rỗng, không null).
     */
    List<ProductDTO> searchByName(String name);

    /**
     * Lấy tất cả sản phẩm thuộc một danh mục.
     * @param categoryId ID của danh mục
     * @return Danh sách ProductDTO thuộc danh mục đó (có thể rỗng, không null)
     * @throws com.example.demo.exception.ResourceNotFoundException nếu categoryId không tồn tại
     */
    List<ProductDTO> findByCategoryId(Long categoryId);
    List<ProductDTO> findNewestProducts();
    List<ProductDTO> findFeaturedProducts();
}