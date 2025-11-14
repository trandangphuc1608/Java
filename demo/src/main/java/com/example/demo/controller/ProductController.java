package com.example.demo.controller;

import com.example.demo.dto.ProductDTO;
import com.example.demo.service.ProductService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*; // Import đầy đủ
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank; // Import @NotBlank

import java.net.URI;
import java.util.List;

/**
 * REST controller cho Product
 */
@RestController
@RequestMapping("/api/products")
@Validated // Bật validation cho @RequestParam
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    /**
     * Lấy danh sách tất cả product
     */
    @GetMapping
    public ResponseEntity<List<ProductDTO>> getAllProducts() {
        List<ProductDTO> list = productService.findAll();
        return ResponseEntity.ok(list);
    }

    /**
     * Lấy 1 product theo id
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProductDTO> getProductById(@PathVariable("id") Long id) {
        ProductDTO dto = productService.findById(id);
        return ResponseEntity.ok(dto);
    }

    // --- THÊM API TÌM KIẾM ---
    /**
     * API tìm kiếm sản phẩm theo tên (chứa, không phân biệt hoa thường)
     * URL: /api/products/search?name=abc
     * Yêu cầu tham số 'name' không được rỗng.
     */
    @GetMapping("/search")
    public ResponseEntity<List<ProductDTO>> searchProductsByName(
            @RequestParam(name = "name", required = true) @NotBlank(message = "Search term 'name' cannot be blank") String searchTerm
    ) {
        List<ProductDTO> results = productService.searchByName(searchTerm);
        return ResponseEntity.ok(results);
    }
    // --- KẾT THÚC API TÌM KIẾM ---


    /**
     * Tạo 1 product mới
     */
    @PostMapping
    public ResponseEntity<ProductDTO> createProduct(@Valid @RequestBody ProductDTO productDTO) {
        ProductDTO created = productService.create(productDTO);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getId())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    /**
     * Tạo nhiều product (batch)
     */
    @PostMapping("/batch")
    public ResponseEntity<List<ProductDTO>> createProductsBatch(@Valid @RequestBody List<@Valid ProductDTO> productDTOs) {
        List<ProductDTO> created = productService.createBatch(productDTOs);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /**
     * Cập nhật product theo id
     */
    @PutMapping("/{id}")
    public ResponseEntity<ProductDTO> updateProduct(@PathVariable("id") Long id,
                                                    @Valid @RequestBody ProductDTO productDTO) {
        ProductDTO updated = productService.update(id, productDTO);
        return ResponseEntity.ok(updated);
    }

    /**
     * Xóa product theo id
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable("id") Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build(); // Trả về 204 No Content
    }

    @GetMapping("/newest")
    public ResponseEntity<List<ProductDTO>> getNewestProducts() {
        return ResponseEntity.ok(productService.findNewestProducts());
    }

    @GetMapping("/featured")
    public ResponseEntity<List<ProductDTO>> getFeaturedProducts() {
        return ResponseEntity.ok(productService.findFeaturedProducts());
    }
}

