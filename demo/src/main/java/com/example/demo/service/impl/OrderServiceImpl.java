package com.example.demo.service.impl;

import com.example.demo.dto.CreateOrderRequestDTO;
import com.example.demo.dto.OrderDTO;
import com.example.demo.dto.OrderItemDTO;
import com.example.demo.entity.Order;
import com.example.demo.entity.OrderItem;
import com.example.demo.entity.Product;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException; // Đảm bảo import này đúng
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.OrderItemRepository; // Sẽ dùng sau này nếu cần truy vấn item riêng
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.OrderService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDateTime; // Import này không dùng nữa vì Order() tự set
import java.util.ArrayList; // Import này không dùng nữa nếu chỉ dùng stream
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    // private final OrderItemRepository orderItemRepository; // Tạm thời comment vì chưa dùng
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderServiceImpl(OrderRepository orderRepository,
                              // OrderItemRepository orderItemRepository, // Tạm thời comment
                              ProductRepository productRepository,
                              UserRepository userRepository) {
        this.orderRepository = orderRepository;
        // this.orderItemRepository = orderItemRepository; // Tạm thời comment
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public OrderDTO createOrder(CreateOrderRequestDTO request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));

        // Sử dụng getter đã có (nhờ bỏ Lombok và thêm thủ công)
        if (request.getItems() == null || request.getItems().isEmpty()) { 
            throw new BadRequestException("Cart cannot be empty.");
        }

        Set<Long> productIds = request.getItems().stream()
                                      // Sử dụng getter đã có
                                      .map(CreateOrderRequestDTO.CartItemDTO::getProductId) 
                                      .collect(Collectors.toSet());

        List<Product> productEntities = productRepository.findAllById(productIds);
        Map<Long, Product> productMap = productEntities.stream()
.collect(Collectors.toMap(Product::getId, p -> p));

        Order order = new Order();
        order.setUser(user);

        double totalAmount = 0;
        // List<OrderItem> orderItems = new ArrayList<>(); // Biến này không cần thiết vì dùng CascadeType.ALL

        for (CreateOrderRequestDTO.CartItemDTO itemDTO : request.getItems()) { // Sử dụng getter
            Product product = productMap.get(itemDTO.getProductId()); // Sử dụng getter

            if (product == null) {
                throw new ResourceNotFoundException("Product", "id", itemDTO.getProductId()); // Sử dụng getter
            }

            // Sử dụng getter
            if (product.getQuality() < itemDTO.getQuantity()) { 
                throw new BadRequestException("Not enough stock for product: " + product.getName() +
                                               ". Available: " + product.getQuality() +
                                               // Sử dụng getter
                                               ", Requested: " + itemDTO.getQuantity()); 
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(product);
            // Sử dụng getter
            orderItem.setQuantity(itemDTO.getQuantity()); 
            orderItem.setPrice(product.getPrice());
            order.addItem(orderItem);

            totalAmount += (orderItem.getPrice() * orderItem.getQuantity());

            // Sử dụng getter
            product.setQuality(product.getQuality() - itemDTO.getQuantity()); 
            // orderItems.add(orderItem); // Không cần thiết
        }

        order.setTotalAmount(totalAmount);
        Order savedOrder = orderRepository.save(order);

        return convertToOrderDTO(savedOrder);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderDTO> getOrdersByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));
        List<Order> orders = orderRepository.findByUserIdOrderByOrderDateDesc(user.getId());
        return orders.stream()
                     .map(this::convertToOrderDTO)
                     .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public OrderDTO getOrderByIdAndUsername(Long orderId, String username) {
         User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));
        if (!order.getUser().getId().equals(user.getId())) {
             throw new BadRequestException("You are not authorized to view this order.");
        }
        return convertToOrderDTO(order);
    }

    @Override
@Transactional(readOnly = true)
    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAll().stream()
                              .map(this::convertToOrderDTO)
                              .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public OrderDTO updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));

        List<String> validStatuses = List.of("PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELED");
        if (!validStatuses.contains(status.toUpperCase())) {
            throw new BadRequestException("Invalid status: " + status);
        }

        order.setStatus(status.toUpperCase());
        Order updatedOrder = orderRepository.save(order);
        return convertToOrderDTO(updatedOrder);
    }

    private OrderDTO convertToOrderDTO(Order order) {
        if (order == null) return null;
        OrderDTO dto = new OrderDTO();
        // Sử dụng setters đã có
        dto.setId(order.getId()); 
        dto.setUserId(order.getUser().getId());
        dto.setUsername(order.getUser().getUsername());
        dto.setOrderDate(order.getOrderDate());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus());

        List<OrderItemDTO> itemDTOs = order.getItems().stream()
                                           .map(this::convertToOrderItemDTO)
                                           .collect(Collectors.toList());
        // Sử dụng setter đã có
        dto.setItems(itemDTOs); 
        return dto;
    }

    private OrderItemDTO convertToOrderItemDTO(OrderItem item) {
        if (item == null) return null;
        OrderItemDTO dto = new OrderItemDTO();
        // Sử dụng setters đã có
        dto.setId(item.getId()); 
        dto.setProductId(item.getProduct().getId());
        dto.setProductName(item.getProduct().getName());
        dto.setQuantity(item.getQuantity());
        dto.setPrice(item.getPrice());
        return dto;
    }
}
