import { create } from 'zustand';

export const useStore = create((set) => ({
  // Cart
  cart: [],
  addToCart: (product, size, color) => set((state) => {
    const existingItem = state.cart.find(
      item => item.id === product.id && item.size === size && item.color === color
    );
    
    if (existingItem) {
      return {
        cart: state.cart.map(item =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
    }
    
    return {
      cart: [...state.cart, { ...product, size, color, quantity: 1 }]
    };
  }),
  
  updateQuantity: (id, size, color, delta) => set((state) => ({
    cart: state.cart.map(item =>
      item.id === id && item.size === size && item.color === color
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0)
  })),
  
  removeFromCart: (id, size, color) => set((state) => ({
    cart: state.cart.filter(
      item => !(item.id === id && item.size === size && item.color === color)
    )
  })),
  
  clearCart: () => set({ cart: [] }),
  
  // Favorites
  favorites: new Set(),
  toggleFavorite: (id) => set((state) => {
    const newFavorites = new Set(state.favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    return { favorites: newFavorites };
  }),
  
  // Filters
  filters: {
    gender: [],
    categories: [],
    sizes: [],
    colors: [],
    priceRange: null,
    sortBy: 'featured'
  },
  
  setFilter: (filterType, value) => set((state) => ({
    filters: { ...state.filters, [filterType]: value }
  })),
  
  resetFilters: () => set({
    filters: {
      gender: [],
      categories: [],
      sizes: [],
      colors: [],
      priceRange: null,
      sortBy: 'featured'
    }
  })
}));
