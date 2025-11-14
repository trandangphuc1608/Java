package com.example.demo.service.impl;

import com.example.demo.dto.ProductDTO;
import com.example.demo.entity.Category;
import com.example.demo.entity.Product;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.exception.BadRequestException;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.repository.ProductRepository;
import com.example.demo.service.ProductService;

import com.example.demo.controller.CategoryController;
import com.example.demo.controller.ProductController;
import org.springframework.hateoas.Link;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductServiceImpl(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> findAll() {
        return productRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDTO findById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        return convertToDTO(product);
    }

    @Override
    public ProductDTO create(ProductDTO productDTO) {
        if (productDTO.getCategoryId() == null) {
            throw new BadRequestException("Category ID cannot be null when creating a product.");
        }
        Category category = categoryRepository.findById(productDTO.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", productDTO.getCategoryId()));

        Product product = convertToEntity(productDTO, category);
        Product savedProduct = productRepository.save(product);
        return convertToDTO(savedProduct);
    }

    @Override
    public List<ProductDTO> createBatch(List<ProductDTO> productDTOs) {
        return productDTOs.stream()
                .map(this::create)
                .collect(Collectors.toList());
    }

    @Override
    public ProductDTO update(Long id, ProductDTO productDTO) {
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));

        Category category = null;
        if (productDTO.getCategoryId() != null) {
            if (existingProduct.getCategory() == null ||
                !existingProduct.getCategory().getId().equals(productDTO.getCategoryId())) {
                category = categoryRepository.findById(productDTO.getCategoryId())
                        .orElseThrow(() -> new ResourceNotFoundException("Category", "id", productDTO.getCategoryId()));
            }
        }

        updateEntityFromDTO(existingProduct, productDTO, category);
        Product updatedProduct = productRepository.save(existingProduct);
        return convertToDTO(updatedProduct);
    }

    @Override
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product", "id", id);
        }
        productRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> searchByName(String name) {
        if (name == null || name.trim().isEmpty()) {
            return Collections.emptyList();
        }
        return productRepository.findByNameContainingIgnoreCase(name.trim()).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Lấy tất cả sản phẩm thuộc một danh mục.
     * @param categoryId ID của danh mục
     * @return Danh sách ProductDTO thuộc danh mục đó
     * @throws ResourceNotFoundException nếu categoryId không tồn tại
     */
    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> findByCategoryId(Long categoryId) {
        if (!categoryRepository.existsById(categoryId)) {
            throw new ResourceNotFoundException("Category", "id", categoryId);
        }

        return productRepository.findByCategoryId(categoryId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // --- HÀM CONVERT VỚI HATEOAS & imageUrl ---

    /**
     * Chuyển Product (Entity) to ProductDTO + HATEOAS links
     */
    private ProductDTO convertToDTO(Product product) {
        if (product == null) return null;

        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());
        dto.setPrice(product.getPrice());
        dto.setQuality(product.getQuality());
        dto.setImageUrl(product.getImageUrl());

        if (product.getCategory() != null) {
            dto.setCategoryId(product.getCategory().getId());
            dto.setCategoryName(product.getCategory().getName());
        }

        // --- HATEOAS LINKS ---
        try {
            Link selfLink = linkTo(methodOn(ProductController.class).getProductById(product.getId())).withSelfRel();
            Link allProductsLink = linkTo(methodOn(ProductController.class).getAllProducts()).withRel("all-products");

            dto.add(selfLink);
            dto.add(allProductsLink);

            if (product.getCategory() != null) {
                Link categoryProductsLink = linkTo(methodOn(CategoryController.class)
                        .getProductsByCategory(product.getCategory().getId())).withRel("category");
                dto.add(categoryProductsLink);
            }
        } catch (Exception e) {
            System.err.println("Lỗi tạo HATEOAS link cho Product ID " + product.getId() + ": " + e.getMessage());
        }
        // --- KẾT THÚC HATEOAS ---

        return dto;
    }

    /**
     * Chuyển ProductDTO to Product (Entity mới)
     */
    private Product convertToEntity(ProductDTO dto, Category category) {
        if (dto == null) return null;

        Product product = new Product();
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setQuality(dto.getQuality());
        product.setImageUrl(dto.getImageUrl());
        product.setCategory(category);
        return product;
    }

    /**
     * Cập nhật Entity từ DTO (chỉ cập nhật nếu có giá trị)
     */
    private void updateEntityFromDTO(Product existing, ProductDTO dto, Category category) {
        if (dto.getName() != null) {
            existing.setName(dto.getName());
        }
        existing.setDescription(dto.getDescription());
        existing.setImageUrl(dto.getImageUrl()); // Cho phép null để xóa ảnh

        if (dto.getPrice() != null) {
            existing.setPrice(dto.getPrice());
        }
        if (dto.getQuality() != null) {
            existing.setQuality(dto.getQuality());
        }
        if (category != null) {
            existing.setCategory(category);
        }
        // Lưu ý: Không cho phép gỡ category (set null) ở đây
        // Nếu muốn: thêm điều kiện dto.getCategoryId() == null to existing.setCategory(null)
    }
    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> findNewestProducts() {
        return productRepository.findTop8ByOrderByIdDesc().stream()
                .map(this::convertToDTO) // Dùng hàm convertToDTO có sẵn của bạn
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> findFeaturedProducts() {
        return productRepository.findTop8ByOrderByPriceDesc().stream()
                .map(this::convertToDTO) // Dùng hàm convertToDTO có sẵn của bạn
                .collect(Collectors.toList());
    }
}