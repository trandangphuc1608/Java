// src/components/ProductFilter.js
import React from 'react';

export default function ProductFilter({
  qName, setQName, categories, 
  onSearchByName, onFilterByCategory, onReload,
  // ... (thêm các props filter khác nếu có)
}) {
  
  return (
    <>
      {/* Thanh tìm kiếm */}
      <div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          placeholder="Tìm theo tên (Enter hoặc Search)"
          value={qName}
          onChange={(e) => setQName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearchByName()}
          style={{ padding: 8, flexGrow: 1, minWidth: '200px' }}
        />
        <button onClick={onSearchByName}>Search</button>

        <select
          onChange={(e) => onFilterByCategory(e.target.value)}
          defaultValue=""
          style={{ marginLeft: 8, padding: '8px' }}
        >
          <option value="">-- All categories --</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <button onClick={onReload}>
          Reload
        </button>
      </div>

      {/* Lọc nâng cao (Bạn có thể thêm các filter khác vào đây) */}
      {/* <div style={{ marginBottom: 12, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        ... (Phần JSX cho filter giá, số lượng, v.v.)
      </div>
      */}
    </>
  );
}