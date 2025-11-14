package com.example.demo.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
// import lombok.Data; // XÓA LOMBOK
import java.util.List;

// XÓA @Data
public class CreateOrderRequestDTO {

    // private String shippingAddress;
    // private String note;

    @NotEmpty(message = "Cart cannot be empty")
    private List<@Valid CartItemDTO> items; // Danh sách các item trong giỏ

    // --- GETTER / SETTER cho items ---
    public List<CartItemDTO> getItems() {
        return items;
    }

    public void setItems(List<CartItemDTO> items) {
        this.items = items;
    }


    // Inner class để validate từng item trong giỏ
    // XÓA @Data
    public static class CartItemDTO {
        @NotNull(message = "Product ID is required")
        private Long productId;

        @NotNull(message = "Quantity is required")
        @Positive(message = "Quantity must be positive")
        private Integer quantity;

        // --- GETTERS / SETTERS cho CartItemDTO ---
        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
    }
}

