import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';

const CartContext = createContext(null);
const KEY = 'cart:v1';

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

function reducer(items, a) {
  switch (a.type) {
    case 'add': {
      const exists = items.some((i) => i.id === a.item.id);
      return exists
        ? items.map((i) => (i.id === a.item.id ? { ...i, qty: i.qty + a.qty } : i))
        : [...items, { ...a.item, qty: a.qty }];
    }
    case 'setQty':
      return a.qty < 1 ? items.filter((i) => i.id !== a.id) : items.map((i) => (i.id === a.id ? { ...i, qty: a.qty } : i));
    case 'remove': return items.filter((i) => i.id !== a.id);
    case 'clear': return [];
    default: return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ }
  }, [items]);

  const add = useCallback((p, qty = 1) => {
    dispatch({ type: 'add', qty, item: { id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail } });
    setToast(`${p.title} added to cart`);
  }, []);

  const value = useMemo(() => ({
    items, open, setOpen, toast, setToast, add,
    setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
    remove: (id) => dispatch({ type: 'remove', id }),
    clear: () => dispatch({ type: 'clear' }),
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((s, i) => s + i.qty * i.price, 0),
  }), [items, open, toast, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
