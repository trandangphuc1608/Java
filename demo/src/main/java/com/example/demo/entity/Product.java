package com.example.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import java.io.Serializable;
import java.util.Objects;
import java.util.List;
import java.util.ArrayList;

@Entity
@Table(name = "products")
public class Product implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Product name is required")
    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    @NotNull(message = "Price is required")
    @PositiveOrZero(message = "Price must be >= 0")
    private Double price;

    @NotNull(message = "Quality is required")
    @PositiveOrZero(message = "Quality must be >= 0")
    private Integer quality;

    /**
     * THÊM TRƯỜNG MỚI:
     * Đường dẫn (URL) tới file ảnh của sản phẩm.
     * Ví dụ: /uploads/ten-file-anh.png
     */
    @Column(name = "image_url", length = 512)
    private String imageUrl;

    /**
     * Nhiều product thuộc 1 category.
     * FetchType.LAZY để tránh n+1 và tải không cần thiết.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    // --- THÊM QUAN HỆ MỚI ---
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<WishlistItem> wishlistItems = new ArrayList<>();
    // --- KẾT THÚC THÊM MỚI ---

    public Product() {
    }

    // Cập nhật Constructor để bao gồm imageUrl (category có thể là null nếu cần)
    public Product(String name, String description, Double price, Integer quality, Category category, String imageUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.quality = quality;
        this.category = category;
        this.imageUrl = imageUrl;
    }

    // --- getters / setters ---
    public Long getId() {
        return id;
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

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public void setId(Long id) {
        this.id = id;
    }

    // --- Getter/Setter cho trường MỚI ---
    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    // WishlistItem relationship getters/setters & helpers
    public List<WishlistItem> getWishlistItems() {
        return wishlistItems;
    }

    public void setWishlistItems(List<WishlistItem> wishlistItems) {
        this.wishlistItems = wishlistItems != null ? wishlistItems : new ArrayList<>();
    }

    /**
     * Helper để thêm WishlistItem và đảm bảo mối quan hệ hai chiều được cập nhật.
     */
    public void addWishlistItem(WishlistItem item) {
        if (item == null) return;
        wishlistItems.add(item);
        item.setProduct(this);
    }

    /**
     * Helper để xóa WishlistItem và đảm bảo mối quan hệ hai chiều được cập nhật.
     */
    public void removeWishlistItem(WishlistItem item) {
        if (item == null) return;
        wishlistItems.remove(item);
        item.setProduct(null);
    }

    // equals/hashCode dựa trên id
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;

        Product product = (Product) o;
        return Objects.equals(id, product.id);
    }

    @Override
    public int hashCode() {
        return id != null ? id.hashCode() : 0;
    }

    // Cập nhật toString (tùy chọn)
    @Override
    public String toString() {
        return "Product{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", price=" + price +
                ", quality=" + quality +
                ", imageUrl='" + imageUrl + '\'' +
                '}';
    }
}
