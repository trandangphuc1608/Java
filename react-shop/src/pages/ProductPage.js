// src/pages/ProductPage.js
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import productApi from "../api/productApi";
import categoryApi from "../api/categoryApi";
import authService from "../services/authService";
import cartService from "../services/cartService";
import wishlistApi from "../api/wishlistApi"; // wishlist API
import ProductForm from "../components/ProductForm";
// Bỏ ProductFilter
import ProductList from "../components/ProductList";

export default function ProductPage({ onCartUpdate, user }) {
  // ================= STATE =================
  const [products, setProducts] = useState([]); // Danh sách gốc từ API
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null); // null = Tạo, object = Sửa
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState(new Set());

  // State mới cho Lọc & Sắp xếp (cho User)
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filterMinPrice, setFilterMinPrice] = useState("");
  const [filterMaxPrice, setFilterMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("default"); // default | price_asc | price_desc

  const navigate = useNavigate();

  // Quyền (lấy từ prop 'user' do App.js truyền xuống)
  const isLoggedIn = !!user;
  const isAdmin = !!user && user.authorities && user.authorities.includes("ROLE_ADMIN");

  // ================= HELPERS =================
  const getImageUrl = useCallback((p) => {
    if (!p) return null;
    const img = p.imageUrl || p.image || p.photo || "";
    if (!img) return null;
    if (img.startsWith("http")) return img;
    // đảm bảo path bắt đầu với '/'
    return `http://localhost:8081${img.startsWith("/") ? "" : "/"}${img}`;
  }, []);

  const setSafeArray = useCallback((setter, data, key = "content") => {
    if (Array.isArray(data)) setter(data);
    else if (data && Array.isArray(data[key])) setter(data[key]);
    else setter([]);
  }, []);

  // ================= LOAD DATA =================
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productApi.getAll();
      setSafeArray(setProducts, res.data);
    } catch (err) {
      console.error("Load products error:", err);
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [setSafeArray]);

  const loadCategories = useCallback(async () => {
    try {
      const res = await categoryApi.getAll();
      setSafeArray(setCategories, res.data);
    } catch (err) {
      console.error("Load categories error:", err);
    }
  }, [setSafeArray]);

  // Load products, categories và wishlist
  useEffect(() => {
    loadProducts();
    loadCategories();

    if (isLoggedIn && !isAdmin) { // Chỉ user mới cần load wishlist
      const loadWishlist = async () => {
        try {
          const res = await wishlistApi.getFavoriteIds();
          setFavoriteIds(new Set(res.data || []));
        } catch (err) {
          console.error("Lỗi tải wishlist:", err);
        }
      };
      loadWishlist();
    } else {
      setFavoriteIds(new Set());
    }
  }, [loadProducts, loadCategories, isLoggedIn, isAdmin]);

  // ================= MODAL HANDLERS =================
  const handleOpenCreateModal = () => {
    setEditing(null);
    setError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditing(product);
    setError(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditing(null);
    setError(null);
  };

  // ================= CRUD (Đã sửa để đóng modal) =================
  const handleCreate = async (payload) => {
    try {
      await productApi.create(payload);
      alert("Tạo sản phẩm thành công!");
      await loadProducts();
      handleCloseModal();
    } catch (err) {
      console.error("Create product error:", err);
      const msg = err.response?.data?.message || err.message;
      setError(msg); // Hiển thị lỗi trong modal
      throw err; // Báo cho form biết là thất bại
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await productApi.update(id, payload);
      alert("Cập nhật sản phẩm thành công!");
      await loadProducts();
      handleCloseModal();
    } catch (err) {
      console.error("Update product error:", err);
      const msg = err.response?.data?.message || err.message;
      setError(msg); // Hiển thị lỗi trong modal
      throw err; // Báo cho form biết là thất bại
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) return;
    try {
      await productApi.remove(id);
      alert("Đã xóa sản phẩm!");
      await loadProducts();
    } catch (err) {
      console.error("Delete product error:", err);
      alert("Lỗi khi xóa: " + (err.response?.data?.message || err.message));
    }
  };

  // ================= CART (Giữ nguyên) =================
  const handleAddToCart = (product) => {
    if (!isLoggedIn) {
      if (window.confirm("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Đăng nhập ngay?")) {
        navigate("/login");
      }
      return;
    }
    if (product.quality <= 0) {
      alert("Sản phẩm đã hết hàng!");
      return;
    }
    cartService.addToCart(product, 1);
    alert(`${product.name} đã được thêm vào giỏ hàng!`);
    onCartUpdate?.();
  };

  // ================= WISHLIST (Giữ nguyên) =================
  const handleToggleFavorite = useCallback(
    async (productId) => {
      if (!isLoggedIn) {
        alert("Vui lòng đăng nhập để yêu thích sản phẩm!");
        navigate("/login");
        return;
      }
      const newSet = new Set(favoriteIds);
      try {
        if (favoriteIds.has(productId)) {
          await wishlistApi.removeFavorite(productId);
          newSet.delete(productId);
        } else {
          await wishlistApi.addFavorite(productId);
          newSet.add(productId);
        }
        setFavoriteIds(newSet);
      } catch (err) {
        console.error("Wishlist update error:", err);
        alert("Đã xảy ra lỗi khi cập nhật yêu thích.");
      }
    },
    [favoriteIds, isLoggedIn, navigate]
  );
  
  // ================= LOGIC LỌC (MỚI) =================
  // Chỉ lọc và sắp xếp ở phía client khi là User
  const filteredAndSortedProducts = useMemo(() => {
    if (isAdmin) return products; // Admin xem danh sách đầy đủ, không lọc

    let filtered = [...products];

    // 1. Lọc theo Danh mục
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.categoryId === Number(selectedCategory)
      );
    }

    // 2. Lọc theo Giá Tối thiểu
    const min = parseFloat(filterMinPrice);
    if (!isNaN(min) && min > 0) {
      filtered = filtered.filter((p) => p.price >= min);
    }

    // 3. Lọc theo Giá Tối đa
    const max = parseFloat(filterMaxPrice);
    if (!isNaN(max) && max > 0) {
      filtered = filtered.filter((p) => p.price <= max);
    }

    // 4. Sắp xếp
    if (sortOrder === "price_asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price_desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, selectedCategory, filterMinPrice, filterMaxPrice, sortOrder, isAdmin]);


  // ================= RENDER =================
  return (
    <div style={{ padding: 20 }}>
      {/* CSS CHO MODAL */}
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }
        .modal-content {
          background: white;
          padding: 25px;
          border-radius: 8px;
          max-width: 600px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        }
      `}</style>

      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h2>{isAdmin ? "Quản lý sản phẩm" : "Danh sách sản phẩm"}</h2>
        {isAdmin && (
          <button
            onClick={handleOpenCreateModal}
            style={{
              background: "#28a745",
              color: "white",
              border: "none",
              borderRadius: 5,
              padding: "10px 16px",
              cursor: "pointer",
            }}
          >
            + Tạo mới
          </button>
        )}
      </div>

      {error && !isModalOpen && (
        <div style={{ color: "red", marginBottom: 10 }}>Lỗi: {error}</div>
      )}

      {/* --- BỎ ProductFilter CŨ --- */}

      {loading ? (
        <div style={{ textAlign: "center", padding: 20 }}>Đang tải...</div>
      ) : !isAdmin ? (
        
        // --- GIAO DIỆN USER (Lưới + Lọc) ---
        <>
          {/* --- THANH LỌC NÂNG CAO MỚI --- */}
          <div 
            className="product-filter-bar"
            style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center',
              padding: '15px',
              background: '#f8f9fa',
              borderRadius: '8px',
              marginBottom: '20px'
            }}
          >
            {/* Lọc Danh mục */}
            <div className="filter-group">
              <label style={{ marginRight: '8px', fontWeight: 500 }}>Danh mục:</label>
              <select 
                value={selectedCategory} 
                onChange={e => setSelectedCategory(e.target.value)}
                style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
              >
                <option value="all">Tất cả danh mục</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Lọc Khoảng giá */}
            <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <label style={{ marginRight: '8px', fontWeight: 500 }}>Giá:</label>
              <input 
                type="number" 
                placeholder="Từ ₫" 
                value={filterMinPrice}
                onChange={e => setFilterMinPrice(e.target.value)}
                style={{ width: '100px', padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
              />
              <span>-</span>
              <input 
                type="number" 
                placeholder="Đến ₫"
                value={filterMaxPrice}
                onChange={e => setFilterMaxPrice(e.target.value)}
                style={{ width: '100px', padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
              />
            </div>

            {/* Sắp xếp */}
            <div className="filter-group">
              <label style={{ marginRight: '8px', fontWeight: 500 }}>Sắp xếp:</label>
              <select 
                value={sortOrder} 
                onChange={e => setSortOrder(e.target.value)}
                style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
              >
                <option value="default">Mặc định</option>
                <option value="price_asc">Giá tăng dần</option>
                <option value="price_desc">Giá giảm dần</option>
              </select>
            </div>
          </div>
        
          <ProductList
            products={filteredAndSortedProducts} // <-- SỬ DỤNG MẢNG ĐÃ LỌC
            onAddToCart={handleAddToCart}
            getImageUrl={getImageUrl}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
        </>
      ) : (
        // --- GIAO DIỆN ADMIN (Bảng) ---
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead style={{ background: "#f4f4f4" }}>
            <tr>
              <th>ID</th>
              <th>Tên</th>
              <th>Ảnh</th>
              <th>Mô tả</th>
              <th>Giá</th>
              <th>Tồn kho</th>
              <th>Danh mục</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedProducts.length === 0 ? ( // Vẫn dùng mảng đã lọc
              <tr>
                <td colSpan="8" style={{ textAlign: "center", padding: 30 }}>
                  Không có sản phẩm nào.
                </td>
              </tr>
            ) : (
              filteredAndSortedProducts.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>
                    {getImageUrl(p) ? (
                      <img
                        src={getImageUrl(p)}
                        alt={p.name}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 5,
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>{p.description}</td>
                  <td>{p.price?.toLocaleString()} ₫</td>
                  <td>{p.quality}</td>
                  <td>{p.categoryName || "-"}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <Link to={`/products/${p.id}`}>
                      <button
                        style={{
                          background: "#007bff",
                          color: "white",
                          border: "none",
                          padding: "6px 10px",
                          borderRadius: 5,
                          marginRight: 6,
                          cursor: "pointer",
                        }}
                      >
                        View
                      </button>
                    </Link>
                    <button
                      onClick={() => handleOpenEditModal(p)}
                      style={{
                        background: "#ffc107",
                        color: "#000",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: 5,
                        marginRight: 6,
                        cursor: "pointer",
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        borderRadius: 5,
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* ============== POPUP MODAL (Giữ nguyên) ============== */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editing ? `Chỉnh sửa: ${editing.name}` : "Tạo sản phẩm mới"}</h3>
            {error && <div style={{ color: "red", marginBottom: 10 }}>Lỗi: {error}</div>}
            <ProductForm
              initial={editing}
              categories={categories}
              onCreate={handleCreate}
              onUpdate={handleUpdate}
              onCancel={handleCloseModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}