// src/pages/AdminLoginPage.js
import React, { useState } from 'react';
import authService from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

// (Component này nhận onLoginSuccess từ App.js)
export default function AdminLoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);

    try {
      // 1. Vẫn gọi hàm authService.login() như cũ
      const user = await authService.login(username.trim(), password);
      
      // 2. KIỂM TRA QUYỀN TRƯỚC KHI CHUYỂN HƯỚNG
      if (authService.isAdmin()) {
        console.log('Đăng nhập Admin thành công:', user);
        onLoginSuccess(user); // Báo cho App.js biết
        navigate('/products'); // Chuyển hướng đến trang quản lý
      } else {
        // Nếu đăng nhập thành công nhưng KHÔNG PHẢI admin
        setError('Tài khoản này không có quyền quản trị viên.');
        // Đăng xuất họ ra ngay lập tức
        await authService.logout(); 
      }

    } catch (err) {
      console.error("Lỗi đăng nhập Admin:", err);
      setError(err.message || 'Đã có lỗi xảy ra.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    setUsername('');
    setPassword('');
    setError(null);
  };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 20, border: '1px solid #ddd', borderRadius: 6 }}>
      
      {/* 3. Thay đổi tiêu đề */}
      <h3>Đăng nhập Quản trị (Admin)</h3>
      
      {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>Tên đăng nhập</label><br />
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            disabled={busy}
            required
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Mật khẩu</label><br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            disabled={busy}
            required
          />
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" disabled={busy} style={{ padding: '8px 16px' }}>
                    {busy ? 'Đang xử lý...' : 'Đăng nhập'}
                </button>
                <button type="button" onClick={handleReset} style={{ padding: '8px 16px' }} disabled={busy}>
                    Reset
                </button>
            </div>
           
            {/* 4. Thêm link quay lại trang login của User */}
            <Link to="/login">Đăng nhập với tư cách User?</Link>
        </div>
      </form>
    </div>
  );
}