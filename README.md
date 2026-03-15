# VOLT Athletic - E-commerce Web Completo


## Páginas Implementadas

## Features

- Header com navegação completa
- Footer com links e redes sociais
- Sistema de carrinho (Zustand)
- Favoritos com persistência
- Checkout multi-etapas
- Design responsivo
- Inspirado na Nike

## Como Rodar

```bash
npm install
npm run dev
```

Acesse: http://localhost:3001

## Stack

- React 18
- Vite
- React Router
- Zustand
- Lucide Icons

## Estrutura

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── ProductCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Cart.jsx
│   ├── Favorites.jsx
│   ├── Profile.jsx
│   └── Checkout.jsx
├── store/
│   └── index.js
├── data/
│   └── products.js
└── styles/
    └── global.css
```

## Funcionalidades

- Adicionar/remover do carrinho
- Controlar quantidades
- Favoritar produtos
- Frete grátis acima de R$ 500
- Checkout com validação
- Perfil com múltiplas seções
- Design Nike-inspired
