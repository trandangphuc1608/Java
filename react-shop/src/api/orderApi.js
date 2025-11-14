import axiosClient from './axiosClient';

const orderApi = {
    /**
     * Gửi yêu cầu tạo đơn hàng mới.
     * @param {Array<{productId: number, quantity: number}>} items - Danh sách item trong giỏ.
     */
    createOrder: (items) => {
        const url = '/orders';
        // Backend mong đợi cấu trúc: { items: [{productId, quantity}] }
        const payload = { items: items }; 
        return axiosClient.post(url, payload);
    },

    /**
     * Lấy lịch sử đơn hàng của người dùng hiện tại.
     */
    getOrderHistory: () => {
        const url = '/orders';
        return axiosClient.get(url);
    },

    /**
     * Lấy chi tiết một đơn hàng theo ID.
     * @param {number} orderId - ID của đơn hàng.
     */
    getOrderDetails: (orderId) => {
        const url = `/orders/${orderId}`;
        return axiosClient.get(url);
    },

    // --- API cho Admin (Ví dụ) ---
    getAllOrdersForAdmin: () => {
         const url = '/orders/admin/all'; // URL đã định nghĩa ở Controller
         return axiosClient.get(url);
    },

    updateOrderStatusForAdmin: (orderId, status) => {
        const url = `/orders/admin/${orderId}/status`; // URL đã định nghĩa
        const payload = { status: status }; // Backend mong đợi {"status": "NEW_STATUS"}
        return axiosClient.put(url, payload);
    }
};

export default orderApi;
