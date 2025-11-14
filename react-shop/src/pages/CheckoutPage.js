// src/pages/CheckoutPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import cartService from '../services/cartService';
import orderApi from '../api/orderApi';
import './CheckoutPage.css'; // Import CSS

// --- 1. IMPORT API HỒ SƠ VÀ ĐỊA CHỈ ---
import userApi from '../api/userApi';
import addressApi from '../api/addressApi';

export default function CheckoutPage({ onCartUpdate }) {
    const [cart, setCart] = useState(cartService.getCart());
    const [totalPrice, setTotalPrice] = useState(cartService.getTotalPrice());
    
    // 'loading' giờ dùng chung cho cả tải trang và đặt hàng
    const [loading, setLoading] = useState(true); // Bắt đầu = true
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // State cho form
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [creditCard, setCreditCard] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cod');

    // useEffect kiểm tra giỏ hàng (giữ nguyên)
    useEffect(() => {
        if (cart.length === 0) {
            alert('Giỏ hàng trống! Đang quay lại...');
            navigate('/cart');
        }
    }, [cart, navigate]);

    // --- 2. THÊM useEffect ĐỂ TẢI DỮ LIỆU HỒ SƠ ---
    useEffect(() => {
        const loadProfileData = async () => {
            setLoading(true);
            try {
                // Gọi song song 2 API
                const [profileRes, addressesRes] = await Promise.all([
                    userApi.getMyProfile(),
                    addressApi.getMyAddresses()
                ]);

                // 2a. Điền thông tin Họ tên và SĐT
                const profile = profileRes.data;
                if (profile) {
                    setName(profile.fullName || '');
                    setPhone(profile.phoneNumber || '');
                }

                // 2b. Tìm và điền địa chỉ mặc định
                const addresses = addressesRes.data;
                if (addresses && addresses.length > 0) {
                    const defaultAddr = addresses.find(addr => addr.isDefault);
                    if (defaultAddr) {
                        setAddress(defaultAddr.fullAddress || '');
                    }
                }

            } catch (err) {
                console.error("Lỗi tải thông tin hồ sơ:", err);
                // Không báo lỗi, chỉ âm thầm thất bại, người dùng sẽ tự điền
            } finally {
                setLoading(false); // Tải xong, bật form
            }
        };

        loadProfileData();
    }, []); // Chỉ chạy 1 lần khi trang tải

    // Hàm xác nhận thanh toán (giữ nguyên logic)
    const handleConfirmPayment = async (e) => {
        e.preventDefault();
        
        if (address.trim() === '' || name.trim() === '' || phone.trim() === '') {
            alert('Vui lòng điền đầy đủ thông tin giao hàng.');
            return;
        }

        if (paymentMethod === 'card') {
            const mockCard = prompt("Đây là giao diện thanh toán giả.\nNhập '1234' để thanh toán thành công.");
            if (mockCard !== '1234') {
                alert("Thanh toán thẻ thất bại!");
                return;
            }
        }

        setLoading(true);
        setError(null);

        try {
            const orderItemsPayload = cart.map(item => ({
                productId: item.id,
                quantity: item.quantity
            }));
            await orderApi.createOrder(orderItemsPayload);

            cartService.clearCart();
            onCartUpdate();
            
            alert('Đặt hàng thành công!');
            navigate('/orders');

        } catch (err) {
            console.error('Lỗi khi đặt hàng:', err);
            setError(err.response?.data?.message || err.message || 'Không thể đặt hàng.');
            setLoading(false);
        }
    };

    return (
        <div className="checkout-container">
            <div style={{ marginBottom: 12 }}>
                <Link to="/">Home</Link> {' / '} <Link to="/cart">Giỏ hàng</Link> {' / '} <strong>Thanh toán</strong>
            </div>

            <div className="checkout-layout">
                {/* CỘT TRÁI: FORM */}
                <div className="checkout-form">
                    <form onSubmit={handleConfirmPayment}>
                        
                        <div className="checkout-card">
                            <h3 className="checkout-card-title">1. Thông tin giao hàng</h3>
                            <div className="form-group">
                                <label>Họ & tên</label>
                                <input 
                                    value={name} 
                                    onChange={e => setName(e.target.value)} 
                                    placeholder="Đang tải..."
                                    disabled={loading} // Thêm 'disabled'
                                />
                            </div>
                            <div className="form-group">
                                <label>Số điện thoại</label>
                                <input 
                                    value={phone} 
                                    onChange={e => setPhone(e.target.value)} 
                                    placeholder="Đang tải..."
                                    disabled={loading} // Thêm 'disabled'
                                />
                            </div>
                            <div className="form-group">
                                <label>Địa chỉ</label>
                                <input 
                                    value={address} 
                                    onChange={e => setAddress(e.target.value)} 
                                    placeholder="Đang tải địa chỉ mặc định..."
                                    disabled={loading} // Thêm 'disabled'
                                />
                            </div>
                        </div>

                        <div className="checkout-card">
                            <h3 className="checkout-card-title">2. Phương thức thanh toán</h3>
                            <label className="payment-option">
                                <input type="radio" name="pay" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                                <span>Thanh toán khi nhận hàng (COD)</span>
                            </label>
                            <label className="payment-option">
                                <input type="radio" name="pay" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                                <span>Thẻ tín dụng / Thẻ ghi nợ (Giả lập)</span>
                            </label>
                        </div>
                    </form>
                </div>

                {/* CỘT PHẢI: TÓM TẮT ĐƠN HÀNG */}
                <div className="checkout-summary">
                    <div className="checkout-card">
                        <h3 className="checkout-card-title">Tóm tắt đơn hàng</h3>
                        
                        <div className="summary-item-list">
                            {cart.map(item => (
                                <div key={item.id} className="summary-item">
                                    <span className="summary-item-name">{item.name} (x{item.quantity})</span>
                                    <span className="summary-item-price">{(item.price * item.quantity).toLocaleString()} ₫</span>
                                </div>
                            ))}
                        </div>
                        
                        <div className="summary-calc-list">
                            {/* (Tóm tắt tính tiền) */}
                            <div className="summary-total">
                                <div>Tổng thanh toán</div>
                                <div>{totalPrice.toLocaleString()} ₫</div>
                            </div>
                        </div>
                    </div>

                    <div className="checkout-card">
                        {error && <div className="checkout-error">{error}</div>}
                        <button 
                            onClick={handleConfirmPayment} 
                            disabled={loading} // Dùng chung state 'loading'
                            className="btn-confirm-payment"
                        >
                            {loading ? 'Đang xử lý...' : `Đặt hàng • ${totalPrice.toLocaleString()} ₫`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}