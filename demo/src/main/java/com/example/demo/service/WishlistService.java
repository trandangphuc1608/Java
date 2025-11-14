// src/main/java/com/example/demo/service/WishlistService.java
package com.example.demo.service;

import com.example.demo.dto.ProductDTO; // <-- THÊM IMPORT
import java.util.List; // <-- THÊM IMPORT
import java.util.Set;

public interface WishlistService {

    Set<Long> getFavoriteProductIds(String username);
    void addFavorite(String username, Long productId);
    void removeFavorite(String username, Long productId);
    List<ProductDTO> getFavoriteProducts(String username);
}