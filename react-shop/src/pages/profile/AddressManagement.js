// src/pages/profile/AddressManagement.js
import React, { useState, useEffect, useCallback } from 'react';
import addressApi from '../../api/addressApi';

// Component con cho Form (dùng chung cho Tạo và Sửa)
const AddressForm = ({ initialData, onSubmit, onCancel }) => {
  const [name, setName] = useState(initialData?.addressName || '');
  const [address, setAddress] = useState(initialData?.fullAddress || '');
  const [isDefault, setIsDefault] = useState(initialData?.isDefault || false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !address) {
      alert('Vui lòng điền tên và địa chỉ.');
      return;
    }
    onSubmit({ addressName: name, fullAddress: address, isDefault });
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: 15, borderRadius: 5, marginBottom: 15 }}>
      <div className="form-group">
        <label>Tên địa chỉ (VD: Nhà, Công ty)</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="form-group">
        <label>Địa chỉ đầy đủ</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>
      <div className="form-group" style={{ display: 'flex', alignItems: 'center' }}>
        <input type="checkbox" id="isDefault" checked={isDefault} onChange={(e) => setIsDefault(e.target.checked)} style={{ width: 'auto', marginRight: 10 }} />
        <label htmlFor="isDefault" style={{ marginBottom: 0 }}>Đặt làm mặc định</label>
      </div>
      <button type="submit" className="btn-save">Lưu</button>
      <button type="button" onClick={onCancel} className="btn-cancel" style={{ marginLeft: 10 }}>Hủy</button>
    </form>
  );
};

// Component chính
export default function AddressManagement() {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 'new' = đang tạo mới, 1, 2, 3... = đang sửa ID
  const [editingId, setEditingId] = useState(null); 

  const loadAddresses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await addressApi.getMyAddresses();
      setAddresses(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAddresses();
  }, [loadAddresses]);

  const handleAdd = async (addressData) => {
    try {
      await addressApi.addAddress(addressData);
      setEditingId(null);
      loadAddresses();
    } catch (err) {
      alert("Lỗi khi thêm: " + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdate = async (addressData) => {
    try {
      await addressApi.updateAddress(editingId, addressData);
      setEditingId(null);
      loadAddresses();
    } catch (err) {
      alert("Lỗi khi cập nhật: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa địa chỉ này?')) {
      try {
        await addressApi.deleteAddress(id);
        loadAddresses();
      } catch (err) {
        alert("Lỗi khi xóa: " + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await addressApi.setDefaultAddress(id);
      loadAddresses();
    } catch (err) {
      alert("Lỗi: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <p>Đang tải địa chỉ...</p>;
  if (error) return <p style={{ color: 'red' }}>Lỗi: {error}</p>;

  return (
    <div>
      <h3>Sổ địa chỉ</h3>
      
      {editingId === 'new' ? (
        <AddressForm 
          onSubmit={handleAdd} 
          onCancel={() => setEditingId(null)} 
        />
      ) : (
        <button className="btn-save" style={{ marginBottom: 15 }} onClick={() => setEditingId('new')}>
          + Thêm địa chỉ mới
        </button>
      )}

      {addresses.map(addr => (
        editingId === addr.id ? (
          // Hiển thị form Sửa
          <AddressForm 
            key={addr.id}
            initialData={addr}
            onSubmit={handleUpdate}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          // Hiển thị thẻ Địa chỉ
          <div key={addr.id} className={`address-card ${addr.isDefault ? 'is-default' : ''}`}>
            <div className="address-info">
              <strong>{addr.addressName}</strong> 
              {addr.isDefault && <span>(Mặc định)</span>}
              <p>{addr.fullAddress}</p>
            </div>
            <div className="address-actions">
              {!addr.isDefault && (
                <button className="btn-default-link" onClick={() => handleSetDefault(addr.id)}>
                  Đặt làm mặc định
                </button>
              )}
              <button className="btn-edit-link" onClick={() => setEditingId(addr.id)}>
                Sửa
              </button>
              <button className="btn-delete-link" onClick={() => handleDelete(addr.id)}>
                Xóa
              </button>
            </div>
          </div>
        )
      ))}
    </div>
  );
}