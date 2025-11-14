import axios from 'axios';

// Cấu hình axios instance
const axiosClient = axios.create({
  baseURL: 'http://localhost:8081/api', // Đặt baseURL là backend của bạn
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
  // TỰ ĐỘNG GỬI COOKIE VỚI MỌI REQUEST
  withCredentials: true 
});

/*
 * XÓA INTERCEPTOR
 * Chúng ta không dùng Authorization header nữa,
 * chúng ta dùng Cookie (được trình duyệt xử lý tự động
 * nhờ 'withCredentials: true')
 */

export default axiosClient;

