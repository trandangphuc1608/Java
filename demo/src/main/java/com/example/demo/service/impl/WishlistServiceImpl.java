// src/main/java/com/example/demo/service/impl/WishlistServiceImpl.java
package com.example.demo.service.impl;

import com.example.demo.dto.ProductDTO;
import com.example.demo.entity.Product;
import com.example.demo.entity.User;
import com.example.demo.entity.WishlistItem;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.mapper.ProductMapper;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.WishlistRepository;
import com.example.demo.service.WishlistService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public WishlistServiceImpl(WishlistRepository wishlistRepository, UserRepository userRepository, ProductRepository productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    private User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));
    }

    @Override
    @Transactional(readOnly = true)
    public Set<Long> getFavoriteProductIds(String username) {
        User user = getUserByUsername(username);
        return wishlistRepository.findProductIdsByUserId(user.getId());
    }

    @Override
    public void addFavorite(String username, Long productId) {
        User user = getUserByUsername(username);
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));

        // Kiểm tra xem đã tồn tại chưa (để tránh lỗi UniqueConstraint)
        if (wishlistRepository.findByUserIdAndProductId(user.getId(), productId).isPresent()) {
            // Nếu đã tồn tại thì không làm gì cả
            return;
        }

        WishlistItem newItem = new WishlistItem();
        newItem.setUser(user);
        newItem.setProduct(product);
        wishlistRepository.save(newItem);
    }

    @Override
    public void removeFavorite(String username, Long productId) {
        User user = getUserByUsername(username);

        WishlistItem item = wishlistRepository.findByUserIdAndProductId(user.getId(), productId)
                .orElseThrow(() -> new ResourceNotFoundException("WishlistItem", "productId", productId));

        wishlistRepository.delete(item);
    }

    // --- PHƯƠNG THỨC MỚI: Trả về danh sách ProductDTO ---
    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> getFavoriteProducts(String username) {
        User user = getUserByUsername(username);

        // Lấy danh sách WishlistItem rồi map sang ProductDTO
        List<WishlistItem> items = wishlistRepository.findByUserId(user.getId());

        return items.stream()
                .map(WishlistItem::getProduct)   // lấy Product
                .map(ProductMapper::toDto)      // map Product -> ProductDTO
                .collect(Collectors.toList());
    }
}
