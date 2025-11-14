import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import cartService from "../services/cartService";
// import orderApi from "../api/orderApi"; // Không cần gọi API ở đây nữa

// Phải nhận 'onCartUpdate' từ App.js để cập nhật icon header
export default function CartPage({ onCartUpdate }) { 
  const [cartItems, setCartItems] = useState(cartService.getCart());
  // 'checkingOut' không còn cần thiết ở đây, nhưng có thể giữ lại
  const [checkingOut, setCheckingOut] = useState(false); 
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    setCartItems(cartService.getCart());
  }, []);

  const handleQuantityChange = (productId, newQuantity) => {
    const quantity = parseInt(newQuantity, 10); 
    if (!isNaN(quantity)) {
      cartService.updateQuantity(productId, quantity);
      setCartItems(cartService.getCart()); 
      onCartUpdate(); // <-- SỬA: Cập nhật icon header
    }
  };

  const handleRemoveItem = (productId) => {
    if (window.confirm("Bạn muốn xóa sản phẩm này khỏi giỏ hàng?")) {
      cartService.removeItem(productId); // <-- SỬA: Tên hàm đúng
      setCartItems(cartService.getCart()); 
      onCartUpdate(); // <-- SỬA: Cập nhật icon header
    }
  };

  const handleClearCart = () => {
    if (window.confirm("Bạn muốn xóa toàn bộ giỏ hàng?")) {
      cartService.clearCart();
      setCartItems([]); 
      onCartUpdate(); // <-- SỬA: Cập nhật icon header
    }
  };

  // --- HÀM XỬ LÝ ĐẶT HÀNG (ĐÃ SỬA LẠI) ---
  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    // Không cần confirm, không cần gọi API
    // Chỉ cần chuyển hướng đến trang thanh toán
    navigate("/checkout");
  };

  const totalPrice = cartService.getTotalPrice();

  return (
    <div style={{ padding: 20 }}>
      <h2>Giỏ hàng của bạn</h2>

      {error && (
        <div style={{ color: "red", marginBottom: 16 }}>Lỗi: {error}</div>
      )}

      {cartItems.length === 0 ? (
        <div>
          <p>Giỏ hàng đang trống.</p>
          <Link to="/products">Tiếp tục mua sắm</Link>
        </div>
      ) : (
        <div>
          <table
            border="1"
            cellPadding="8"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: 16,
            }}
          >
            <thead style={{ background: "#f4f4f4" }}>
              <tr>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th>Xóa</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.price?.toLocaleString()}</td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.id, e.target.value)
                      }
                      min="1" 
                      style={{ width: "60px", textAlign: "center" }}
                    />
                  </td>
                  <td>{(item.price * item.quantity).toLocaleString()}</td>
                  <td>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      style={{
                        color: "red",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                      }}
                    >
                      &times;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td
                  colSpan="3"
                  style={{ textAlign: "right", fontWeight: "bold" }}
                >
                  Tổng cộng:
                </td>
                <td style={{ fontWeight: "bold" }}>
                  {totalPrice.toLocaleString()}
                </td>
                <td>
                  <button onClick={handleClearCart} style={{ color: "gray" }}>
                    Xóa hết
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>

          <div style={{ textAlign: "right" }}>
            {/* Nút này bây giờ sẽ gọi hàm handleCheckout đã được sửa */}
            <button
              onClick={handleCheckout}
              disabled={checkingOut} // Bạn có thể bỏ 'disabled' nếu muốn
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "green",
                color: "white",
                border: "none",
                borderRadius: 5,
                cursor: "pointer"
              }}
            >
              Đặt hàng (Checkout)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}