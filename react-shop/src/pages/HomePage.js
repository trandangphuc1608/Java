// src/pages/HomePage.js
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import categoryApi from '../api/categoryApi';
import productApi from '../api/productApi';
import ProductList from '../components/ProductList';
import wishlistApi from '../api/wishlistApi';

// Import Slider
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './HomePage.css'; 

// Import ảnh (giả sử bạn đã đổi tên file)
import bannerIphone from '../assets/images/banner-iphone.jpg';
import bannerSamsung from '../assets/images/banner-samsung.jpg';
import bannerOppo from '../assets/images/banner-oppo.jpg';

// --- NHẬN PROPS MỚI ---
export default function HomePage({ user, appSearchQuery }) {
  
  // State cho trang chủ
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // State chung cho ProductList (cả 2 chế độ)
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  
  // State cho tìm kiếm
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const isLoggedIn = !!user;
  const isAdmin = !!user && user.authorities && user.authorities.includes('ROLE_ADMIN');
  const navigate = useNavigate(); // Dùng cho wishlist

  // Cài đặt Slider (Giữ nguyên)
  const sliderSettings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: false,
      pauseOnHover: true
  };
  
  // --- SỬA LẠI LOGIC LOAD DATA ---
  
  // Hàm load dữ liệu trang chủ (banner, featured...)
  const loadHomePageData = useCallback(async () => {
    setLoading(true);
    try {
      let wishlistReq = isLoggedIn && !isAdmin ? wishlistApi.getFavoriteIds() : Promise.resolve({ data: [] });
      const [featuredRes, newestRes, categoriesRes, wishlistRes] = await Promise.all([
        productApi.getFeatured(),
        productApi.getNewest(),
        categoryApi.getAll(),
        wishlistReq
      ]);
      setFeaturedProducts(featuredRes.data);
      setNewProducts(newestRes.data);
      setCategories(categoriesRes.data);
      setFavoriteIds(new Set(wishlistRes.data));
    } catch (err) {
      console.error("Lỗi tải trang chủ:", err);
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, isAdmin]);

  // Hàm load dữ liệu tìm kiếm
  const loadSearchData = useCallback(async (query) => {
    setIsSearching(true);
    setLoading(false); // Tắt loading của trang chủ
    try {
      let wishlistReq = isLoggedIn && !isAdmin ? wishlistApi.getFavoriteIds() : Promise.resolve({ data: [] });
      const [searchRes, wishlistRes] = await Promise.all([
        productApi.searchByName(query),
        wishlistReq
      ]);
      setSearchResults(searchRes.data || []);
      setFavoriteIds(new Set(wishlistRes.data));
    } catch (err) {
      console.error("Lỗi tìm kiếm:", err);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [isLoggedIn, isAdmin]);


  // useEffect chính: Quyết định load Trang chủ hay load Tìm kiếm
  useEffect(() => {
    const query = appSearchQuery?.trim();
    if (query) {
      // Nếu có từ khóa -> Load tìm kiếm
      loadSearchData(query);
    } else {
      // Không có từ khóa -> Load trang chủ
      loadHomePageData();
      setSearchResults([]); // Xóa kết quả tìm kiếm cũ
    }
  }, [appSearchQuery, loadHomePageData, loadSearchData]); // Chạy lại khi từ khóa thay đổi

  
  // (Các hàm helper getImageUrl, handleToggleFavorite giữ nguyên)
  const getImageUrl = (p) => {
    if (!p) return null;
    const img = p.imageUrl || p.image || p.photo || "";
    if (!img) return null;
    if (img.startsWith("http")) return img;
    return `http://localhost:8081${img}`;
  };

  const handleToggleFavorite = async (productId) => {
    if (!isLoggedIn) {
      alert('Vui lòng đăng nhập để yêu thích sản phẩm!');
      navigate('/login');
      return;
    }
    try {
        if (favoriteIds.has(productId)) {
            await wishlistApi.removeFavorite(productId);
            setFavoriteIds(prev => {
                const newSet = new Set(prev);
                newSet.delete(productId);
                return newSet;
            });
        } else {
            await wishlistApi.addFavorite(productId);
            setFavoriteIds(prev => new Set(prev).add(productId));
        }
    } catch (err) {
        alert("Lỗi yêu thích: " + (err.response?.data?.message || err.message));
    }
  };


  // --- SỬA LẠI LOGIC RENDER ---

  // Hiển thị loading chính khi load trang chủ (chế độ không tìm kiếm)
  if (loading) {
    return <div style={{ padding: 20, textAlign: 'center' }}>Đang tải trang chủ...</div>;
  }

  // Biến kiểm tra xem có đang tìm kiếm không
  const isSearchingMode = appSearchQuery && appSearchQuery.trim() !== '';

  return (
    <div className="homepage-container">
      
      {/* Nếu KHÔNG tìm kiếm -> Hiển thị Slider
        Nếu CÓ tìm kiếm -> Ẩn Slider 
      */}
      {!isSearchingMode && (
        <section className="hero-slider-container">
          <Slider {...sliderSettings}>
            {/* Slide 1: iPhone */}
            <div 
              className="hero-slide"
              style={{ backgroundImage: `url(${bannerIphone})` }}
            >
              <div className="hero-content">
                <h1>iPhone 16 Pro Max</h1>
                <p>Trải nghiệm đỉnh cao</p>
                <Link to="/products" className="btn btn-primary">Mua ngay</Link>
              </div>
            </div>

            {/* Slide 2: Samsung */}
            <div 
              className="hero-slide"
              style={{ backgroundImage: `url(${bannerSamsung})` }}
            >
              <div className="hero-content">
                <h1>Galaxy S25 Ultra</h1>
                <p>Siêu phẩm AI Camera</p>
                <Link to="/products" className="btn btn-primary">Xem thêm</Link>
              </div>
            </div>

            {/* Slide 3: OPPO */}
            <div 
              className="hero-slide"
              style={{ backgroundImage: `url(${bannerOppo})` }}
            >
              <div className="hero-content">
                <h1>OPPO Reno14 F 5G</h1>
                <p>Chuyên gia chân dung</p>
                <Link to="/products" className="btn btn-secondary">Xem ngay</Link>
              </div>
            </div>
          </Slider>
        </section>
      )}

      {/* Nếu KHÔNG tìm kiếm -> Hiển thị Service Features
        Nếu CÓ tìm kiếm -> Ẩn 
      */}
      {!isSearchingMode && (
        <section className="service-features">
          <div className="feature-item">🚛 Miễn phí vận chuyển</div>
          <div className="feature-item">🛡️ Hàng chính hãng</div>
          <div className="feature-item">🔄 Bảo hành 12 tháng</div>
        </section>
      )}


      {/* --- HIỂN THỊ CÓ ĐIỀU KIỆN --- */}
      {isSearchingMode ? (
        // --- CHẾ ĐỘ TÌM KIẾM ---
        <section className="product-showcase" style={{ paddingTop: '20px' }}>
          <h2>Kết quả tìm kiếm cho: "{appSearchQuery}"</h2>
          {isSearching ? (
            <div style={{ padding: 20, textAlign: 'center' }}>Đang tìm kiếm...</div>
          ) : searchResults.length === 0 ? (
            <p style={{ padding: '0 20px' }}>Không tìm thấy sản phẩm nào.</p>
          ) : (
            <ProductList
              products={searchResults}
              getImageUrl={getImageUrl}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </section>

      ) : (

        // --- CHẾ ĐỘ TRANG CHỦ BÌNH THƯỜNG ---
        <>
          {/* <section className="category-links">
            <h3>Danh mục</h3>
            <div className="category-grid">
              {categories.slice(0, 4).map(cat => (
                <Link key={cat.id} to={`/categories/${cat.id}`} className="category-card">
                  {cat.name}
                </Link>
              ))}
            </div>
          </section> */}

          <section className="product-showcase">
            <h2>Sản phẩm Nổi bật</h2>
            <ProductList
              products={featuredProducts}
              getImageUrl={getImageUrl}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          </section>
          
          <section className="promo-banner">
            <p>Giảm giá 50% toàn bộ Phụ kiện</p>
            <Link to="/categories" className="btn btn-secondary">Xem ngay</Link>
          </section>

          <section className="product-showcase">
            <h2>Các sản phẩm mới nhất</h2>
            <ProductList
              products={newProducts}
              getImageUrl={getImageUrl}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          </section>
        </>
      )}
    </div>
  );
}