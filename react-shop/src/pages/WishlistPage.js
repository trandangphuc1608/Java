// src/pages/WishlistPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import wishlistApi from '../api/wishlistApi';
import ProductList from '../components/ProductList'; // Tái sử dụng Grid!

// Helper (sao chép từ ProductPage) để lấy URL ảnh
const getImageUrl = (p) => {
    if (!p) return null;
    const img = p.imageUrl || p.image || p.photo || "";
    if (!img) return null;
    if (img.startsWith("http")) return img;
    return `http://localhost:8081${img}`;
};

export default function WishlistPage({ user }) {
    const [products, setProducts] = useState([]);
    const [favoriteIds, setFavoriteIds] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const isLoggedIn = !!user;

    // Hàm tải cả sản phẩm và ID yêu thích
    const loadData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // Gọi cả 2 API song song để tăng tốc
            const [productsRes, idsRes] = await Promise.all([
                wishlistApi.getFavorites(),
                wishlistApi.getFavoriteIds()
            ]);
            
            setProducts(Array.isArray(productsRes.data) ? productsRes.data : []);
            setFavoriteIds(new Set(idsRes.data));
        } catch (err) {
            console.error("Lỗi tải Wishlist: ", err);
            setError("Không thể tải danh sách yêu thích.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Hàm xử lý khi user nhấn "Yêu thích" trên trang này
    // (Chủ yếu là để XÓA)
    const handleToggleFavorite = useCallback(async (productId) => {
        if (!isLoggedIn) {
            alert('Vui lòng đăng nhập');
            navigate('/login');
            return;
        }

        try {
            // Vì đây là trang Yêu thích, nhấn nút có nghĩa là XÓA
            await wishlistApi.removeFavorite(productId);
            
            // Cập nhật lại giao diện ngay lập tức
            setFavoriteIds(prevIds => {
                const newIds = new Set(prevIds);
                newIds.delete(productId);
                return newIds;
            });
            // Xóa sản phẩm khỏi danh sách hiển thị
            setProducts(prevProducts => 
                prevProducts.filter(p => p.id !== productId)
            );
        } catch (err) {
            alert("Lỗi khi xóa khỏi yêu thích.");
            console.error(err);
        }
    }, [isLoggedIn, navigate]);

    if (loading) {
        return <div style={{ padding: 20 }}>Đang tải danh sách yêu thích...</div>;
    }
    
    if (error) {
        return <div style={{ padding: 20, color: 'red' }}>Lỗi: {error}</div>;
    }

    return (
        <div style={{ padding: 20 }}>
            <h2>Sản phẩm Yêu thích</h2>
            
            {products.length === 0 ? (
                <p>Bạn chưa có sản phẩm yêu thích nào.</p>
            ) : (
                <ProductList
                    products={products}
                    getImageUrl={getImageUrl}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={handleToggleFavorite}
                    // Chúng ta không truyền onAddToCart, vì ProductCard
                    // đã được cập nhật để không cần nó nữa.
                />
            )}
        </div>
    );
}