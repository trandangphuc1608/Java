package com.example.demo.service.impl;

import com.example.demo.dto.RegisterRequest;
import com.example.demo.dto.UserDTO;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException;
import com.example.demo.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class) // Kích hoạt Mockito
class UserServiceImplTest {

    // 1. Đối tượng "giả" (mock)
    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    // 2. Đối tượng thật, sẽ được tiêm (inject) các mock ở trên vào
    @InjectMocks
    private UserServiceImpl userService;

    private RegisterRequest registerRequest;
    private User savedUser;

    @BeforeEach
    void setUp() {
        // Chuẩn bị dữ liệu mẫu
        registerRequest = new RegisterRequest();
        registerRequest.setUsername("testuser");
        registerRequest.setPassword("password123");

        savedUser = new User();
        savedUser.setId(1L);
        savedUser.setUsername("testuser");
        savedUser.setPassword("encodedPassword123");
        savedUser.setRole("ROLE_USER");
    }

    // --- Test Case 1: Đăng ký thành công ---
    @Test
    void testRegister_Success() {
        // 3. Thiết lập hành vi cho Mock
        // Khi userRepository.findByUsername("testuser") được gọi -> trả về "rỗng" (chưa tồn tại)
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.empty());
        // Khi passwordEncoder.encode được gọi -> trả về "encodedPassword123"
        when(passwordEncoder.encode("password123")).thenReturn("encodedPassword123");
        // Khi userRepository.save được gọi -> trả về "savedUser"
        when(userRepository.save(any(User.class))).thenReturn(savedUser);

        // 4. Gọi hàm cần test
        UserDTO result = userService.register(registerRequest);

        // 5. Kiểm tra kết quả
        assertNotNull(result);
        assertEquals("testuser", result.getUsername());
        assertEquals("ROLE_USER", result.getRole());
        
        // Xác nhận rằng hàm save đã được gọi đúng 1 lần
        verify(userRepository, times(1)).save(any(User.class));
    }

    // --- Test Case 2: Đăng ký thất bại do trùng tên ---
    @Test
    void testRegister_UsernameAlreadyTaken() {
        // 3. Thiết lập hành vi cho Mock
        // Khi userRepository.findByUsername("testuser") được gọi -> trả về "đã tồn tại"
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(savedUser));

        // 4. Kiểm tra xem hàm có ném ra Exception như mong đợi không
        BadRequestException exception = assertThrows(BadRequestException.class, () -> {
            userService.register(registerRequest);
        });

        // 5. Kiểm tra thông báo lỗi
        assertTrue(exception.getMessage().contains("is already taken"));

        // Xác nhận rằng hàm save KHÔNG BAO GIỜ được gọi
        verify(userRepository, never()).save(any(User.class));
    }
}