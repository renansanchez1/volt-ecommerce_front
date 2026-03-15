import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../store';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const favorites = useStore(state => state.favorites);
  const toggleFavorite = useStore(state => state.toggleFavorite);
  const isFavorite = favorites.has(product.id);

  return (
    <Link to={`/produto/${product.id}`} className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button 
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(product.id);
          }}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>
      
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-gender">{product.gender}</div>
        <div className="product-price">
          {product.originalPrice && (
            <span className="original-price">R$ {product.originalPrice.toFixed(2)}</span>
          )}
          <span className="price">R$ {product.price.toFixed(2)}</span>
          {product.discount && (
            <span className="discount">{product.discount}% OFF</span>
          )}
        </div>
      </div>
    </Link>
  );
}
