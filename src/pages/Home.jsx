import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

export default function Home() {
  const featured = products.filter(p => p.featured);
  const trending = products.filter(p => p.trending);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">Nova Coleção</span>
          <h1 className="hero-title">Performance<br/>Redefinida</h1>
          <p className="hero-text">Descubra a nova linha de alta performance para atletas modernos</p>
          <Link to="/produtos" className="hero-btn">Explorar Coleção</Link>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&h=800&fit=crop" alt="Hero" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Produtos em Destaque</h2>
            <Link to="/produtos">Ver Todos</Link>
          </div>
          <div className="grid grid-4">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Tendências</h2>
            <Link to="/produtos?trending=true">Ver Todos</Link>
          </div>
          <div className="grid grid-4">
            {trending.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
