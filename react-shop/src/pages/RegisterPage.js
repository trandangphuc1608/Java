import React, { useState } from 'react';
import authService from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); // Thêm xác nhận mật khẩu
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError(null);

    // Kiểm tra mật khẩu khớp
    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }

    // Kiểm tra độ dài tối thiểu (tùy chọn)
    if (password.length < 6) {
        setError('Mật khẩu phải có ít nhất 6 ký tự.');
        return;
    }

    setBusy(true);
    try {
      // Gọi hàm register từ authService
      await authService.register(username.trim(), password);
      alert('Đăng ký thành công! Vui lòng đăng nhập.'); // Thông báo thành công
      navigate('/login'); // Chuyển hướng đến trang đăng nhập
    } catch (err) {
      console.error(err);
      // Hiển thị lỗi từ backend (ví dụ: "Username đã tồn tại")
      setError(err.message || 'Đã có lỗi xảy ra.');
    } finally {
      setBusy(false);
    }
  };

  // Hàm xử lý reset form
  const handleReset = () => {
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setError(null);
  };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', padding: 20, border: '1px solid #ddd', borderRadius: 6 }}>
      <h3>Đăng ký tài khoản mới</h3>
      {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>Tên đăng nhập</label><br />
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            disabled={busy}
            required // Bắt buộc nhập
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Mật khẩu</label><br />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            disabled={busy}
            required
            minLength={6} // Yêu cầu tối thiểu 6 ký tự ở HTML (nên kiểm tra cả JS)
          />
        </div>
        <div style={{ marginBottom: 16 }}> {/* Tăng khoảng cách */}
          <label>Xác nhận mật khẩu</label><br />
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            style={{ width: '100%', padding: 8 }}
            disabled={busy}
            required
          />
        </div>
        {/* SỬA KHU VỰC NÚT BẤM */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Nhóm nút Đăng ký và Reset */}
            <div style={{ display: 'flex', gap: 8 }}>
                 <button type="submit" disabled={busy} style={{ padding: '8px 16px' }}>
                    {busy ? 'Đang xử lý...' : 'Đăng ký'}
                 </button>
                 {/* NÚT RESET MỚI */}
                 <button type="button" onClick={handleReset} disabled={busy} style={{ padding: '8px 16px' }}>
                    Reset
                 </button>
            </div>
            {/* Link đăng nhập */}
           <Link to="/login">Đã có tài khoản? Đăng nhập</Link>
        </div>
      </form>
    </div>
  );
}

