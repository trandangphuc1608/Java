// src/api/wishlistApi.js
import axiosClient from "./axiosClient";

const wishlistApi = {
  getFavoriteIds: () => {
    return axiosClient.get("/wishlist/ids");
  },
  addFavorite: (productId) => {
    return axiosClient.post(`/wishlist/${productId}`);
  },
  removeFavorite: (productId) => {
    return axiosClient.delete(`/wishlist/${productId}`);
  },
  getFavorites: () => {
    return axiosClient.get("/wishlist");
  }
};

export default wishlistApi;