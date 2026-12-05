import { configureStore } from '@reduxjs/toolkit';
import { productsApi } from './productsApi.js';
import cartReducer, { saveCart } from './cartSlice.js';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(productsApi.middleware),
});

// Persist the cart only when the items actually change
let prevItems = store.getState().cart.items;
store.subscribe(() => {
  const items = store.getState().cart.items;
  if (items !== prevItems) {
    prevItems = items;
    saveCart(items);
  }
});