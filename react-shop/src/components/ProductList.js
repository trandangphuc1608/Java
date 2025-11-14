// src/components/ProductList.js
import React from 'react';
import ProductCard from './ProductCard'; 

export default function ProductList({ 
  products, onAddToCart, getImageUrl,
  favoriteIds, onToggleFavorite // <-- NHẬN PROPS MỚI
}) {

  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '30px', color: '#999', gridColumn: '1 / -1' }}>
        No products found.
      </div>
    );
  }

  return (
    // Đây là container cho CSS Grid
    <div className="product-grid-container">
      {products.map(p => (
        <ProductCard
          key={p.id}
          product={p}
          getImageUrl={getImageUrl}
          // (onAddToCart không còn dùng ở ProductCard nữa, nhưng cứ truyền)
          onAddToCart={onAddToCart} 
          
          // TRUYỀN PROPS MỚI XUỐNG
          isFavorited={favoriteIds.has(p.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}