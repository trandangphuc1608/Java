// src/pages/ProductDetailPage.js
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import productApi from '../api/productApi';
import authService from '../services/authService';
import cartService from '../services/cartService';
import './ProductDetailPage.css'; // <-- Import file CSS

// 1. Nhận { user } từ App.js để sửa lỗi stale state
export default function ProductDetailPage({ onCartUpdate, user }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 2. Thêm state cho số lượng
  const [quantity, setQuantity] = useState(1);
  
  const { id } = useParams();
  const navigate = useNavigate();

  // 3. Lấy state đăng nhập từ prop
  const isLoggedIn = !!user;
  const isAdmin = !!user && user.authorities && user.authorities.includes('ROLE_ADMIN');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await productApi.getById(id);
        setProduct(res.data);
      } catch (err) {
        console.error("Lỗi tải sản phẩm:", err);
        setError("Không tìm thấy sản phẩm hoặc đã xảy ra lỗi.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const getImageUrl = (prod) => {
    const imgUrl = prod?.imageUrl || prod?.image || prod?.photo;
    if (!imgUrl) return 'https://via.placeholder.com/600x600/f0f0f0/cccccc?text=No+Image';
    return imgUrl.startsWith('http') ? imgUrl : `http://localhost:8081${imgUrl}`;
  };

  // 4. Các hàm xử lý số lượng
  const handleQuantityChange = (e) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) value = 1;
    if (product && value > product.quality) value = product.quality;
    setQuantity(value);
  };

  const increaseQuantity = () => {
    if (!product) return;
    setQuantity(prev => Math.min(prev + 1, product.quality));
  };

  const decreaseQuantity = () => {
    setQuantity(prev => Math.max(prev - 1, 1));
  };

  // 5. Hàm kiểm tra và thêm vào giỏ (dùng chung)
  const addItemToCart = () => {
    if (!product || product.quality <= 0) {
      alert('Sản phẩm đã hết hàng!');
      return false;
    }
    const numQuantity = Number(quantity);
    if (numQuantity <= 0) {
      alert('Số lượng phải lớn hơn 0');
      return false;
    }
    const currentCart = cartService.getCart();
    const itemInCart = currentCart.find(item => item.id === product.id);
    const currentQuantityInCart = itemInCart ? Number(itemInCart.quantity) : 0;

    if (currentQuantityInCart + numQuantity > product.quality) {
      alert(`Số lượng tồn kho không đủ! (Tồn kho: ${product.quality}, Trong giỏ: ${currentQuantityInCart})`);
      return false;
    }

    cartService.addToCart(product, numQuantity);
    onCartUpdate?.();
    return true; // Báo hiệu đã thêm thành công
  };

  // 6. Hàm "Thêm vào giỏ" (chỉ thêm)
  const handleAddToCart = () => {
    if (addItemToCart()) {
      alert(`${quantity} x ${product.name} đã được thêm vào giỏ hàng!`);
    }
  };

  // 7. Hàm "Mua ngay" (thêm VÀ chuyển trang)
  const handleBuyNow = () => {
    if (addItemToCart()) {
      // Thêm thành công, điều hướng đến giỏ hàng
      navigate('/cart');
    }
  };

  const handleBack = () => {
    navigate(-1);
  };
  
  // (Phần loading và error giữ nguyên)
  if (loading) {
    return <div className="detail-status-container">Đang tải sản phẩm...</div>;
  }
  if (error) {
    return (
      <div className="detail-status-container error">
        <p>{error}</p>
        <button onClick={handleBack} className="btn btn-primary">
          Quay lại
        </button>
      </div>
    );
  }
  if (!product) return null;

  return (
    <div className="detail-container">
      {/* (Breadcrumb, Nút quay lại giữ nguyên) */}
      <nav className="breadcrumbs">
        {/* ... */}
      </nav>
      <button onClick={handleBack} className="btn-back">
        ‹ Quay lại
      </button>

      <div className="detail-layout">
        {/* === CỘT BÊN TRÁI (ẢNH) === */}
        <div className="detail-image-gallery">
          <div className="featured-image-wrapper">
            <img
              src={getImageUrl(product)}
              alt={product.name}
              className="featured-image"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/600x600/f0f0f0/cccccc?text=No+Image'; }}
            />
          </div>
          <div className="thumbnail-list">
            <div className="thumbnail-item active">
              <img src={getImageUrl(product)} alt="thumbnail 1" />
            </div>
          </div>
        </div>

        {/* === CỘT BÊN PHẢI (THÔNG TIN) === */}
        <div className="detail-info">
          {/* (Tên, Giá, Tồn kho, Danh mục, Mô tả giữ nguyên) */}
          <h1 className="detail-title">{product.name}</h1>
          <div className="detail-meta">
             <p className="detail-category">
                <strong>Danh mục:</strong>{' '}
                <Link to={`/categories/${product.categoryId}`}>
                  {product.categoryName || 'Chưa phân loại'}
                </Link>
             </p>
          </div>
          <div className="detail-price-stock">
            <div className="detail-price">
              {product.price?.toLocaleString()} ₫
            </div>
            <p className={product.quality > 0 ? 'detail-stock in-stock' : 'detail-stock out-of-stock'}>
              {product.quality > 0 ? `Còn hàng (${product.quality})` : 'Hết hàng'}
            </p>
          </div>
          <div className="detail-description">
            <p>{product.description || (<em>Không có mô tả.</em>)}</p>
          </div>

          {/* === KHU VỰC HÀNH ĐỘNG (Đã cập nhật) === */}
          <div className="detail-actions">
            {isLoggedIn && !isAdmin && (
              <>
                {/* Bộ chọn số lượng */}
                <div className="quantity-selector">
                  <button onClick={decreaseQuantity} disabled={quantity <= 1}>-</button>
                  <input 
                    type="number" 
                    value={quantity} 
                    onChange={handleQuantityChange}
                    min="1"
                    max={product.quality}
                  />
                  <button onClick={increaseQuantity} disabled={quantity >= product.quality || product.quality <= 0}>+</button>
                </div>
                
                {/* 2 Nút bấm */}
                <div className="detail-buttons-group">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.quality <= 0}
                    className="btn btn-add-to-cart-secondary" // Nút "Thêm vào giỏ" (màu nhạt)
                  >
                    Thêm vào giỏ
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={product.quality <= 0}
                    className="btn btn-buy-now-primary" // Nút "Mua ngay" (màu đỏ)
                  >
                    Mua ngay
                  </button>
                </div>
              </>
            )}

            {/* (Admin và Guest giữ nguyên) */}
            {isAdmin && (
              <Link to={`/products/edit/${product.id}`} className="btn btn-edit">
                Chỉnh sửa
              </Link>
            )}
            {!isLoggedIn && (
              <p className="login-prompt">
                Vui lòng <Link to="/login">đăng nhập</Link> để mua hàng.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}