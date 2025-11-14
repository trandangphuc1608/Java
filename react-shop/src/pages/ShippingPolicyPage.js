// src/pages/ShippingPolicyPage.js
import React from 'react';
import './StaticPage.css'; // Sử dụng CSS chung

export default function ShippingPolicyPage() {
  return (
    <div className="static-page-container">
      <h2>Chính sách vận chuyển</h2>

      <h3>1. Phí vận chuyển</h3>
      <p>PhucShop áp dụng chính sách **Miễn phí vận chuyển** cho tất cả các đơn hàng điện thoại trên toàn quốc.</p>
      <p>Đối với các đơn hàng phụ kiện, phí vận chuyển đồng giá 20.000đ.</p>

      <h3>2. Thời gian giao hàng</h3>
      <ul>
        <li><strong>Nội thành (TP.HCM, Hà Nội, Bình Dương):</strong> Giao hàng trong 24h.</li>
        <li><strong>Các tỉnh thành khác:</strong> Giao hàng từ 2-4 ngày làm việc.</li>
      </ul>
      
      <h3>3. Kiểm tra hàng</h3>
      <p>Quý khách được phép đồng kiểm (mở hàng và kiểm tra) sản phẩm cùng nhân viên giao hàng trước khi thanh toán. Vui lòng đảm bảo sản phẩm đúng mẫu mã, không bị móp mép, và còn nguyên seal (nếu có) trước khi nhận hàng.</p>
      <p>Nếu phát hiện sản phẩm có vấn đề, quý khách vui lòng từ chối nhận hàng và liên hệ ngay hotline 0900.123.456 để được hỗ trợ.</p>
    </div>
  );
}