import axiosClient from "./axiosClient"; // Import axiosClient đã cấu hình

/**
 * File này chứa các hàm API liên quan đến File.
 */
const fileApi = {
    /**
     * Tải một file lên server.
     * @param {File} file - Đối tượng File (thường lấy từ <input type="file" />)
     * @returns {Promise<Object>} - Promise trả về object chứa { fileName: "..." }
     */
    upload: (file) => {
        // Đường dẫn API mà SecurityConfig cho phép ADMIN gọi
        const url = '/upload';

        // BẮT BUỘC dùng FormData để gửi file (multipart/form-data)
        const formData = new FormData();
        
        // "file" (key) phải khớp với @RequestParam("file") trong FileController
        formData.append('file', file); 

        // Gọi API
        return axiosClient.post(url, formData, {
            headers: {
                // Khi gửi FormData, header này sẽ được axios
                // tự động set (bao gồm cả 'boundary')
                'Content-Type': 'multipart/form-data'
            }
        });
    }
};

export default fileApi;

