// src/pages/OrderManagementPage.js
import React, { useState, useEffect, useCallback } from 'react';
import orderApi from '../api/orderApi'; // API này đã có hàm
import './OrderManagementPage.css'; // Sẽ tạo file CSS sau

export default function OrderManagementPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Danh sách các trạng thái đơn hàng
    const STATUS_OPTIONS = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELED"];

    const loadOrders = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // 1. Gọi API admin để lấy TẤT CẢ đơn hàng
            const res = await orderApi.getAllOrdersForAdmin();
            setOrders(res.data || []);
        } catch (err) {
            console.error("Lỗi tải đơn hàng:", err);
            setError(err.response?.data?.message || err.message || "Không thể tải đơn hàng.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadOrders();
    }, [loadOrders]);

    // Hàm xử lý khi Admin đổi trạng thái
    const handleStatusChange = async (orderId, newStatus) => {
        if (!window.confirm(`Bạn có chắc muốn đổi trạng thái đơn hàng #${orderId} thành ${newStatus}?`)) {
            return;
        }

        try {
            // 2. Gọi API admin để cập nhật trạng thái
            await orderApi.updateOrderStatusForAdmin(orderId, newStatus);
            alert("Cập nhật trạng thái thành công!");
            // Tải lại danh sách để hiển thị trạng thái mới
            loadOrders(); 
        } catch (err) {
            alert("Lỗi khi cập nhật: " + (err.response?.data?.message || err.message));
        }
    };

    // Hàm xem nhanh các sản phẩm trong đơn
    const viewOrderItems = (items) => {
        if (!items || items.length === 0) {
            alert("Đơn hàng này không có sản phẩm.");
            return;
        }
        
        const itemDetails = items.map(item => 
            `- ${item.productName} (ID: ${item.productId})\n- Số lượng: ${item.quantity}\n- Giá: ${item.price?.toLocaleString()} ₫`
        ).join('\n\n');
        
        alert(`--- CHI TIẾT SẢN PHẨM ---\n\n${itemDetails}`);
    };

    if (loading) return <div style={{ padding: 20 }}>Đang tải danh sách đơn hàng...</div>;
    if (error) return <div style={{ padding: 20, color: 'red' }}>Lỗi: {error}</div>;

    return (
        <div style={{ padding: 20 }}>
            <h2>Quản lý Đơn hàng</h2>
            <table className="order-table">
                <thead>
                    <tr>
                        <th>ID Đơn hàng</th>
                        <th>Ngày đặt</th>
                        <th>Khách hàng</th>
                        <th>Tổng tiền</th>
                        <th>Chi tiết</th>
                        <th>Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.length === 0 ? (
                        <tr>
                            <td colSpan="6" style={{ textAlign: 'center' }}>Không có đơn hàng nào.</td>
                        </tr>
                    ) : (
                        orders.map(order => (
                            <tr key={order.id}>
                                <td>#{order.id}</td>
                                <td>{new Date(order.orderDate).toLocaleString()}</td>
                                <td>{order.username} (ID: {order.userId})</td>
                                <td>{order.totalAmount?.toLocaleString()} ₫</td>
                                <td>
                                    <button 
                                        onClick={() => viewOrderItems(order.items)} 
                                        className="btn-view-items"
                                    >
                                        Xem ({order.items?.length || 0})
                                    </button>
                                </td>
                                <td>
                                    <select 
                                        value={order.status} 
                                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        className={`status-select status-${order.status}`}
                                    >
                                        {STATUS_OPTIONS.map(status => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}