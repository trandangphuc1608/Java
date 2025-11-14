import React, { useState, useEffect } from "react";
import orderApi from "../api/orderApi"; // Import API
import { Link } from "react-router-dom"; // Để tạo link xem chi tiết (nếu cần)

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await orderApi.getOrderHistory(); // Gọi API lấy lịch sử đơn hàng
        // Đảm bảo dữ liệu trả về là mảng
        setOrders(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Lỗi khi tải lịch sử đơn hàng:", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Không thể tải lịch sử đơn hàng."
        );
        setOrders([]); // Set mảng rỗng nếu có lỗi
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []); // Chỉ chạy 1 lần khi component mount

  if (loading) {
    return <div style={{ padding: 20 }}>Đang tải lịch sử đơn hàng...</div>;
  }

  if (error) {
    return <div style={{ padding: 20, color: "red" }}>Lỗi: {error}</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Lịch sử Đơn hàng</h2>

      {orders.length === 0 ? (
        <p>Bạn chưa có đơn hàng nào.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead style={{ background: "#f4f4f4" }}>
            <tr>
              <th>ID Đơn hàng</th>
              <th>Ngày đặt</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Chi tiết</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{new Date(order.orderDate).toLocaleString()}</td>{" "}
                {/* Format ngày giờ */}
                <td>{order.totalAmount?.toLocaleString()} đ</td>{" "}
                {/* Format tiền tệ */}
                <td>{order.status}</td>
                <td>
                  {/* TODO: Tạo link đến trang chi tiết đơn hàng (nếu cần) */}
                  {/* <Link to={`/orders/${order.id}`}>Xem</Link> */}
                  <button
                    onClick={() =>
                      alert(
                        "Chi tiết đơn hàng:\n" +
                          JSON.stringify(order.items, null, 2)
                      )
                    }
                  >
                    Xem Items (Tạm)
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
