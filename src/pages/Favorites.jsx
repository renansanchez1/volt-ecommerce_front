import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useStore } from '../store';
import './Favorites.css';

export default function Favorites() {
  const favorites = useStore(state => state.favorites);
  const favoriteProducts = products.filter(p => favorites.has(p.id));

  return (
    <div className="favorites-page">
      <div className="container">
        <h1 className="page-title">Favoritos ({favoriteProducts.length})</h1>

        {favoriteProducts.length === 0 ? (
          <div className="empty-favorites">
            <Heart size={64} strokeWidth={1} />
            <h2>Nenhum produto favorito</h2>
            <p>Adicione produtos aos favoritos para vê-los aqui</p>
            <Link to="/produtos" className="btn-primary">
              Explorar Produtos
            </Link>
          </div>
        ) : (
          <div className="grid grid-4">
            {favoriteProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
