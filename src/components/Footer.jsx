import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Facebook, MapPin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const sections = [
    {
      title: 'Produtos',
      links: [
        { name: 'Novidades', href: '/produtos?categoria=novidades' },
        { name: 'Masculino', href: '/produtos?genero=masculino' },
        { name: 'Feminino', href: '/produtos?genero=feminino' },
        { name: 'Calçados', href: '/produtos?categoria=calcados' },
        { name: 'Acessórios', href: '/produtos?categoria=acessorios' }
      ]
    },
    {
      title: 'Ajuda',
      links: [
        { name: 'Pedidos', href: '/ajuda/pedidos' },
        { name: 'Entregas', href: '/ajuda/entregas' },
        { name: 'Devoluções', href: '/ajuda/devolucoes' },
        { name: 'Formas de Pagamento', href: '/ajuda/pagamento' },
        { name: 'Contato', href: '/contato' }
      ]
    },
    {
      title: 'Sobre a VOLT',
      links: [
        { name: 'Nossa História', href: '/sobre' },
        { name: 'Carreiras', href: '/carreiras' },
        { name: 'Sustentabilidade', href: '/sustentabilidade' },
        { name: 'Imprensa', href: '/imprensa' }
      ]
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-sections">
            {sections.map((section, idx) => (
              <div key={idx} className="footer-section">
                <h4>{section.title}</h4>
                <ul>
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <Link to={link.href}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            <div className="footer-section">
              <h4>Redes Sociais</h4>
              <div className="social-links">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <Instagram size={24} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <Twitter size={24} />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                  <Youtube size={24} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-location">
              <MapPin size={16} />
              <span>Brasil</span>
            </div>
            <div className="footer-legal">
              <p>&copy; 2026 VOLT Athletic. Todos os direitos reservados.</p>
              <div className="footer-links">
                <Link to="/termos">Termos de Uso</Link>
                <Link to="/privacidade">Política de Privacidade</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
