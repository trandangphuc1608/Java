// src/components/ProductCard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductCard({ 
  product, getImageUrl,
  isFavorited, onToggleFavorite // <-- 1. NHẬN PROPS MỚI
}) {

  const navigate = useNavigate();
  const imgUrl = getImageUrl(product) || 'https://via.placeholder.com/300?text=No+Image';
  const isOutOfStock = product.quality <= 0;

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  // --- 2. SỬA LẠI HÀM NÀY ---
  const handleFavoriteClick = (e) => {
    e.stopPropagation(); // Ngăn click vào card
    
    // Gọi hàm từ component cha (ProductPage)
    if (onToggleFavorite) {
      onToggleFavorite(product.id);
    }
  };

  return (
    <div className="product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      
      {/* (Phần Ảnh) */}
      <div className="product-card-image-link">
        {isOutOfStock && <span className="product-stock-badge out">Hết hàng</span>}
        <img
          src={imgUrl}
          alt={product.name}
          className="product-card-image"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300?text=No+Image'; }}
        />
      </div>
      
      {/* (Phần Tên & Giá) */}
      <div className="product-card-content">
        {product.categoryName && (
          <span className="product-card-category">{product.categoryName}</span>
        )}
        <h3 className="product-card-name">
          {product.name}
        </h3>
        <p className="product-card-price">{product.price?.toLocaleString()} ₫</p>
      </div>
      
      {/* --- 3. SỬA LẠI JSX NÚT BẤM --- */}
      <div className="product-card-actions">
        <button
          // Thêm/xóa class 'active' dựa trên prop 'isFavorited'
          className={`action-btn favorite-btn ${isFavorited ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          title="Thêm vào yêu thích"
        >
          {/* Đổi icon dựa trên prop 'isFavorited' */}
          <span className="favorite-icon">{isFavorited ? '❤️' : '♡'}</span> 
          Yêu thích
        </button>
      </div>
    </div>
  );
}