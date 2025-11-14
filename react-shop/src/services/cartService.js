import authService from './authService';

// --- HÀM HELPER MỚI ---
/**
 * Lấy key của giỏ hàng dựa trên user đang đăng nhập.
 * Ví dụ: "cart_admin", "cart_user1"
 * Nếu không ai đăng nhập, trả về null.
 */
const getCartKey = () => {
    const user = authService.getUser(); // Lấy user từ authService
    if (user && user.username) {
        return `react_shop_cart_${user.username}`; // Key độc nhất cho mỗi user
    }
    // Nếu không đăng nhập, không có giỏ hàng
    return null; 
};

/**
 * Gửi một sự kiện để báo cho App.js (và các component khác) biết
 * giỏ hàng vừa thay đổi (để cập nhật icon số lượng).
 */
const dispatchCartUpdateEvent = () => {
    window.dispatchEvent(new Event('cart-updated'));
};

// --- CÁC HÀM CŨ ĐƯỢC CẬP NHẬT ---

/**
 * Lấy tất cả item trong giỏ hàng CỦA USER HIỆN TẠI.
 */
const getCart = () => {
    const key = getCartKey();
    if (!key) {
        return []; // Không đăng nhập, giỏ hàng trống
    }
    const cartJson = localStorage.getItem(key);
    return cartJson ? JSON.parse(cartJson) : [];
};

/**
 * Lưu giỏ hàng CỦA USER HIỆN TẠI.
 * @param {Array} cart - Mảng các item trong giỏ
 */
const saveCart = (cart) => {
    const key = getCartKey();
    if (key) {
        localStorage.setItem(key, JSON.stringify(cart));
        // Bắn sự kiện để App.js cập nhật icon
        dispatchCartUpdateEvent();
    }
};

/**
 * Thêm sản phẩm vào giỏ.
 * SỬA TÊN: Đổi từ addItem thành addToCart
 */
const addToCart = (product, quantity = 1) => {
    const cart = getCart();
    // Đảm bảo chúng ta chỉ lưu thông tin cần thiết
    const minimalProduct = {
        id: product.id,
        name: product.name,
        price: product.price
        // Thêm bất kỳ trường nào khác bạn cần trong giỏ hàng (ví dụ: 'image')
    };

    const existingItem = cart.find(item => item.id === minimalProduct.id);

    if (existingItem) {
        // Tăng số lượng, đảm bảo là số
        existingItem.quantity = (parseInt(existingItem.quantity, 10) || 0) + (parseInt(quantity, 10) || 0);
    } else {
        cart.push({ ...minimalProduct, quantity: parseInt(quantity, 10) || 1 });
    }
    saveCart(cart);
};

/**
 * Cập nhật số lượng
 */
const updateQuantity = (productId, quantity) => {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    const numQuantity = parseInt(quantity, 10); // Đảm bảo là số

    if (item) {
        if (numQuantity > 0) {
            item.quantity = numQuantity;
            saveCart(cart);
        } else {
            // Nếu số lượng <= 0, xóa luôn
            removeItem(productId);
        }
    }
};

/**
 * Xóa sản phẩm khỏi giỏ
 */
const removeItem = (productId) => {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
};

/**
 * Xóa sạch giỏ hàng (sau khi checkout)
 */
const clearCart = () => {
    saveCart([]); // Lưu một mảng rỗng
};

/**
 * Lấy tổng số lượng item trong giỏ (để hiển thị trên icon)
 */
const getItemCount = () => {
    const cart = getCart();
    // Đảm bảo quantity là số
    return cart.reduce((total, item) => total + (parseInt(item.quantity, 10) || 0), 0);
};

// --- HÀM MỚI ĐỂ SỬA LỖI ---
/**
 * Tính tổng giá tiền của giỏ hàng.
 */
const getTotalPrice = () => {
    const cart = getCart();
    if (!cart || cart.length === 0) {
        return 0;
    }
    // Đảm bảo price và quantity là số
    return cart.reduce((total, item) => {
        const price = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity, 10) || 0;
        return total + (price * quantity);
    }, 0);
};


// Xuất tất cả các hàm
const cartService = {
    getCart,
    addToCart, // <-- SỬA TÊN Ở ĐÂY
    updateQuantity,
    removeItem,
    clearCart,
    getItemCount,
    getTotalPrice 
};

export default cartService;

