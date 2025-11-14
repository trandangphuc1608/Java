// src/api/userApi.js
import axiosClient from "./axiosClient";

const userApi = {
  /**
   * (Admin) Lấy tất cả user
   */
  getAll: () => {
    return axiosClient.get("/users");
  },

  /**
   * (Admin) Cập nhật thông tin (username, role)
   * @param {number} id - ID người dùng
   * @param {object} userData - { username, role }
   */
  updateUser: (id, userData) => {
    return axiosClient.put(`/users/${id}`, userData);
  },

  /**
   * (Admin) Đặt lại mật khẩu
   * @param {number} id - ID người dùng
   * @param {string} newPassword - Mật khẩu mới
   */
  updatePassword: (id, newPassword) => {
    const payload = { newPassword: newPassword };
    return axiosClient.put(`/users/${id}/password`, payload);
  },


  /**
   * (Admin) Xóa user
   * @param {number} id - ID người dùng
   */
  deleteUser: (id) => {
    return axiosClient.delete(`/users/${id}`);
  },

  /**
   * (User) Lấy thông tin profile của chính mình
   */
  getMyProfile: () => {
    return axiosClient.get("/users/me");
  },

  /**
   * (User) Cập nhật thông tin profile (họ tên, SĐT)
   * @param {object} profileData - { fullName, phoneNumber }
   */
  updateMyProfile: (profileData) => {
    return axiosClient.put("/users/me", profileData);
  }
};

export default userApi;