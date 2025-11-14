package com.example.demo.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

import jakarta.validation.constraints.NotBlank;
import java.io.Serializable;
//import java.util.List;

/**
 * DTO cho Category.
 * Có thể mở rộng thêm danh sách products nếu cần (nhưng cân nhắc payload/vòng lặp).
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CategoryDTO implements Serializable {
    private static final long serialVersionUID = 1L;

    private Long id;

    @NotBlank(message = "Category name is required")
    private String name;

    /**
     * Tùy chọn: nếu bạn muốn trả luôn products kèm category, uncomment và dùng ProductDTO.
     * Lưu ý: nếu bật, đảm bảo ProductDTO không tham chiếu trực tiếp tới CategoryDTO để tránh vòng lặp.
     */
    // private List<ProductDTO> products;

    public CategoryDTO() {
    }

    public CategoryDTO(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    // --- getters / setters ---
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

    // nếu bạn dùng products, bổ sung getter/setter ở đây
    // public List<ProductDTO> getProducts() { return products; }
    // public void setProducts(List<ProductDTO> products) { this.products = products; }

    @Override
    public String toString() {
        return "CategoryDTO{" +
                "id=" + id +
                ", name='" + name + '\'' +
                '}';
    }
}
