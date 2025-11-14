// src/pages/UserManagementPage.js
import React, { useEffect, useState, useCallback } from 'react';
import userApi from '../api/userApi';
import authService from '../services/authService';

// --- BƯỚC 1: TẠO COMPONENT STYLE ---
// Component này chỉ render ra thẻ <style> chứa CSS
// Nó sẽ được gọi ở bên dưới, trong hàm UserManagementPage
const ModalStyles = () => (
  <style>{`
    /* ================================== */
    /* CSS CHO MODAL QUẢN LÝ USER */
    /* =Example.demo, 
================================== */

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1001; /* Đè lên trên header */
    }
    
    .modal-content {
      background: white;
      padding: 25px;
      border-radius: 8px;
      width: 90%;
      max-width: 500px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    
    .modal-content h3 {
      margin-top: 0;
      border-bottom: 1px solid #eee;
      padding-bottom: 10px;
    }
    
    .modal-form-group {
      margin-bottom: 15px;
    }
    
    .modal-form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      color: #333;
    }
    
    /* Đây là phần quan trọng nhất cho layout của bạn */
    .modal-form-group input,
    .modal-form-group select {
      width: 100%; /* Đảm bảo input chiếm 100% chiều rộng */
      padding: 10px;
      font-size: 15px;
      border: 1px solid #ccc;
      border-radius: 4px;
      box-sizing: border-box; /* Quan trọng để padding không làm vỡ layout */
    }
    
    .modal-form-group input:disabled,
    .modal-form-group select:disabled {
      background: #f1f1f1;
    }
    
    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 20px;
    }
    
    .modal-actions button {
      padding: 10px 15px;
      border: none;
      border-radius: 5px;
      font-weight: 500;
      cursor: pointer;
    }
    
    .modal-actions button:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
  `}</style>
);


