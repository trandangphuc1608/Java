// src/pages/PrivacyPolicyPage.js
import React from 'react';
import './StaticPage.css'; // Sử dụng CSS chung

export default function PrivacyPolicyPage() {
  return (
    <div className="static-page-container">
      <h2>Chính sách bảo mật</h2>
      <p>PhucShop cam kết bảo vệ thông tin cá nhân của khách hàng. Vui lòng đọc kỹ chính sách dưới đây:</p>
      
      <h3>1. Mục đích thu thập thông tin</h3>
      <p>Chúng tôi thu thập thông tin (tên, SĐT, địa chỉ, email) để xử lý đơn hàng, giao hàng và hỗ trợ khách hàng. Chúng tôi không sử dụng thông tin của bạn cho mục đích nào khác ngoài việc phục vụ quá trình mua sắm.</p>

      <h3>2. Phạm vi sử dụng thông tin</h3>
      <p>Thông tin của bạn chỉ được sử dụng nội bộ tại PhucShop và chia sẻ cho đối tác vận chuyển để thực hiện giao hàng. Chúng tôi cam kết không bán hoặc chia sẻ thông tin của bạn cho bên thứ ba nào khác vì mục đích thương mại.</p>
      
      <h3>3. Bảo mật thông tin</h3>
      <p>Chúng tôi sử dụng các biện pháp kỹ thuật (mã hóa SSL) và quy trình quản lý nghiêm ngặt để bảo vệ dữ liệu của bạn khỏi bị truy cập trái phép.</p>
      
      <h3>4. Thời gian lưu trữ</h3>
      <p>Thông tin tài khoản của khách hàng sẽ được lưu trữ cho đến khi có yêu cầu hủy bỏ từ khách hàng. Dữ liệu đơn hàng sẽ được lưu trữ theo quy định của pháp luật về kế toán.</p>
    </div>
  );
}