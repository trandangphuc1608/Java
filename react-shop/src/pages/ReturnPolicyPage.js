// src/pages/ReturnPolicyPage.js
import React from 'react';
import './StaticPage.css'; // Tái sử dụng CSS

export default function ReturnPolicyPage() {
  return (
    <div className="static-page-container">
      <h2>Chính sách đổi trả</h2>
      <p>PhucShop cam kết hỗ trợ đổi trả sản phẩm cho quý khách trong vòng 30 ngày đầu tiên nếu phát sinh lỗi từ nhà sản xuất.</p>

      <h3>1. Điều kiện đổi trả</h3>
      <ul>
        <li>Sản phẩm phải được mua tại PhucShop.</li>
        <li>Phát sinh lỗi kỹ thuật không thể khắc phục được, đã được xác nhận bởi trung tâm bảo hành hãng.</li>
        <li>Sản phẩm còn nguyên vẹn, không bị cấn móp, rơi vỡ, vào nước.</li>
        <li>Sản phẩm còn đầy đủ hộp, phụ kiện, sách hướng dẫn, và quà tặng (nếu có).</li>
      </ul>

      <h3>2. Trường hợp không áp dụng đổi trả</h3>
      <ul>
        <li>Sản phẩm bị hư hỏng do lỗi người dùng (rơi, vỡ, vào nước, cấn móp...).</li>
        <li>Sản phẩm đã hết thời hạn 30 ngày đổi trả.</li>
        <li>Lỗi phần mềm hoặc lỗi do sử dụng không đúng hướng dẫn.</li>
      </ul>
      
      <h3>3. Quy trình</h3>
      <p>Vui lòng mang sản phẩm đến cửa hàng PhucShop gần nhất hoặc liên hệ hotline 0900.123.456 để được hướng dẫn gửi sản phẩm về trung tâm bảo hành của hãng kiểm tra. Sau khi có xác nhận lỗi, chúng tôi sẽ tiến hành đổi sản phẩm mới cho quý khách.</p>
    </div>
  );
}