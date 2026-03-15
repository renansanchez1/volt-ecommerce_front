import React, { useState } from 'react';
import { User, MapPin, CreditCard, ShoppingBag, Settings, LogOut } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('perfil');

  const menuItems = [
    { id: 'perfil', icon: User, label: 'Meu Perfil' },
    { id: 'pedidos', icon: ShoppingBag, label: 'Meus Pedidos' },
    { id: 'enderecos', icon: MapPin, label: 'Endereços' },
    { id: 'pagamento', icon: CreditCard, label: 'Pagamento' },
    { id: 'configuracoes', icon: Settings, label: 'Configurações' }
  ];

  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="page-title">Minha Conta</h1>

        <div className="profile-layout">
          <aside className="profile-sidebar">
            <div className="profile-header">
              <div className="profile-avatar">JD</div>
              <h3>João Silva</h3>
              <p>joao@example.com</p>
            </div>

            <nav className="profile-menu">
              {menuItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(item.id)}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <button className="menu-item logout">
                <LogOut size={20} />
                <span>Sair</span>
              </button>
            </nav>
          </aside>

          <div className="profile-content">
            {activeTab === 'perfil' && (
              <div className="content-section">
                <h2>Informações Pessoais</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Nome Completo</label>
                    <input type="text" defaultValue="João Silva" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" defaultValue="joao@example.com" />
                  </div>
                  <div className="form-group">
                    <label>Telefone</label>
                    <input type="tel" defaultValue="(11) 98765-4321" />
                  </div>
                  <div className="form-group">
                    <label>CPF</label>
                    <input type="text" defaultValue="123.456.789-00" />
                  </div>
                  <div className="form-group full-width">
                    <label>Data de Nascimento</label>
                    <input type="date" defaultValue="1990-01-01" />
                  </div>
                </div>
                <button className="btn-save">Salvar Alterações</button>
              </div>
            )}

            {activeTab === 'pedidos' && (
              <div className="content-section">
                <h2>Meus Pedidos</h2>
                <p className="empty-message">Você ainda não fez nenhum pedido.</p>
              </div>
            )}

            {activeTab === 'enderecos' && (
              <div className="content-section">
                <h2>Endereços</h2>
                <div className="address-card">
                  <div className="address-header">
                    <h4>Endereço Principal</h4>
                    <button className="btn-edit">Editar</button>
                  </div>
                  <p>Rua Exemplo, 123 - Apto 45</p>
                  <p>Bairro Centro - São Paulo, SP</p>
                  <p>CEP: 01234-567</p>
                </div>
                <button className="btn-add">+ Adicionar Novo Endereço</button>
              </div>
            )}

            {activeTab === 'pagamento' && (
              <div className="content-section">
                <h2>Formas de Pagamento</h2>
                <p className="empty-message">Nenhuma forma de pagamento cadastrada.</p>
                <button className="btn-add">+ Adicionar Cartão</button>
              </div>
            )}

            {activeTab === 'configuracoes' && (
              <div className="content-section">
                <h2>Configurações</h2>
                <div className="settings-group">
                  <h4>Notificações</h4>
                  <label className="checkbox-label">
                    <input type="checkbox" defaultChecked />
                    <span>Receber emails promocionais</span>
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" defaultChecked />
                    <span>Novidades e lançamentos</span>
                  </label>
                </div>
                <button className="btn-save">Salvar Preferências</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
