package com.example.demo.controller;

import com.example.demo.dto.CreateOrderRequestDTO;
import com.example.demo.dto.OrderDTO;
import com.example.demo.service.OrderService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize; // Cho phép phân quyền @PreAuthorize
import org.springframework.security.core.Authentication; // Để lấy username
import org.springframework.security.core.context.SecurityContextHolder; // Để lấy username
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@Validated
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    /**
     * API để user tạo đơn hàng mới từ giỏ hàng.
     */
    @PostMapping
    public ResponseEntity<OrderDTO> createOrder(@Valid @RequestBody CreateOrderRequestDTO request) {
        // Lấy username của người dùng đang đăng nhập
        String username = getCurrentUsername();
        OrderDTO createdOrder = orderService.createOrder(request, username);
        // Trả về 201 Created và thông tin đơn hàng
        return ResponseEntity.status(HttpStatus.CREATED).body(createdOrder);
    }

    /**
     * API để user lấy lịch sử đơn hàng của mình.
     */
    @GetMapping
    public ResponseEntity<List<OrderDTO>> getCurrentUserOrders() {
        String username = getCurrentUsername();
        List<OrderDTO> orders = orderService.getOrdersByUsername(username);
        return ResponseEntity.ok(orders);
    }

     /**
     * API để user lấy chi tiết một đơn hàng của mình.
     */
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderDTO> getOrderByIdForCurrentUser(@PathVariable Long orderId) {
        String username = getCurrentUsername();
        OrderDTO order = orderService.getOrderByIdAndUsername(orderId, username);
        return ResponseEntity.ok(order);
    }

    // --- CÁC API CHO ADMIN ---
    // Chỉ ADMIN mới được truy cập các API bắt đầu bằng /api/admin/orders
    // Bạn cần cấu hình điều này trong SecurityConfig

    /**
     * API để Admin lấy tất cả đơn hàng.
     * Cần bảo vệ endpoint này trong SecurityConfig.
     */
    @GetMapping("/admin/all") // Đặt URL khác để phân biệt
    @PreAuthorize("hasRole('ADMIN')") // Cách phân quyền trực tiếp (cần @EnableMethodSecurity ở config)
    public ResponseEntity<List<OrderDTO>> getAllOrdersForAdmin() {
        List<OrderDTO> orders = orderService.getAllOrders();
        return ResponseEntity.ok(orders);
    }

     /**
     * API để Admin cập nhật trạng thái đơn hàng.
     * Cần bảo vệ endpoint này trong SecurityConfig.
     */
    @PutMapping("/admin/{orderId}/status") // Đặt URL khác
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<OrderDTO> updateOrderStatusByAdmin(
            @PathVariable Long orderId,
            @RequestBody Map<String, String> statusUpdate // Nhận JSON dạng {"status": "SHIPPED"}
    ) {
        String newStatus = statusUpdate.get("status");
        if (newStatus == null || newStatus.isBlank()) {
             return ResponseEntity.badRequest().build(); // Hoặc ném BadRequestException
        }
        OrderDTO updatedOrder = orderService.updateOrderStatus(orderId, newStatus);
        return ResponseEntity.ok(updatedOrder);
    }


    // Hàm helper để lấy username từ context bảo mật
    private String getCurrentUsername() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            // Trường hợp này không nên xảy ra nếu API được bảo vệ đúng cách
            throw new IllegalStateException("User not authenticated");
        }
        return authentication.getName();
    }
}
