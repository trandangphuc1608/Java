import React, { useEffect, useState } from 'react';
import categoryApi from '../api/categoryApi';
import CategoryForm from '../components/CategoryForm';
import authService from '../services/authService';

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = authService.isAdmin();

  const loadCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await categoryApi.getAll();
      setCategories(res.data || []);
    } catch (err) {
      console.error('Load categories error', err);
      setError(err.response?.data?.message || err.message || 'Lỗi khi tải categories');
      alert('Lỗi khi tải categories: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (payload) => {
    try {
      await categoryApi.create(payload);
      alert('Tạo category thành công');
      await loadCategories();
    } catch (err) {
      console.error('Create category error', err);
      alert('Lỗi khi tạo category: ' + (err.response?.data?.message || err.message));
      throw err;
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await categoryApi.update(id, payload);
      alert('Cập nhật category thành công');
      setEditing(null);
      await loadCategories();
    } catch (err) {
      console.error('Update category error', err);
      alert('Lỗi khi cập nhật category: ' + (err.response?.data?.message || err.message));
      throw err;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xác nhận xóa category này?')) return;
    try {
      await categoryApi.remove(id);
      alert('Xóa category thành công');
      await loadCategories();
    } catch (err) {
      console.error('Delete category error', err);
      alert('Lỗi khi xóa category: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý Category</h2>

      {error && <div style={{ color: 'red' }}>{error}</div>}

      {isAdmin ? (
        <div style={{ marginBottom: 16 }}>
          <h3>{editing ? `Sửa category: ${editing.name}` : 'Tạo category mới'}</h3>
          <CategoryForm
            initial={editing}
            onCreate={handleCreate}
            onUpdate={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </div>
      ) : (
        <div style={{ marginBottom: 16 }}>
          <em>Bạn không có quyền tạo/sửa/xóa category.</em>
        </div>
      )}

      <div style={{ marginBottom: 12 }}>
        <button onClick={() => loadCategories()}>Reload</button>
      </div>

      {loading ? <div>Loading...</div> : (
        <table border="1" cellPadding="6" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f4f4f4' }}>
            <tr><th>ID</th><th>Name</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr><td colSpan="3" style={{ textAlign: 'center' }}>No categories</td></tr>
            ) : categories.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>
                  {isAdmin && <button onClick={() => setEditing(c)}>Edit</button>}
                  {isAdmin && <button onClick={() => handleDelete(c.id)} style={{ marginLeft: 8 }}>Delete</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
