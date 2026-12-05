import { createSlice } from '@reduxjs/toolkit';

const KEY = 'cart:v1';
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
export const saveCart = (items) => {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: load(), open: false, toast: '' },
  reducers: {
    addItem(state, { payload: { product, qty = 1 } }) {
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) existing.qty += qty;
      else state.items.push({ id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, qty });
      state.toast = `${product.title} added to cart`;
    },
    setQty(state, { payload: { id, qty } }) {
      if (qty < 1) state.items = state.items.filter((i) => i.id !== id);
      else {
        const item = state.items.find((i) => i.id === id);
        if (item) item.qty = qty;
      }
    },
    removeItem(state, { payload: id }) { state.items = state.items.filter((i) => i.id !== id); },
    clearCart(state) { state.items = []; },
    setCartOpen(state, { payload }) { state.open = payload; },
    setToast(state, { payload }) { state.toast = payload; },
  },
});

export const { addItem, setQty, removeItem, clearCart, setCartOpen, setToast } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (s) => s.cart.items;
export const selectCartCount = (s) => s.cart.items.reduce((n, i) => n + i.qty, 0);
export const selectCartTotal = (s) => s.cart.items.reduce((sum, i) => sum + i.qty * i.price, 0);
export const selectItemQty = (id) => (s) => s.cart.items.find((i) => i.id === id)?.qty || 0;