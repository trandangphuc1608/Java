// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Cột 1: Giới thiệu */}
        <div className="footer-column">
          <h4>PhucShop 📱</h4>
          <p>Chuyên cung cấp điện thoại chính hãng từ các thương hiệu hàng đầu. Cam kết chất lượng, giá cả tốt nhất.</p>
          <div className="footer-social-icons">
            {/* Bạn có thể thay bằng icon thật sau */}
            <a href="https://www.facebook.com/tran.phuc.476241?locale=vi_VN" title="Facebook" target="_blank" rel="noopener noreferrer">FB</a> 
            <a href="https://www.tiktok.com/@thaivinhphu" title="TikTok" target="_blank" rel="noopener noreferrer">TT</a>
          </div>
        </div>

        {/* Cột 2: Về PhucShop */}
        <div className="footer-column">
          <h4>Về PhucShop</h4>
          <Link to="/about">Về chúng tôi</Link>
          <Link to="/contact">Liên hệ</Link>
          <Link to="/policy/privacy">Chính sách bảo mật</Link>
          <Link to="/policy/shipping">Chính sách vận chuyển</Link>
        </div>

        {/* Cột 3: Hỗ trợ */}
        <div className="footer-column">
          <h4>Hỗ trợ Khách hàng</h4>
          <Link to="/faq">Câu hỏi thường gặp (FAQ)</Link>
          <Link to="/policy/returns">Chính sách đổi trả</Link>
          <Link to="/orders">Kiểm tra đơn hàng</Link>
        </div>

        {/* Cột 4: Liên hệ */}
        <div className="footer-column">
          <h4>Liên hệ</h4>
          <p>📍 KTX Khu B, Dĩ An, Bình Dương</p>
          <p>📞 0981255021</p>
          <p>✉️ trandangphuc1608@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 PhucShop. Đã đăng ký Bản quyền.</p>
      </div>
    </footer>
  );
}