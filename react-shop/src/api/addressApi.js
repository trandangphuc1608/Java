// src/api/addressApi.js
import axiosClient from "./axiosClient";

const addressApi = {
  /**
   * Lấy tất cả địa chỉ của tôi
   */
  getMyAddresses: () => {
    return axiosClient.get("/addresses/me");
  },

  /**
   * Thêm địa chỉ mới
   * @param {object} addressData - { addressName, fullAddress, isDefault }
   */
  addAddress: (addressData) => {
    return axiosClient.post("/addresses", addressData);
  },

  /**
   * Cập nhật địa chỉ
   * @param {number} addressId 
   * @param {object} addressData 
   */
  updateAddress: (addressId, addressData) => {
    return axiosClient.put(`/addresses/${addressId}`, addressData);
  },

  /**
   * Xóa địa chỉ
   * @param {number} addressId 
   */
  deleteAddress: (addressId) => {
    return axiosClient.delete(`/addresses/${addressId}`);
  },

  /**
   * Đặt làm mặc định
   * @param {number} addressId 
   */
  setDefaultAddress: (addressId) => {
    return axiosClient.put(`/addresses/${addressId}/default`);
  }
};

export default addressApi;