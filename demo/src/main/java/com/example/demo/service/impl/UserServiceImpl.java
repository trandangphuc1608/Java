// src/main/java/com/example/demo/service/impl/UserServiceImpl.java
package com.example.demo.service.impl;

import com.example.demo.dto.RegisterRequest;
import com.example.demo.dto.UserDTO;
import com.example.demo.entity.User;
import com.example.demo.exception.BadRequestException; 
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

// Import các lớp cần thiết cho 2 hàm mới
import com.example.demo.exception.ResourceNotFoundException;
import org.springframework.security.core.context.SecurityContextHolder;

@Service // Đánh dấu đây là một Service Bean
@Transactional // Đảm bảo các thao tác CSDL là atomic (nếu bạn dùng @Transactional)
public class UserServiceImpl implements UserService { // Class này implement UserService

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder; // Thêm PasswordEncoder

    // Tiêm (Inject) UserRepository và PasswordEncoder
    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder; // Khởi tạo
    }

    /**
     * Lấy tất cả user và chuyển đổi sang DTO
     */
    @Override // Triển khai hàm findAll()
    @Transactional(readOnly = true) // Tối ưu cho việc đọc
    public List<UserDTO> findAll() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(this::convertToDTO) // Chuyển đổi từng User Entity sang UserDTO
                .collect(Collectors.toList());
    }

    /**
     * Logic đăng ký tài khoản mới
     */
    @Override // <-- TRIỂN KHAI HÀM REGISTER() CÒN THIẾU
    public UserDTO register(RegisterRequest registerRequest) {
        // 1. Kiểm tra xem username đã tồn tại chưa
        if (userRepository.findByUsername(registerRequest.getUsername()).isPresent()) {
            // Ném ra một lỗi BadRequestException
            throw new BadRequestException("Error: Username '" + registerRequest.getUsername() + "' is already taken!");
        }

        // 2. Tạo đối tượng User mới
        User user = new User();
        user.setUsername(registerRequest.getUsername());
        
        // 3. Mã hóa mật khẩu
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        
        // 4. Đặt quyền (role) mặc định là ROLE_USER
        user.setRole("ROLE_USER");

        // 5. Lưu vào CSDL
        User savedUser = userRepository.save(user);

        // 6. Chuyển đổi sang DTO để trả về an toàn
        return convertToDTO(savedUser);
    }

    /**
     * (Admin) Cập nhật role của user
     */
    @Override
    public UserDTO updateUser(Long id, UserDTO userDTO) {
        // 1. Tìm user
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));

        // 2. Kiểm tra an toàn: Không cho sửa user "admin"
        if ("admin".equals(user.getUsername())) {
            throw new BadRequestException("Cannot modify root admin user.");
        }

        // 3. Cập nhật Username (nếu có thay đổi)
        String newUsername = userDTO.getUsername();
        if (newUsername != null && !newUsername.isBlank() && !newUsername.equals(user.getUsername())) {
            // Kiểm tra username mới có bị trùng không
            if (userRepository.findByUsername(newUsername).isPresent()) {
                throw new BadRequestException("Error: Username '" + newUsername + "' is already taken!");
            }
            user.setUsername(newUsername);
        }

        // 4. Cập nhật Role (nếu có thay đổi)
        String newRole = userDTO.getRole();
        if (newRole != null && !newRole.isBlank() && !newRole.equals(user.getRole())) {
            if (!newRole.equals("ROLE_ADMIN") && !newRole.equals("ROLE_USER")) {
                throw new BadRequestException("Invalid role. Must be 'ROLE_ADMIN' or 'ROLE_USER'.");
            }
            
            // Kiểm tra an toàn: Không cho tự hạ quyền của mình
            String currentAdminUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            if (user.getUsername().equals(currentAdminUsername) && newRole.equals("ROLE_USER")) {
                 throw new BadRequestException("Cannot demote your own admin account.");
            }
            
            user.setRole(newRole);
        }
        
        // --- THÊM CẬP NHẬT FULLNAME VÀ PHONE (Nếu Admin sửa) ---
        // (Lưu ý: Admin cũng có thể cập nhật các trường này)
        if (userDTO.getFullName() != null) {
            user.setFullName(userDTO.getFullName());
        }
        if (userDTO.getPhoneNumber() != null) {
            user.setPhoneNumber(userDTO.getPhoneNumber());
        }
        // --- KẾT THÚC CẬP NHẬT FULLNAME/PHONE ---

        // 5. Lưu và trả về
        User updatedUser = userRepository.save(user);
        return convertToDTO(updatedUser);
    }

    @Override
    public void updateUserPassword(Long id, String newPassword) {
        if (newPassword == null || newPassword.isBlank() || newPassword.length() < 6) {
            throw new BadRequestException("New password must be at least 6 characters long.");
        }

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
        
        // (Cho phép Admin reset pass của "admin" gốc nếu cần)

        // Mã hóa và đặt mật khẩu mới
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    /**
     * (Admin) Xóa một user
     */
    @Override
    public void deleteUser(Long id) {
        // 1. Tìm user
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));

        // 2. Kiểm tra an toàn: Không cho xóa user "admin"
        if ("admin".equals(user.getUsername())) {
            throw new BadRequestException("Cannot delete root admin user.");
        }

        // 3. Kiểm tra an toàn: Không cho Admin tự xóa chính mình
        String currentAdminUsername = SecurityContextHolder.getContext().getAuthentication().getName();
        if (user.getUsername().equals(currentAdminUsername)) {
            throw new BadRequestException("Cannot delete your own admin account.");
        }

        // 4. Xóa user
        userRepository.delete(user);
    }

    // --- THÊM 2 HÀM MỚI ---
    @Override
    @Transactional(readOnly = true)
    public UserDTO getMyProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));
        return convertToDTO(user);
    }

    @Override
    public UserDTO updateMyProfile(String currentUsername, UserDTO profileDto) {
        User user = userRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", currentUsername));

        // 1. Cập nhật Họ tên và SĐT (Giữ nguyên)
        user.setFullName(profileDto.getFullName());
        user.setPhoneNumber(profileDto.getPhoneNumber());

        // 2. Xử lý cập nhật Username (MỚI)
        String newUsername = profileDto.getUsername();
        
        // Kiểm tra nếu username có thay đổi
        if (newUsername != null && !newUsername.isBlank() && !newUsername.equals(currentUsername)) {
            
            // 2a. Kiểm tra an toàn: Không cho đổi username của "admin"
            if ("admin".equals(currentUsername)) {
                throw new BadRequestException("Cannot change the username of the root admin account.");
            }

            // 2b. Kiểm tra username mới có bị trùng không
            if (userRepository.findByUsername(newUsername).isPresent()) {
                throw new BadRequestException("Error: Username '" + newUsername + "' is already taken!");
            }
            
            // 2c. Cập nhật username
            user.setUsername(newUsername);
        }

        User updatedUser = userRepository.save(user);
        return convertToDTO(user); // Đã bao gồm fullName, phoneNumber
    }
    
    // --- HÀM CONVERT DTO (ĐÃ CẬP NHẬT) ---
    private UserDTO convertToDTO(User user) {
        if (user == null) { // Thêm kiểm tra null
            return null;
        }
        UserDTO userDTO = new UserDTO();
        userDTO.setId(user.getId());
        userDTO.setUsername(user.getUsername());
        userDTO.setRole(user.getRole());
        // Thêm 2 dòng này
        userDTO.setFullName(user.getFullName());
        userDTO.setPhoneNumber(user.getPhoneNumber());
        return userDTO;
    }
}