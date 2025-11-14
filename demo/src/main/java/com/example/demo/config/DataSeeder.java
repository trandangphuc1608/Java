package com.example.demo.config;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {
    
    /**
     * Tự động chèn user (admin, user, staff) khi ứng dụng khởi động.
     * Thêm @SuppressWarnings("unused") để tắt cảnh báo cho tham số 'args' không dùng.
     */
    @Bean
    @SuppressWarnings("unused") // Tắt cảnh báo cho 'args'
    public CommandLineRunner seedUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            // 1. Tạo ADMIN
            if (userRepository.findByUsername("admin").isEmpty()) {
                // Sử dụng constructor đầy đủ (nếu có trong Entity User)
                User admin = new User("admin", 
                                      passwordEncoder.encode("admin123"), 
                                      "ROLE_ADMIN");
                userRepository.save(admin);
            }
            
            // 2. Tạo USER
            if (userRepository.findByUsername("user").isEmpty()) {
                User user = new User("user", 
                                     passwordEncoder.encode("user123"), 
                                     "ROLE_USER");
                userRepository.save(user);
            }

            // 3. Tạo STAFF (cũng là USER)
            if (userRepository.findByUsername("staff").isEmpty()) {
                User staff = new User("staff", 
                                      passwordEncoder.encode("staff123"), 
                                      "ROLE_USER");
                userRepository.save(staff);
            }
        };
    }
}

