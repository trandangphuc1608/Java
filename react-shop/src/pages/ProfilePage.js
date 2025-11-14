// src/pages/ProfilePage.js
import React, { useState } from 'react';
import './ProfilePage.css'; // Import CSS

// Import các trang con (lần này là file thật)
import ProfileInfo from './profile/ProfileInfo';
import AddressManagement from './profile/AddressManagement';
// import PaymentManagement from './profile/PaymentManagement'; // Bỏ qua
// Import 2 trang đã có
import OrderHistoryPage from './OrderHistoryPage';
import WishlistPage from './WishlistPage';

// Nhận prop 'user' từ App.js
export default function ProfilePage({ user }) {
  const [activeTab, setActiveTab] = useState('profile'); // Mặc định là 'Thông tin cá nhân'

  // Hàm render nội dung dựa trên tab
  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileInfo user={user} />;
      case 'address':
        return <AddressManagement />;
      case 'orders':
        return <OrderHistoryPage />; // Tái sử dụng
      case 'wishlist':
        return <WishlistPage user={user} />; // Tái sử dụng
      // case 'payment': // Bỏ qua
      //   return <PaymentManagement />;
      default:
        return <ProfileInfo user={user} />;
    }
  };

  return (
    <div className="profile-dashboard">
      {/* === 1. MENU BÊN TRÁI === */}
      <nav className="profile-sidebar">
        <button 
          className={`profile-sidebar-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Thông tin cá nhân
        </button>
        <button 
          className={`profile-sidebar-item ${activeTab === 'address' ? 'active' : ''}`}
          onClick={() => setActiveTab('address')}
        >
          Địa chỉ giao hàng
        </button>
        <button 
          className={`profile-sidebar-item ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Quản lý đơn hàng
        </button>
        <button 
          className={`profile-sidebar-item ${activeTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('wishlist')}
        >
          Sản phẩm yêu thích
        </button>
        {/* Bỏ nút "Phương thức thanh toán" */}
      </nav>

      {/* === 2. NỘI DUNG BÊN PHẢI === */}
      <main className="profile-content">
        {renderContent()}
      </main>
    </div>
  );
}