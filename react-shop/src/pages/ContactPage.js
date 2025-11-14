// src/pages/ContactPage.js
import React from 'react';
import './StaticPage.css'; // Sử dụng CSS chung

export default function ContactPage() {
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cảm ơn bạn đã gửi tin nhắn! Chúng tôi sẽ phản hồi sớm nhất có thể.");
    // (Trong dự án thật, bạn sẽ gọi API để gửi email tại đây)
    e.target.reset();
  };

  return (
    <div className="static-page-container">
      <h2>Liên hệ với chúng tôi</h2>
      <p>Chúng tôi luôn sẵn lòng lắng nghe bạn. Vui lòng liên hệ qua các kênh dưới đây:</p>
      
      <div className="contact-info">
        <div className="contact-item">
          <strong>Địa chỉ:</strong>
          <p>số 01, đường Mạc Đĩnh Chi, khu phố Tân Hòa, phường Đông Hòa, thành phố Dĩ An, tỉnh Bình Dương. </p>
        </div>
        <div className="contact-item">
          <strong>Số điện thoại:</strong>
          <p>0981255021 (Hỗ trợ 24/7)</p>
        </div>
        <div className="contact-item">
          <strong>Email:</strong>
          <p>trandangphuc1608@gmail.com</p>
        </div>
        <div className="contact-item">
          <a href="https://www.facebook.com/tran.phuc.476241?locale=vi_VN" title="Facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
        <div className="contact-item">
          <a href="https://www.tiktok.com/@thaivinhphu" title="TikTok" target="_blank" rel="noopener noreferrer">Tiktok</a>
        </div>
        <div className="contact-item">
          <a href="https://ffshare.garena.com/?action=qrcode_add_friend&region=VN&lang=vn&uid=1828650918&version=OB51" title="FreeFire" target="_blank" rel="noopener noreferrer">FreeFire</a>
        </div>
        <div className="contact-item">
          <strong>Genshin Impact:</strong>
          <p>UID: 850013947</p>
        </div>
      </div>

      <h3>Gửi tin nhắn cho chúng tôi</h3>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Họ tên của bạn</label>
          <input type="text" id="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" required />
        </div>
        <div className="form-group">
          <label htmlFor="message">Nội dung</label>
          <textarea id="message" rows="5" required></textarea>
        </div>
        <button type="submit" className="btn-submit-contact">Gửi tin nhắn</button>
      </form>
    </div>
  );
}