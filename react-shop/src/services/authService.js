import axiosClient from "../api/axiosClient";

/**
 * Hàm này gọi API /api/auth/me để lấy thông tin user
 * và lưu vào localStorage.
 */
const fetchAndStoreUser = async () => {
  try {
    const res = await axiosClient.get('/auth/me'); // axiosClient đã có withCredentials: true

    // Giả định backend trả về đúng { username: "...", authorities: [...] }
    const userData = res.data; 

    // Kiểm tra lại lần cuối cho chắc chắn authorities là mảng
    if (!Array.isArray(userData.authorities)) {
        console.error("API /me không trả về 'authorities' dạng mảng:", userData);
        userData.authorities = []; // Set mảng rỗng nếu sai định dạng
    }
    
    // Lưu vào localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    return userData;

  } catch (err) {
    // Nếu API /me thất bại (ví dụ: cookie hết hạn), xóa user cũ
    localStorage.removeItem('user');
    console.error("Lỗi khi gọi /api/auth/me:", err); // Log lỗi ra để dễ debug
    throw err; // Ném lỗi ra để App.js biết
  }
};


const authService = {
  /**
   * Đăng nhập bằng Form Data (cho Spring Security .formLogin)
   */
  login: async (username, password) => {
    if (!username || !password) throw new Error('Vui lòng nhập tên đăng nhập và mật khẩu');

    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    try {
      // 1. Gọi API login (POST /api/auth/login)
      const res = await axiosClient.post(
        '/auth/login', // .loginProcessingUrl
        formData,
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          // withCredentials đã được set mặc định trong axiosClient
        }
      );

      // 2. Nếu login thành công (status 200), gọi API /me để lấy data
      if (res.status === 200) {
        return await fetchAndStoreUser();
      } else {
        throw new Error('Đăng nhập thất bại');
      }
    } catch (err) {
      localStorage.removeItem('user'); // Xóa user nếu login fail
      throw new Error(err.response?.status === 401 ? 'Sai tên đăng nhập hoặc mật khẩu' : 'Lỗi máy chủ');
    }
  },

  /**
   * Đăng ký tài khoản mới.
   * Gửi dữ liệu dưới dạng JSON.
   */
  register: async (username, password) => {
    if (!username || !password) throw new Error('Vui lòng nhập tên đăng nhập và mật khẩu');

    const registerData = { username, password };

    try {
      // Gọi API register (POST /api/auth/register)
      const res = await axiosClient.post('/auth/register', registerData, {
         // Backend AuthController đã cấu hình nhận JSON (@RequestBody RegisterRequest)
         headers: { 'Content-Type': 'application/json' },
         // Không cần withCredentials cho register
      });
      // Trả về dữ liệu user mới (UserDTO) nếu backend trả về
      return res.data;
    } catch (err) {
       // Ném lỗi cụ thể từ backend nếu có (vd: lỗi 400 username đã tồn tại)
      throw new Error(err.response?.data || 'Lỗi máy chủ khi đăng ký');
    }
  },
  
  /**
   * Đăng xuất
   */
  logout: async () => {
    try {
      // Gọi API logout của backend để hủy session
      await axiosClient.post('/auth/logout'); 
    } catch (err) {
      console.error("Lỗi khi gọi API logout: ", err);
    } finally {
      // Luôn luôn xóa user khỏi localStorage
      localStorage.removeItem('user');
    }
  },

  /**
   * Lấy thông tin user từ API (khi tải lại trang)
   * Được gọi bởi App.js khi khởi động
   */
  getCurrentUser: () => {
    return fetchAndStoreUser();
  },

  /* ================================================================
   * CÁC HÀM HELPER ĐỌC TỪ LOCALSTORAGE (cho App.js)
   * Giữ nguyên từ file cũ của bạn, không cần thay đổi.
   * ================================================================
   */

  isLoggedIn: () => !!localStorage.getItem('user'),

  getUser: () => {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
      } catch (e) {
      return null;
    }
  },

  isAdmin: () => {
    const user = authService.getUser();
    if (!user || !user.authorities) return false;
    return user.authorities.some(a => a === 'ROLE_ADMIN' || a === 'ADMIN');
  },

  /**
   * Cập nhật thông tin user trong localStorage sau khi sửa profile.
   * @param {object} updatedUserData - Dữ liệu user mới (UserDTO)
   */
  updateLocalUser: (updatedUserData) => {
    // 1. Lấy user cũ từ localStorage
    const currentUser = authService.getUser();
    if (!currentUser) return; // Không có user, không cần làm gì

    // 2. Trộn thông tin mới (quan trọng nhất là username)
    const newUser = {
      ...currentUser, // Giữ lại 'authorities' cũ
      username: updatedUserData.username,
      // (Nếu DTO có các trường khác, chúng cũng sẽ được cập nhật)
    };

    // 3. Lưu đè user mới vào localStorage
    localStorage.setItem('user', JSON.stringify(newUser));

    // 4. Gửi sự kiện 'storage' để App.js tự động cập nhật state 'user'
    window.dispatchEvent(new Event('storage'));
  }
};

export default authService;