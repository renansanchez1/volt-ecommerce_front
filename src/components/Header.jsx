import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useStore } from '../store';
import { categories } from '../data/products';
import './Header.css';

export default function Header() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const cart = useStore(state => state.cart);
  const favorites = useStore(state => state.favorites);
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const favCount = favorites.size;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/produtos?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="header-top-links">
              <Link to="/ajuda">Ajuda</Link>
              <Link to="/rastreamento">Rastreamento</Link>
              <Link to="/lojas">Lojas</Link>
            </div>
            <div className="header-top-actions">
              <Link to="/conta">Entre | Cadastre-se</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <div className="header-main-content">
            <Link to="/" className="logo">
              <div className="brand-logo">VOLT</div>
              <div className="brand-subtitle">Athletic</div>
            </Link>

            <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
              <button className="nav-close" onClick={() => setMobileMenuOpen(false)}>
                <X size={24} />
              </button>
              {categories.map(cat => (
                <Link 
                  key={cat.id} 
                  to={`/produtos?categoria=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>

            <div className="header-actions">
              <button 
                className="search-btn" 
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search size={20} />
              </button>

              <Link to="/favoritos" className="icon-link">
                <Heart size={20} />
                {favCount > 0 && <span className="badge">{favCount}</span>}
              </Link>

              <Link to="/carrinho" className="icon-link">
                <ShoppingBag size={20} />
                {cartCount > 0 && <span className="badge">{cartCount}</span>}
              </Link>

              <Link to="/conta" className="icon-link desktop-only">
                <User size={20} />
              </Link>

              <button className="menu-btn" onClick={() => setMobileMenuOpen(true)}>
                <Menu size={24} />
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="search-bar">
              <form onSubmit={handleSearch}>
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button type="button" onClick={() => setSearchOpen(false)}>
                  <X size={20} />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="overlay" onClick={() => setMobileMenuOpen(false)} />
      )}
    </header>
  );
}
