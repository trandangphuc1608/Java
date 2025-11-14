// src/components/AdminRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../services/authService';

export default function AdminRoute({ children }) {
  if (!authService.isLoggedIn()) {
    // 1. Nếu chưa đăng nhập, đến trang login của Admin
    return <Navigate to="/admin/login" replace />;
  }
  
  if (!authService.isAdmin()) {
    // 2. Đã đăng nhập nhưng không phải Admin, về trang chủ User
    alert("Bạn không có quyền truy cập trang này.");
    return <Navigate to="/" replace />; // Về trang chủ
  }

  // 3. Là Admin, cho phép truy cập
  return children;
}