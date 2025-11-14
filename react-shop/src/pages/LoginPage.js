import React, { useState } from 'react';
import authService from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage({ onLoginSuccess }) { // Nhận prop onLoginSuccess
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
      // Gọi hàm login từ service
      const user = await authService.login(username.trim(), password);
      console.log('Đăng nhập User thành công:', user);
      onLoginSuccess(user); // Gọi callback để cập nhật state ở App.js
      
      // --- SỬA 1: Chuyển hướng về trang chủ ---
      navigate('/'); // Thay vì '/products'
      
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      // Hiển thị lỗi từ backend hoặc lỗi chung
      setError(err.message || 'Đã có lỗi xảy ra.');
    } finally {
      setBusy(false);
    }
  };

  // Hàm xử lý reset form
  const handleReset = () => {
      setUsername('');
      setPassword('');
      setError(null);
  };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 20, border: '1px solid #ddd', borderRadius: 6 }}>
      <h3>Đăng nhập</h3>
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
        <div style={{ marginBottom: 16 }}> {/* Tăng khoảng cách */}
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
        
        {/* --- SỬA 2: CẬP NHẬT LINK --- */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Nhóm nút Đăng nhập và Reset */}
            <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" disabled={busy} style={{ padding: '8px 16px' }}>
                    {busy ? 'Đang xử lý...' : 'Đăng nhập'}
                </button>
                <button
                    type="button"
                    onClick={handleReset} // Gọi hàm reset
                    style={{ padding: '8px 16px' }}
                    disabled={busy}
                >
                    Reset
                </button>
            </div>
            
            {/* Nhóm link Đăng ký / Admin */}
            <div>
              <Link to="/register" style={{ display: 'block', textAlign: 'right' }}>
                Chưa có tài khoản? Đăng ký
              </Link>
              <Link 
                to="/admin/login" 
                style={{ 
                  display: 'block', 
                  textAlign: 'right', 
                  marginTop: 5, 
                  color: '#6c757d', 
                  fontSize: '13px' 
                }}
              >
                Đăng nhập với tư cách Admin?
              </Link>
            </div>
        </div>
      </form>
    </div>
  );
}