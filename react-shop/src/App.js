// src/App.js
import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import ProductPage from './pages/ProductPage';
import CategoryPage from './pages/CategoryPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import UserManagementPage from './pages/UserManagementPage';
import authService from './services/authService';
import cartService from './services/cartService';
import categoryApi from './api/categoryApi';
import WishlistPage from './pages/WishlistPage'; 
import ProfilePage from './pages/ProfilePage';
import HomePage from './pages/HomePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
import FAQPage from './pages/FAQPage';
import ReturnPolicyPage from './pages/ReturnPolicyPage';
import AdminLoginPage from './pages/AdminLoginPage';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderManagementPage from './pages/OrderManagementPage';
import productApi from './api/productApi';

import './App.css';

function AppContent() {
  const [user, setUser] = useState(authService.getUser());
  const [authReady, setAuthReady] = useState(false);
  const [cartItemCount, setCartItemCount] = useState(cartService.getItemCount());
  
  // Header state
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState(''); // State của ô input
  const [suggestions, setSuggestions] = useState([]);

  // State tìm kiếm chính
  const [appSearchQuery, setAppSearchQuery] = useState(''); 

  const navigate = useNavigate();

  const updateUser = useCallback((userData) => {
    setUser(userData);
  }, []);

  const updateCartCount = useCallback(() => {
    setCartItemCount(cartService.getItemCount());
  }, []);

  // Lấy categories (chỉ user, không admin)
  useEffect(() => {
    if (user && user.authorities && !user.authorities.includes('ROLE_ADMIN')) { 
      const loadCategories = async () => {
        try {
          const res = await categoryApi.getAll();
          if (Array.isArray(res.data)) {
            setCategories(res.data);
          }
        } catch (error) {
          console.error("Lỗi khi tải categories:", error);
        }
      };
      loadCategories();
    }
  }, [user]); 

  // Kiểm tra session (Giữ nguyên)
  useEffect(() => {
    const checkSession = async () => {
      try {
        const userFromApi = await authService.getCurrentUser();
        updateUser(userFromApi);
      } catch (error) {
        if (error.response?.status === 401) {
          console.log("Không có session.");
        } else {
          console.error("Lỗi kiểm tra session:", error);
        }
        updateUser(null);
      } finally {
        setAuthReady(true);
        updateCartCount();
      }
    };
    checkSession();

    const cartUpdateHandler = () => updateCartCount();
    window.addEventListener('cart-updated', cartUpdateHandler);

    const storageHandler = () => {
      updateUser(authService.getUser());
      updateCartCount();
    };
    window.addEventListener('storage', storageHandler);

    return () => {
      window.removeEventListener('cart-updated', cartUpdateHandler);
      window.removeEventListener('storage', storageHandler);
    };
  }, [updateUser, updateCartCount]);

  // Xử lý logout, login (Giữ nguyên)
  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (err) {
      console.error("Lỗi logout:", err);
    } finally {
      updateUser(null);
      updateCartCount();
      navigate('/login');
    }
  };

  const onLoginSuccess = (userData) => {
    updateUser(userData);
    updateCartCount();
  };

  // Logic Search (Giữ nguyên)
  const fetchSuggestions = useCallback(async (query) => {
    try {
      const res = await productApi.searchByName(query);
      const productNames = res.data.map(p => p.name);
      setSuggestions(productNames.slice(0, 5)); 
    } catch (err) {
      console.error("Lỗi search suggest:", err);
      setSuggestions([]);
    }
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 1) {
      fetchSuggestions(query);
    } else {
      setSuggestions([]);
    }
    if (query.trim() === '') {
      setAppSearchQuery('');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() === '') {
        setAppSearchQuery(''); 
        return;
    }
    setSuggestions([]);
    setAppSearchQuery(searchQuery); 
    navigate('/'); 
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setSuggestions([]);
    setAppSearchQuery(suggestion); 
    navigate('/'); 
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSuggestions([]);
    setAppSearchQuery(''); 
  };

  if (!authReady) {
    return <div style={{ padding: 20, textAlign: 'center' }}>Đang tải ứng dụng...</div>;
  }

  const isAdmin = authService.isAdmin();
  const isLoggedIn = !!user; 

  return (
    <>
      {/* === HEADER (Giữ nguyên) === */}
      {isAdmin ? (
        <nav className="admin-header">
          <div className="admin-header-logo">Admin Panel</div>
          <div className="admin-nav-links">
            <Link to="/products" className="admin-nav-link">Quản lí sản phẩm</Link>
            <Link to="/categories" className="admin-nav-link">Quản lí danh mục</Link>
            <Link to="/manage-orders" className="admin-nav-link">Quản lí đơn hàng</Link>
            <Link to="/manage-users" className="admin-nav-link">Quản lí user</Link>
            <Link to="/" className="admin-nav-link" onClick={clearSearch}>Xem trang người dùng</Link>
          </div>
          <div className="admin-header-user">
            <span>Xin chào, {user?.username}</span>
            <button onClick={handleLogout} className="admin-logout-btn">Đăng xuất</button>
          </div>
        </nav>
      ) : (
        <div className="sticky-header-container">
          <div className="top-bar">
            <Link to="/" className="logo-link" onClick={clearSearch}>PhucShop 📱</Link>
            <div className="phone-dropdown">
              <button className="dropdown-btn">Điện thoại ▾</button>
              <div className="dropdown-content">
                {categories.length > 0 ? (
                  categories.map(cat => (
                    <Link key={cat.id} to={`/categories/${cat.id}`}>{cat.name}</Link>
                  ))
                ) : (
                  <span style={{ padding: '10px 15px', display: 'block' }}>Đang tải...</span>
                )}
                <Link to="/categories" style={{ fontWeight: 'bold', borderTop: '1px solid #eee' }}>
                  Xem tất cả
                </Link>
              </div>
            </div>
            <form className="search-bar-container" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                className="search-input"
                placeholder="Tìm kiếm 'iPhone 15'..."
                value={searchQuery}
                onChange={handleSearchChange}
                onBlur={() => setTimeout(() => setSuggestions([]), 150)}
              />
              <button type="submit" className="search-btn">🔍</button>
              {suggestions.length > 0 && (
                <div className="search-suggestions">
                  {suggestions.map((s, index) => (
                    <div 
                      key={index} 
                      className="suggestion-item"
                      onMouseDown={() => handleSuggestionClick(s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </form>
            <div className="header-icons">
              {isLoggedIn && (
                <Link to="/wishlist" className="icon-link" title="Sản phẩm yêu thích">
                  <span>❤️</span>
                </Link>
              )}
              <Link to="/cart" className="icon-link cart-icon-wrapper">
                <span>🛒</span>
                {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
              </Link>
              {user ? ( 
                <div className="account-dropdown">
                  <Link to="#" className="icon-link">👤</Link>
                  <div className="account-dropdown-content">
                    <span className="account-username">Xin chào, {user.username}</span>
                    <Link to="/profile">Hồ sơ của tôi</Link> 
                    <Link to="/orders">Lịch sử đơn hàng</Link>
                    <button onClick={handleLogout} className="logout-btn-header">Đăng xuất</button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="icon-link" title="Đăng nhập/Đăng ký">👤</Link>
              )}
            </div>
          </div>
          <nav className="nav-bar">
            <Link to="/" className="nav-link" onClick={clearSearch}>Trang chủ</Link>
            <Link to="/products" className="nav-link">Sản phẩm</Link>
            <Link to="/contact" className="nav-link">Liên hệ</Link>
          </nav>
        </div>
      )}

      {/* === ROUTES (Giữ nguyên) === */}
      <Routes>
        <Route path="/login" element={<LoginPage onLoginSuccess={onLoginSuccess} onCartUpdate={updateCartCount} />} />
        <Route path="/admin/login" element={<AdminLoginPage onLoginSuccess={onLoginSuccess} />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* User Routes */}
        <Route path="/cart" element={<ProtectedRoute><CartPage onCartUpdate={updateCartCount} /></ProtectedRoute>} />
        {/* Route Checkout (đã import ở trên) */}
        <Route path="/checkout" element={<ProtectedRoute><CheckoutPage onCartUpdate={updateCartCount} /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage user={user} /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute><WishlistPage user={user} /></ProtectedRoute>} />

        {/* Admin Routes */}
        <Route path="/manage-users" element={<AdminRoute><UserManagementPage /></AdminRoute>} />
        {/* Route Quản lý Đơn hàng (đã import ở trên) */}
        <Route path="/manage-orders" element={<AdminRoute><OrderManagementPage /></AdminRoute>} />

        {/* Common Routes */}
        <Route 
          path="/products/:id" 
          element={
            <ProtectedRoute>
              <ProductDetailPage onCartUpdate={updateCartCount} user={user} />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/products" 
          element={
            <ProtectedRoute>
              <ProductPage onCartUpdate={updateCartCount} user={user} appSearchQuery={appSearchQuery} />
            </ProtectedRoute>
          } 
        />
        <Route path="/categories" element={<ProtectedRoute><CategoryPage /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><ContactPage /></ProtectedRoute>} />
        
        {/* Static Page Routes */}
        <Route path="/about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
        <Route path="/policy/privacy" element={<ProtectedRoute><PrivacyPolicyPage /></ProtectedRoute>} />
        <Route path="/policy/shipping" element={<ProtectedRoute><ShippingPolicyPage /></ProtectedRoute>} />
        <Route path="/faq" element={<ProtectedRoute><FAQPage /></ProtectedRoute>} />
        <Route path="/policy/returns" element={<ProtectedRoute><ReturnPolicyPage /></ProtectedRoute>} />
        
        {/* Home & Fallback */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <HomePage 
                user={user} 
                appSearchQuery={appSearchQuery} 
              />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="*" 
          element={
            <ProtectedRoute>
              <HomePage user={user} appSearchQuery={appSearchQuery} />
            </ProtectedRoute>
          } 
        />
      </Routes>
      
      {!isAdmin && (
        <Footer />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;