export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const currentAdminUsername = authService.getUser()?.username;

  // State cho Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); 
  
  // State cho các trường trong form
  const [editUsername, setEditUsername] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editPassword, setEditPassword] = useState('');

  // (Hàm loadUsers đã sửa lỗi 'catch' block)
  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await userApi.getAll();
      setUsers(res.data || []);
    } catch (err) { // Đã sửa lỗi thiếu {
      console.error('Load users error', err);
      setError(err.response?.data?.message || err.message || 'Lỗi khi tải danh sách user');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // (Hàm handleDeleteUser giữ nguyên)
  const handleDeleteUser = async (user) => {
    if (user.username === 'admin') {
      alert('Không thể xóa user "admin" gốc.');
      return;
    }
    if (user.username === currentAdminUsername) {
      alert('Bạn không thể tự xóa chính mình!');
      return;
    }
    if (!window.confirm(`Bạn có chắc muốn XÓA user ${user.username}? Hành động này không thể hoàn tác.`)) {
      return;
    }
    try {
      await userApi.deleteUser(user.id);
      alert('Xóa user thành công!');
      loadUsers();
    } catch (err) {
      alert('Lỗi khi xóa user: ' + (err.response?.data?.message || err.message));
    }
  };
  
  // (Các hàm modal: handleOpenEditModal, handleCloseModal)
  const handleOpenEditModal = (user) => {
    if (user.username === 'admin') {
      alert('Không thể sửa thông tin user "admin" gốc.');
      return;
    }
    setCurrentUser(user);
    setEditUsername(user.username);
    setEditRole(user.role);
    setEditPassword(''); 
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentUser(null);
    setError(null); // Xóa lỗi khi đóng modal
  };

  // (Hàm handleSubmitEdit giữ nguyên)
  const handleSubmitEdit = async () => {
    if (!currentUser) return;
    setIsSubmitting(true);
    setError(null);

    try {
      let tasks = [];
      let successMessages = [];

      // 1. Kiểm tra username hoặc role
      if (editUsername !== currentUser.username || editRole !== currentUser.role) {
        tasks.push(userApi.updateUser(currentUser.id, { 
          id: currentUser.id, 
          username: editUsername, 
          role: editRole 
        }));
        successMessages.push("Cập nhật thông tin thành công.");
      }

      // 2. Kiểm tra password
      if (editPassword.trim() !== '') {
        if (editPassword.trim().length < 6) {
          throw new Error("Mật khẩu mới phải có ít nhất 6 ký tự.");
        }
        tasks.push(userApi.updatePassword(currentUser.id, editPassword.trim()));
        successMessages.push("Đặt lại mật khẩu thành công.");
      }

      if (tasks.length === 0) {
        alert("Không có thay đổi nào.");
        setIsModalOpen(false);
        setIsSubmitting(false);
        return;
      }

      // 3. Thực thi API
      await Promise.all(tasks);
      
      alert(successMessages.join('\n'));
      handleCloseModal();
      loadUsers(); 

    } catch (err) {
      console.error("Lỗi khi cập nhật user:", err);
      setError(err.response?.data?.message || err.message || 'Đã xảy ra lỗi');
    } finally {
      setIsSubmitting(false);
    }
  };


  if (loading) {
    return <div style={{ padding: 20 }}>Đang tải...</div>;
  }
  if (error && !isModalOpen) { 
    return <div style={{ padding: 20, color: 'red' }}>Lỗi: {error}</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      {/* --- BƯỚC 2: RENDER COMPONENT STYLE --- */}
      <ModalStyles />
      
      <h2>Quản lý Người dùng</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f4f4f4' }}>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Role</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => {
            const isRootAdmin = user.username === 'admin';
            const isSelf = user.username === currentAdminUsername;
            
            return (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.role}</td>
                <td style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  
                  <button 
                    onClick={() => handleOpenEditModal(user)}
                    disabled={isRootAdmin}
                    style={{ background: '#007bff', color: 'white' }}
                  >
                    Edit
                  </button>
                  
                  <button 
                    onClick={() => handleDeleteUser(user)}
                    disabled={isRootAdmin || isSelf}
                    style={{ background: '#dc3545', color: 'white' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* --- MODAL EDIT (Đã sửa lỗi 'isSelf') --- */}
      {isModalOpen && currentUser && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}> 
            <h3>Sửa thông tin: {currentUser.username}</h3>
            
            {error && <div style={{ color: 'red', marginBottom: '10px' }}>Lỗi: {error}</div>}

            {(() => {
              const isSelf = currentUser.username === currentAdminUsername; // Định nghĩa lại 'isSelf'
              return (
                <>
                  <div className="modal-form-group">
                    <label htmlFor="username">Username</label>
                    <input 
                      id="username"
                      type="text" 
                      value={editUsername}
                      onChange={(e) => setEditUsername(e.target.value)}
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="modal-form-group">
                    <label htmlFor="role">Role</label>
                    <select 
                      id="role"
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      disabled={isSubmitting || (isSelf && editRole === 'ROLE_ADMIN')}
                    >
                      <option value="ROLE_USER">USER</option>
                      <option value="ROLE_ADMIN">ADMIN</option>
                    </select>
                    {isSelf && editRole === 'ROLE_ADMIN' && 
                      <small style={{ color: 'gray' }}>Không thể tự hạ quyền của chính mình.</small>
                    }
                  </div>
                </>
              );
            })()}
            
            <div className="modal-form-group">
              <label htmlFor="password">Reset Password</label>
              <input 
                id="password"
                type="password"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                placeholder="Để trống nếu không muốn thay đổi"
                disabled={isSubmitting}
              />
            </div>

            <div className="modal-actions">
              <button onClick={handleCloseModal} disabled={isSubmitting} style={{ background: '#6c757d', color: 'white'}}>
                Hủy
              </button>
              <button onClick={handleSubmitEdit} disabled={isSubmitting} style={{ background: '#28a745', color: 'white'}}>
                {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}