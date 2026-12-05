import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Divider, Drawer, IconButton, Snackbar, Typography } from '@mui/material';
import {
  clearCart, removeItem, selectCartCount, selectCartItems, selectCartTotal, setCartOpen, setQty, setToast,
} from '../store/cartSlice.js';

export function QtyStepper({ value, onChange }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <IconButton size="small" aria-label="Decrease quantity" onClick={() => onChange(value - 1)}>−</IconButton>
      <Typography sx={{ minWidth: 28, textAlign: 'center' }}>{value}</Typography>
      <IconButton size="small" aria-label="Increase quantity" onClick={() => onChange(value + 1)}>+</IconButton>
    </Box>
  );
}

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const open = useSelector((s) => s.cart.open);
  const toast = useSelector((s) => s.cart.toast);

  const close = () => dispatch(setCartOpen(false));
  const checkout = () => {
    dispatch(clearCart());
    close();
    dispatch(setToast('Order placed (demo only)'));
  };

  return (
    <>
      <Drawer anchor="right" open={open} onClose={close} slotProps={{ paper: { sx: { width: { xs: '100%', sm: 400 }, display: 'flex' } } }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight={700}>Your cart ({count})</Typography>
          <Button color="inherit" onClick={close}>Close ✕</Button>
        </Box>
        <Divider />

        {items.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center', color: 'text.secondary', flex: 1 }}>
            <Typography variant="h2">🛒</Typography>
            <Typography sx={{ mt: 1 }}>Your cart is empty.</Typography>
          </Box>
        ) : (
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {items.map((i) => (
              <Box key={i.id} sx={{ display: 'flex', gap: 1.5, p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Box component="img" src={i.thumbnail} alt={i.title} sx={{ width: 72, height: 72, objectFit: 'contain', bgcolor: '#f9fafb', borderRadius: 1 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="subtitle2" noWrap title={i.title}>{i.title}</Typography>
                  <Typography fontWeight={700}>${(i.price * i.qty).toFixed(2)}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                    <QtyStepper value={i.qty} onChange={(q) => dispatch(setQty({ id: i.id, qty: q }))} />
                    <Button size="small" color="error" onClick={() => dispatch(removeItem(i.id))}>Remove</Button>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {items.length > 0 && (
          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Subtotal</Typography>
              <Typography variant="h6" fontWeight={700}>${total.toFixed(2)}</Typography>
            </Box>
            <Button fullWidth variant="contained" color="secondary" size="large" onClick={checkout}>Checkout</Button>
            <Button fullWidth color="inherit" sx={{ mt: 1 }} onClick={() => dispatch(clearCart())}>Clear cart</Button>
          </Box>
        )}
      </Drawer>

      <Snackbar open={Boolean(toast)} autoHideDuration={2500} onClose={() => dispatch(setToast(''))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => dispatch(setToast(''))}>{toast}</Alert>
      </Snackbar>
    </>
  );
}