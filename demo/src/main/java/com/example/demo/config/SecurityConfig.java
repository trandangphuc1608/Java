package com.example.demo.config;

import com.example.demo.security.UserDetailsServiceImpl;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.lang.NonNull;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.session.web.http.CookieSerializer;
import org.springframework.session.web.http.DefaultCookieSerializer;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    // UserDetailsServiceImpl của bạn sẽ được tự động tiêm (inject) vào
    private final UserDetailsServiceImpl userDetailsServiceImpl;

    public SecurityConfig(UserDetailsServiceImpl userDetailsServiceImpl) {
        this.userDetailsServiceImpl = userDetailsServiceImpl;
    }

    /**
     * Bean để mã hóa mật khẩu.
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Bean cấu hình CORS (Cross-Origin Resource Sharing).
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        // Chỉ cho phép origin của React
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000"));
        // Các phương thức cho phép
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        // Cho phép tất cả các header
        configuration.setAllowedHeaders(Arrays.asList("*"));
        // QUAN TRỌNG: Cho phép gửi cookie (để duy trì session)
        configuration.setAllowCredentials(true); 
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // Áp dụng cho tất cả API
        return source;
    }

    /**
     * Bean cấu hình Cookie (SỬA LỖI 401 KHI TẢI LẠI TRANG).
     */
    @Bean
    public CookieSerializer cookieSerializer() {
        DefaultCookieSerializer serializer = new DefaultCookieSerializer();
        // Cần SameSite=None để trình duyệt gửi cookie từ 3000 -> 8081
        serializer.setSameSite("None"); 
        serializer.setUseSecureCookie(false); // Đặt là true nếu bạn dùng HTTPS
        return serializer;
    }

    /**
     * Bean cấu hình chuỗi filter bảo mật chính.
     */
    @Bean
    @SuppressWarnings("unused") // Tắt cảnh báo "tham số không được sử dụng"
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            // 1. Kích hoạt CORS (sử dụng bean corsConfigurationSource ở trên)
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            
            // 2. Tắt CSRF (BẮT BUỘC khi dùng API với Frontend riêng)
            .csrf(AbstractHttpConfigurer::disable)

            // 3. Cấu hình UserDetailsService
            .userDetailsService(userDetailsServiceImpl)

            // 4. Phân Quyền (ĐÂY LÀ PHẦN ĐÃ SẮP XẾP LẠI)
            .authorizeHttpRequests(auth -> auth
                // 4.1. CÁC API CÔNG KHAI (PUBLIC)
                .requestMatchers(HttpMethod.POST, "/api/auth/register").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products", "/api/products/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/categories", "/api/categories/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/uploads/**").permitAll() 
                
                // 4.2. CÁC API CỦA USER (ROLE_USER hoặc ROLE_ADMIN đều vào được)
                // (hasAnyRole tốt hơn hasRole("USER") vì Admin cũng là 1 User)
                .requestMatchers(HttpMethod.POST, "/api/orders").hasAnyRole("USER", "ADMIN")
                .requestMatchers(HttpMethod.GET, "/api/orders", "/api/orders/**").hasAnyRole("USER", "ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/auth/change-password").hasAnyRole("USER", "ADMIN")
                // Wishlist API
                .requestMatchers("/api/wishlist/**").hasAnyRole("USER", "ADMIN")
                // Profile API ("/me")
                .requestMatchers(HttpMethod.GET, "/api/users/me").hasAnyRole("USER", "ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/users/me").hasAnyRole("USER", "ADMIN")
                
                // 4.3. CÁC API CỦA ADMIN (Chỉ ROLE_ADMIN)
                // Quản lý User
                .requestMatchers(HttpMethod.GET, "/api/users").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/users/**").hasRole("ADMIN") // Gộp /:id và /:id/password
                .requestMatchers(HttpMethod.DELETE, "/api/users/**").hasRole("ADMIN")
                // Quản lý Product/Category
                .requestMatchers(HttpMethod.POST, "/api/products", "/api/products/batch", "/api/categories").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT, "/api/products/**", "/api/categories/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/products/**", "/api/categories/**").hasRole("ADMIN")
                // Upload file
                .requestMatchers(HttpMethod.POST, "/api/upload").hasRole("ADMIN") 

                // 4.4. CÁC API CÒN LẠI (BẮT BUỘC ĐĂNG NHẬP)
                .requestMatchers(HttpMethod.GET, "/api/products", "/api/products/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products/newest").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products/featured").permitAll()
                // (Phải nằm cuối cùng)
                .anyRequest().authenticated() 
                // (Phải nằm cuối cùng)
            )

            // 5. Cấu hình Form Login (cho React)
            .formLogin(form -> form
                .loginProcessingUrl("/api/auth/login") 
                .successHandler((request, response, authentication) -> {
                    response.setStatus(HttpServletResponse.SC_OK); // Trả về 200 OK
                })
                .failureHandler((request, response, exception) -> {
                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Sai tên đăng nhập hoặc mật khẩu");
                })
                .permitAll() // Cho phép mọi người truy cập API login
            )

            // 6. Cấu hình Logout
            .logout(logout -> logout
                .logoutUrl("/api/auth/logout") // URL mà React sẽ POST đến để logout
                .deleteCookies("JSESSIONID") // Xóa cookie session
                .logoutSuccessHandler((request, response, authentication) -> {
                    response.setStatus(HttpServletResponse.SC_OK); // Trả về 200 OK
                })
            )

            // 7. Xử lý lỗi 401 (Chưa xác thực)
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint((request, response, authException) -> {
                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Yêu cầu xác thực");
                })
            );

        return http.build();
    }
}