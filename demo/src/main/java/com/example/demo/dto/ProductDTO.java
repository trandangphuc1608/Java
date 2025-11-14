package com.example.demo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import org.springframework.hateoas.RepresentationModel;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import java.io.Serializable;

/**
 * DTO cho Product - dùng để trao đổi dữ liệu giữa client và server.
 * Đã được cập nhật để hỗ trợ HATEOAS (kế thừa RepresentationModel).
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProductDTO extends RepresentationModel<ProductDTO> implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long id;

    @NotBlank(message = "Product name is required")
    private String name;

    private String description;

    @NotNull(message = "Price is required")
    @PositiveOrZero(message = "Price must be >= 0")
    private Double price;

    @NotNull(message = "Quality is required")
    @PositiveOrZero(message = "Quality must be >= 0")
    private Integer quality;

    /**
     * Đường dẫn tương đối đến ảnh sản phẩm (ví dụ: /uploads/abc-123.png)
     * Backend lưu giá trị này, frontend sẽ nối với http://localhost:8081
     */
    private String imageUrl;

    /**
     * ID của Category (dùng khi tạo/cập nhật)
     */
    private Long categoryId;

    /**
     * Tên category (chỉ trả về khi lấy danh sách, không bắt buộc khi tạo)
     */
    private String categoryName;

    // --- Constructors ---
    public ProductDTO() {
    }

    public ProductDTO(Long id, String name, String description, Double price, Integer quality,
                      Long categoryId, String categoryName, String imageUrl) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.quality = quality;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.imageUrl = imageUrl;
    }

    // --- Getters & Setters ---
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Integer getQuality() {
        return quality;
    }

    public void setQuality(Integer quality) {
        this.quality = quality;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    // --- toString() ---
    @Override
    public String toString() {
        return "ProductDTO{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", description='" + description + '\'' +
                ", price=" + price +
                ", quality=" + quality +
                ", categoryId=" + categoryId +
                ", categoryName='" + categoryName + '\'' +
                ", imageUrl='" + imageUrl + '\'' +
                '}';
    }
}