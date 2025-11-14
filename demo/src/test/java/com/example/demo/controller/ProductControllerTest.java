package com.example.demo.controller;

import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest // 1. Khởi động toàn bộ ứng dụng
@AutoConfigureMockMvc // 2. Tự động cấu hình MockMvc
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc; // 3. Đối tượng để gọi API

    @Autowired
    private ProductRepository productRepository;

    // 4. Thêm dữ liệu mẫu vào CSDL test
    @BeforeEach
    void setUp() {
        // Xóa dữ liệu cũ (nếu cần)
        productRepository.deleteAll();

        // Tạo 2 sản phẩm mẫu (không cần Category cho test này)
        productRepository.save(new Product("iPhone 15", "Mới", 1500.0, 10, null, null));
        productRepository.save(new Product("Samsung S24", "Mới", 1200.0, 5, null, null));
    }

    // --- Test Case 1: GET /api/products (Lấy tất cả) ---
    // (Vì API này public, chúng ta không cần @WithMockUser)
    @Test
    void testGetAllProducts() throws Exception {
        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk()) // Mong đợi status 200 OK
                .andExpect(jsonPath("$", hasSize(2))) // Mong đợi 1 mảng JSON có 2 phần tử
                .andExpect(jsonPath("$[0].name", is("iPhone 15"))) // Kiểm tra tên
                .andExpect(jsonPath("$[1].name", is("Samsung S24")));
    }

    // --- Test Case 2: GET /api/products/search ---
    @Test
    void testSearchProductsByName() throws Exception {
        mockMvc.perform(get("/api/products/search").param("name", "iphone")) // Tìm 'iphone'
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1))) // Chỉ tìm thấy 1
                .andExpect(jsonPath("$[0].name", is("iPhone 15")));
    }
}