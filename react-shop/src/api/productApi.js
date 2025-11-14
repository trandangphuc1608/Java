import axiosClient from "./axiosClient";

/**
 * API service cho Product
 */
const productApi = {
  /**
   * Lấy tất cả sản phẩm
   */
  getAll: () => {
    const url = "/products"; // Đúng (không có /api)
    return axiosClient.get(url);
  }
  /**
   * Lấy 1 sản phẩm theo ID
   */,

  getById: (id) => {
    const url = `/products/${id}`; // Đúng
    return axiosClient.get(url);
  }
  /**
   * Tạo sản phẩm (cho Admin)
   */,

  create: (data) => {
    const url = "/products"; // Đúng
    return axiosClient.post(url, data);
  }
  /**
   * Cập nhật sản phẩm (cho Admin)
   */,

  update: (id, data) => {
    const url = `/products/${id}`; // Đúng
    return axiosClient.put(url, data);
  }
  /**
   * Xóa sản phẩm (cho Admin)
   */,

  remove: (id) => {
    const url = `/products/${id}`; // Đúng
    return axiosClient.delete(url);
  }
  /**
   * Tìm theo tên (cho ProductPage)
   */,

  searchByName: (name) => {
    const url = "/products/search"; // Đúng
    return axiosClient.get(url, { params: { name } });
  }, // --- CÁC HÀM TÌM KIẾM NÂNG CAO KHÁC (ĐÃ SỬA LỖI 404) ---

  searchByPrice: (min, max) => {
    // SỬA LỖI: Bỏ /api. (Lưu ý: API này CẦN được tạo ở Backend)
    const url = "/products/filter/price";
    return axiosClient.get(url, { params: { min, max } });
  },

  byCategory: (categoryId) => {
    // SỬA LỖI: Bỏ /api.
    const url = `/categories/${categoryId}/products`;
    return axiosClient.get(url);
  },
  topExpensive: (limit) => {
    // SỬA LỖI: Bỏ /api. (Lưu ý: API này CẦN được tạo ở Backend)
    const url = "/products/filter/top-expensive";
    return axiosClient.get(url, { params: { limit } });
  },

  byQuality: (minQuality) => {
    // SỬA LỖI: Bỏ /api. (Lưu ý: API này CẦN được tạo ở Backend)
    const url = "/products/filter/quality";
    return axiosClient.get(url, { params: { min: minQuality } });
  },

  getNewest: () => {
    return axiosClient.get("/products/newest");
  },
  getFeatured: () => {
    return axiosClient.get("/products/featured");
  },
};

export default productApi;
