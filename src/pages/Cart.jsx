import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useStore } from '../store';
import './Cart.css';

export default function Cart() {
  const cart = useStore(state => state.cart);
  const updateQuantity = useStore(state => state.updateQuantity);
  const removeFromCart = useStore(state => state.removeFromCart);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? (subtotal >= 500 ? 0 : 29.99) : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <ShoppingBag size={64} strokeWidth={1} />
            <h2>Seu carrinho está vazio</h2>
            <p>Adicione produtos para continuar comprando</p>
            <Link to="/produtos" className="btn-primary">
              Continuar Comprando
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Carrinho</h1>
        
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={`${item.id}-${item.size}-${item.color}-${index}`} className="cart-item">
                <img src={item.image} alt={item.name} />
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-category">{item.category}</p>
                  <div className="item-specs">
                    <span>Tamanho: {item.size}</span>
                    <span>Cor: {item.color}</span>
                  </div>
                  <p className="item-price">R$ {item.price.toFixed(2)}</p>
                </div>

                <div className="item-actions">
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id, item.size, item.color, -1)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.size, item.color, 1)}>
                      <Plus size={16} />
                    </button>
                  </div>

                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="item-total">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Resumo do Pedido</h3>
            
            <div className="summary-line">
              <span>Subtotal</span>
              <span>R$ {subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-line">
              <span>Frete</span>
              <span>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`}</span>
            </div>

            {subtotal < 500 && shipping > 0 && (
              <p className="free-shipping-alert">
                Falta R$ {(500 - subtotal).toFixed(2)} para frete grátis!
              </p>
            )}

            <div className="summary-total">
              <span>Total</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>

            <Link to="/checkout" className="btn-checkout">
              Finalizar Compra
            </Link>

            <Link to="/produtos" className="btn-continue">
              Continuar Comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
