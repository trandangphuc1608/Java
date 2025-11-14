// src/main/java/com/example/demo/controller/WishlistController.java
package com.example.demo.controller;

import com.example.demo.dto.ProductDTO;
import com.example.demo.service.WishlistService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // --- ENDPOINT MỚI ---
    /**
     * Lấy danh sách chi tiết các sản phẩm yêu thích của user (ProductDTO).
     * GET /api/wishlist
     */
    @GetMapping
    public ResponseEntity<List<ProductDTO>> getFavoriteProducts(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(wishlistService.getFavoriteProducts(username));
    }

    /**
     * Lấy danh sách ID sản phẩm yêu thích của user.
     * GET /api/wishlist/ids
     */
    @GetMapping("/ids")
    public ResponseEntity<Set<Long>> getFavoriteProductIds(Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(wishlistService.getFavoriteProductIds(username));
    }

    /**
     * Thêm sản phẩm vào danh sách yêu thích.
     * POST /api/wishlist/{productId}
     */
    @PostMapping("/{productId}")
    public ResponseEntity<Void> addFavorite(@PathVariable Long productId, Authentication authentication) {
        String username = authentication.getName();
        wishlistService.addFavorite(username, productId);
        return ResponseEntity.ok().build();
    }

    /**
     * Xóa sản phẩm khỏi danh sách yêu thích.
     * DELETE /api/wishlist/{productId}
     */
    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> removeFavorite(@PathVariable Long productId, Authentication authentication) {
        String username = authentication.getName();
        wishlistService.removeFavorite(username, productId);
        return ResponseEntity.ok().build();
    }
}
