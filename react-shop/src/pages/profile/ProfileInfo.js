// src/pages/profile/ProfileInfo.js
import React, { useState, useEffect } from 'react';
import userApi from '../../api/userApi';
import authService from '../../services/authService'; // Import authService

export default function ProfileInfo() {
  const [user, setUser] = useState(null); // Lưu trữ profile gốc
  
  // State cho các trường trong form
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // Tải thông tin đầy đủ từ API khi component mount
  useEffect(() => {
    setLoading(true);
    userApi.getMyProfile()
      .then(response => {
        const profile = response.data;
        setUser(profile); // Lưu trữ profile gốc
        // Điền dữ liệu vào form
        setUsername(profile.username || '');
        setFullName(profile.fullName || '');
        setPhoneNumber(profile.phoneNumber || '');
      })
      .catch(err => console.error("Lỗi tải profile:", err))
      .finally(() => setLoading(false));
  }, []); // Chỉ chạy 1 lần

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Gửi cả 3 trường thông tin lên
      const updatedProfile = { 
          username: username, 
          fullName: fullName, 
          phoneNumber: phoneNumber,
          role: user.role // Gửi lại role cũ
      };
      
      const res = await userApi.updateMyProfile(updatedProfile);
      
      // 2. Cập nhật lại state với dữ liệu mới từ server
      setUser(res.data);
      setUsername(res.data.username);
      setFullName(res.data.fullName);
      setPhoneNumber(res.data.phoneNumber);
      
      alert('Cập nhật thông tin thành công!');
      setIsEditing(false);
      
      // 3. QUAN TRỌNG: Cập nhật localStorage
      authService.updateLocalUser(res.data); 

    } catch (err) {
      alert('Lỗi: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };
  
  // Hàm Hủy: Reset form về trạng thái gốc
  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
        setUsername(user.username);
        setFullName(user.fullName || '');
        setPhoneNumber(user.phoneNumber || '');
    }
  };

  if (loading && !isEditing) return <p>Đang tải...</p>;

  return (
    <div>
      <h3>Thông tin cá nhân</h3>
      <form onSubmit={handleSave}>
        
        {/* SỬA LẠI TRƯỜNG USERNAME */}
        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            // Cho phép sửa, trừ khi là 'admin'
            disabled={!isEditing || loading || user?.username === 'admin'} 
          />
          {user?.username === 'admin' && isEditing &&
            <small style={{ color: 'gray' }}>Không thể đổi username của tài khoản 'admin'.</small>
          }
        </div>
        
        <div className="form-group">
          <label>Họ & Tên</label>
          <input 
            type="text" 
            value={fullName} 
            onChange={(e) => setFullName(e.target.value)} 
            disabled={!isEditing || loading}
          />
        </div>
        
        <div className="form-group">
          <label>Số điện thoại</label>
          <input 
            type="text" 
            value={phoneNumber} 
            onChange={(e) => setPhoneNumber(e.target.value)} 
            disabled={!isEditing || loading}
          />
        </div>

        {isEditing ? (
          <div>
            <button type="submit" className="btn-save" disabled={loading}>
              {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
            <button type="button" onClick={handleCancel} className="btn-cancel" disabled={loading}>
              Hủy
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setIsEditing(true)} className="btn-edit">
            Chỉnh sửa
          </button>
        )}
      </form>
    </div>
  );
}