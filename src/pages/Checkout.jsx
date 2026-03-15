import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, Lock } from 'lucide-react';
import { useStore } from '../store';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const cart = useStore(state => state.cart);
  const clearCart = useStore(state => state.clearCart);
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 500 ? 0 : 29.99;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      alert('Pedido finalizado com sucesso!');
      clearCart();
      navigate('/conta');
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="page-title">Finalizar Compra</h1>

        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-number">1</span>
            <span>Dados Pessoais</span>
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-number">2</span>
            <span>Endereço</span>
          </div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span>Pagamento</span>
          </div>
        </div>

        <div className="checkout-layout">
          <form onSubmit={handleSubmit} className="checkout-form">
            {step === 1 && (
              <div className="form-section">
                <h2>Dados Pessoais</h2>
                <div className="form-grid">
                  <div className="form-group full">
                    <label>Nome Completo *</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Telefone *</label>
                    <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-section">
                <h2>
                  <Truck size={24} />
                  Endereço de Entrega
                </h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>CEP *</label>
                    <input type="text" required value={formData.cep} onChange={(e) => setFormData({...formData, cep: e.target.value})} />
                  </div>
                  <div className="form-group full">
                    <label>Endereço *</label>
                    <input type="text" required value={formData.street} onChange={(e) => setFormData({...formData, street: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Número *</label>
                    <input type="text" required value={formData.number} onChange={(e) => setFormData({...formData, number: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Complemento</label>
                    <input type="text" value={formData.complement} onChange={(e) => setFormData({...formData, complement: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Bairro *</label>
                    <input type="text" required value={formData.neighborhood} onChange={(e) => setFormData({...formData, neighborhood: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Cidade *</label>
                    <input type="text" required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Estado *</label>
                    <input type="text" required value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-section">
                <h2>
                  <CreditCard size={24} />
                  Forma de Pagamento
                </h2>
                <div className="payment-methods">
                  <label className="payment-option active">
                    <input type="radio" name="payment" defaultChecked />
                    <span>Cartão de Crédito</span>
                  </label>
                </div>
                <div className="form-grid">
                  <div className="form-group full">
                    <label>Número do Cartão *</label>
                    <input type="text" required placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={(e) => setFormData({...formData, cardNumber: e.target.value})} />
                  </div>
                  <div className="form-group full">
                    <label>Nome no Cartão *</label>
                    <input type="text" required value={formData.cardName} onChange={(e) => setFormData({...formData, cardName: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Validade *</label>
                    <input type="text" required placeholder="MM/AA" value={formData.expiry} onChange={(e) => setFormData({...formData, expiry: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>CVV *</label>
                    <input type="text" required placeholder="000" value={formData.cvv} onChange={(e) => setFormData({...formData, cvv: e.target.value})} />
                  </div>
                </div>
                <div className="security-info">
                  <Lock size={16} />
                  <span>Seus dados estão protegidos e criptografados</span>
                </div>
              </div>
            )}

            <div className="form-actions">
              {step > 1 && (
                <button type="button" className="btn-back" onClick={() => setStep(step - 1)}>
                  Voltar
                </button>
              )}
              <button type="submit" className="btn-next">
                {step === 3 ? 'Finalizar Pedido' : 'Continuar'}
              </button>
            </div>
          </form>

          <div className="order-summary">
            <h3>Resumo do Pedido</h3>
            <div className="summary-items">
              {cart.map((item, index) => (
                <div key={index} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <span>Tam: {item.size} | Cor: {item.color}</span>
                    <span>Qtd: {item.quantity}</span>
                  </div>
                  <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-totals">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-line">
                <span>Frete</span>
                <span>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
