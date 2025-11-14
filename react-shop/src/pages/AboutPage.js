// src/pages/AboutPage.js
import React from 'react';
import './StaticPage.css'; // Sử dụng CSS chung

export default function AboutPage() {
  return (
    <div className="static-page-container">
      <h2>Về PhucShop</h2>
      <p>Chào mừng bạn đến với PhucShop!</p>
      <p>Chúng tôi tự hào là nhà cung cấp hàng đầu các sản phẩm điện thoại thông minh chính hãng. Sứ mệnh của chúng tôi là mang đến cho khách hàng những sản phẩm công nghệ mới nhất với mức giá cạnh tranh và dịch vụ chăm sóc khách hàng tuyệt vời.</p>
      <p>Được thành lập vào năm 2025, PhucShop khởi đầu là một cửa hàng nhỏ tại Dĩ An, Bình Dương. Đến nay, chúng tôi đã phát triển thành một thương hiệu uy tín, phục vụ hàng ngàn khách hàng trên toàn quốc.</p>
      
      <h3>Giá trị của chúng tôi</h3>
      <ul>
        <li><strong>Chất lượng:</strong> Cam kết 100% sản phẩm chính hãng, nguyên seal.</li>
        <li><strong>Giá cả:</strong> Luôn nỗ lực mang đến mức giá tốt nhất thị trường.</li>
        <li><strong>Dịch vụ:</strong> Hỗ trợ khách hàng 24/7, chính sách bảo hành và đổi trả minh bạch.</li>
      </ul>
    </div>
  );
}