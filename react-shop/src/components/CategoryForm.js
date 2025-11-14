import React, { useState, useEffect } from 'react';

/**
 * CategoryForm
 * Props:
 * - onCreate(category)        // called when creating a new category
 * - onUpdate(id, category)    // called when updating an existing category
 * - initial (optional)        // initial category object when editing: { id, name }
 * - onCancel (optional)       // called when canceling edit
 */
export default function CategoryForm({ onCreate, onUpdate, initial = null, onCancel }) {
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initial) {
      setName(initial.name || '');
    } else {
      setName('');
    }
  }, [initial]);

  const validate = () => {
    if (!name || name.trim().length === 0) {
      alert('Tên category bắt buộc');
      return false;
    }
    if (name.length > 100) {
      alert('Tên không quá 100 ký tự');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const payload = { name: name.trim() };
    try {
      if (initial && initial.id) {
        await onUpdate(initial.id, payload);
      } else {
        await onCreate(payload);
      }
    } catch (err) {
      // onCreate / onUpdate should throw or handle — show minimal feedback here
      alert('Lỗi khi lưu category: ' + (err?.response?.data?.message || err.message));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    else {
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
      <div style={{ marginBottom: 8 }}>
        <label style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>Tên Category</label>
        <input
          type="text"
          placeholder="Nhập tên category"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
          disabled={submitting}
        />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" disabled={submitting} style={{ padding: '6px 12px' }}>
          {initial && initial.id ? (submitting ? 'Updating...' : 'Update') : (submitting ? 'Creating...' : 'Create')}
        </button>
        {(initial && initial.id) && (
          <button type="button" onClick={handleCancel} style={{ padding: '6px 12px' }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
