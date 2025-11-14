package com.example.demo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller này xử lý các trang chung,
 * ví dụ như trang chủ sau khi đăng nhập.
 */
@Controller
public class HomeController {

    /**
     * Xử lý yêu cầu GET đến trang chủ (đường dẫn "/")
     * @return Tên của file view (template) để hiển thị.
     */
    @GetMapping("/")
    public String showHomePage() {
        // Tên "home" này sẽ tương ứng với 1 file template
        // ví dụ: src/main/resources/templates/home.html
        return "home";
    }
}