import React, { useEffect, useState } from 'react';
import fileApi from '../api/fileApi'; // API riêng để upload ảnh

/**
 * Form xử lý Tạo (Create) và Cập nhật (Update) Product.
 * Tách biệt upload ảnh bằng API /api/upload
 */
export default function ProductForm({ onCreate, onUpdate, initial = null, categories = [], onCancel }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('');
  const [categoryId, setCategoryId] = useState('');

  // --- STATE CHO UPLOAD ẢNH ---
  const [selectedFile, setSelectedFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  // --- KẾT THÚC STATE ẢNH ---

  const [loading, setLoading] = useState(false);

  // Điền dữ liệu khi edit
  useEffect(() => {
    if (initial) {
      setName(initial.name || '');
      setDesc(initial.description || '');
      setPrice(initial.price ?? '');
      setQty(initial.quality ?? '');
      setCategoryId(initial.categoryId ?? initial.category?.id ?? '');
      setExistingImageUrl(initial.imageUrl || '');
      setSelectedFile(null);
    } else {
      setName(''); setDesc(''); setPrice(''); setQty(''); setCategoryId('');
      setExistingImageUrl('');
      setSelectedFile(null);
    }
  }, [initial]);

  // Validate form
  const validate = () => {
    if (!name?.trim()) {
      alert('Tên là bắt buộc');
      return false;
    }
    const p = Number(price);
    const q = Number(qty);
    if (isNaN(p) || p < 0) {
      alert('Giá phải là số >= 0');
      return false;
    }
    if (!Number.isInteger(q) || q < 0) {
      alert('Số lượng phải là số nguyên >= 0');
      return false;
    }
    if (!initial && !selectedFile) {
      alert('Vui lòng chọn ảnh cho sản phẩm mới.');
      return false;
    }
    return true;
  };

  // Xử lý chọn file
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setExistingImageUrl(''); // Ưu tiên ảnh mới
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    let uploadedImageUrl = existingImageUrl;

    // --- BƯỚC 1: UPLOAD ẢNH NẾU CÓ ---
    if (selectedFile) {
      setIsUploading(true);
      try {
        const uploadResponse = await fileApi.upload(selectedFile);
        uploadedImageUrl = uploadResponse.data.imageUrl; // FileController trả về imageUrl
      } catch (uploadError) {
        console.error("Lỗi upload ảnh:", uploadError);
        const msg = uploadError?.response?.data?.message || uploadError?.message || 'Lỗi tải ảnh';
        alert('Lỗi khi tải ảnh: ' + msg);
        setIsUploading(false);
        setLoading(false);
        return;
      } finally {
        setIsUploading(false);
      }
    }
    // --- KẾT THÚC UPLOAD ---

    // --- BƯỚC 2: TẠO/UPDATE PRODUCT ---
    const payload = {
      name: name.trim(),
      description: desc.trim(),
      price: Number(price),
      quality: Number(qty),
      categoryId: categoryId ? Number(categoryId) : null,
      imageUrl: uploadedImageUrl
    };

    try {
      if (initial?.id) {
        await onUpdate(initial.id, payload);
      } else {
        await onCreate(payload);
        // Reset form
        setName(''); setDesc(''); setPrice(''); setQty(''); setCategoryId('');
        setExistingImageUrl(''); setSelectedFile(null);
        document.getElementById('file-input')?.setAttribute('value', '');
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || 'Lỗi không xác định';
      alert('Lỗi khi lưu sản phẩm: ' + msg);
    } finally {
      setLoading(false);
    }
  };

  const totalLoading = loading || isUploading;

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: '1px solid #ddd',
        padding: 12,
        borderRadius: 6,
        opacity: totalLoading ? 0.7 : 1,
        pointerEvents: totalLoading ? 'none' : 'auto'
      }}
    >
      {/* Tên */}
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Tên</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên sản phẩm"
          style={{ width: '100%', padding: 8 }}
          disabled={totalLoading}
        />
      </div>

      {/* Mô tả */}
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Mô tả</label>
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Mô tả ngắn"
          style={{ width: '100%', padding: 8 }}
          disabled={totalLoading}
        />
      </div>

      {/* Giá + Số lượng */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Giá</label>
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0"
            style={{ width: '100%', padding: 8 }}
            disabled={totalLoading}
          />
        </div>
        <div style={{ width: 120 }}>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Số lượng</label>
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder="0"
            style={{ width: '100%', padding: 8 }}
            disabled={totalLoading}
          />
        </div>
      </div>

      {/* Category */}
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Category</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          style={{ width: '100%', padding: 8 }}
          disabled={totalLoading}
        >
          <option value="">--Không chọn--</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Upload ảnh */}
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', fontWeight: 'bold' }}>Ảnh sản phẩm</label>
        <input
          id="file-input"
          type="file"
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/gif"
          style={{ width: '100%', padding: 8 }}
          disabled={totalLoading}
        />

        {/* Preview ảnh mới */}
        {selectedFile && (
          <div style={{ marginTop: 8 }}>
            <p style={{ margin: '4px 0', fontSize: 13 }}>Ảnh mới (xem trước):</p>
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Preview"
              style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 4, border: '1px solid #ddd' }}
            />
          </div>
        )}

        {/* Ảnh hiện tại (khi edit) */}
        {!selectedFile && existingImageUrl && (
          <div style={{ marginTop: 8 }}>
            <p style={{ margin: '4px 0', fontSize: 13 }}>Ảnh hiện tại:</p>
            <img
              src={existingImageUrl.startsWith('http') ? existingImageUrl : `http://localhost:8081${existingImageUrl}`}
              alt="Existing"
              style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 4, border: '1px solid #ddd' }}
              onError={(e) => (e.target.style.display = 'none')}
            />
          </div>
        )}
      </div>

      {/* Nút hành động */}
      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button
          type="submit"
          disabled={totalLoading}
          style={{
            padding: '8px 16px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: totalLoading ? 'not-allowed' : 'pointer'
          }}
        >
          {isUploading
            ? 'Đang tải ảnh...'
            : loading
            ? (initial?.id ? 'Đang cập nhật...' : 'Đang tạo...')
            : initial?.id
            ? 'Cập nhật'
            : 'Tạo mới'}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={totalLoading}
            style={{
              padding: '8px 16px',
              background: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: 4
            }}
          >
            Hủy
          </button>
        )}
      </div>
    </form>
  );
}