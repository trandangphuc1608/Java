package com.example.demo.service;

import com.example.demo.dto.CreateOrderRequestDTO;
import com.example.demo.dto.OrderDTO;
import java.util.List;

public interface OrderService {

    /**
     * Tạo đơn hàng mới từ giỏ hàng.
     * @param request DTO chứa thông tin giỏ hàng từ client.
     * @param username Tên người dùng đang đăng nhập (lấy từ SecurityContext).
     * @return OrderDTO của đơn hàng vừa tạo.
     */
    OrderDTO createOrder(CreateOrderRequestDTO request, String username);

    /**
     * Lấy danh sách đơn hàng của người dùng hiện tại.
     * @param username Tên người dùng đang đăng nhập.
     * @return List<OrderDTO>.
     */
    List<OrderDTO> getOrdersByUsername(String username);

    /**
     * Lấy chi tiết một đơn hàng theo ID (của người dùng hiện tại).
     * @param orderId ID của đơn hàng.
     * @param username Tên người dùng đang đăng nhập.
     * @return OrderDTO.
     */
    OrderDTO getOrderByIdAndUsername(Long orderId, String username);

    // --- CÁC HÀM CHO ADMIN ---
    /**
     * Lấy tất cả đơn hàng (cho Admin).
     * @return List<OrderDTO>.
     */
    List<OrderDTO> getAllOrders();

    /**
     * Cập nhật trạng thái đơn hàng (cho Admin).
     * @param orderId ID đơn hàng.
     * @param status Trạng thái mới.
     * @return OrderDTO đã cập nhật.
     */
    OrderDTO updateOrderStatus(Long orderId, String status);
}
