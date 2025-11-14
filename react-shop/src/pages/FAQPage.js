// src/pages/FAQPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './StaticPage.css'; // Tái sử dụng CSS từ các trang tĩnh trước

export default function FAQPage() {
  return (
    <div className="static-page-container">
      <h2>Câu hỏi thường gặp (FAQ)</h2>

      <h3>Về Sản phẩm</h3>
      <div className="faq-item">
        <strong>Hỏi: Hàng của PhucShop có phải hàng chính hãng không?</strong>
        <p>Đáp: 100% sản phẩm bán tại PhucShop là hàng chính hãng, nguyên seal, đầy đủ bảo hành.</p>
      </div>
      <div className="faq-item">
        <strong>Hỏi: Chế độ bảo hành như thế nào?</strong>
        <p>Đáp: Tất cả điện thoại được bảo hành 12 tháng tại các trung tâm bảo hành chính hãng tại Việt Nam.</p>
      </div>

      <h3>Về Vận chuyển</h3>
      <div className="faq-item">
        <strong>Hỏi: Tôi ở tỉnh khác thì bao lâu nhận được hàng?</strong>
        <p>Đáp: Thời gian giao hàng tiêu chuẩn là từ 2-4 ngày làm việc (không tính T7, CN) cho các tỉnh thành khác. Nội thành (HCM, HN, BD) thường nhận trong 24h.</p>
      </div>
      <div className="faq-item">
        <strong>Hỏi: Tôi có được kiểm tra hàng trước khi nhận không?</strong>
        <p>Đáp: Có. PhucShop áp dụng chính sách đồng kiểm. Quý khách vui lòng kiểm tra sản phẩm với bưu tá trước khi thanh toán.</p>
      </div>
      
      <h3>Về Đổi trả</h3>
      <div className="faq-item">
        <strong>Hỏi: Tôi muốn đổi trả sản phẩm thì làm thế nào?</strong>
        <p>Đáp: Vui lòng tham khảo trang <Link to="/policy/returns">Chính sách đổi trả</Link> của chúng tôi để biết thêm chi tiết.</p>
      </div>
    </div>
  );
}