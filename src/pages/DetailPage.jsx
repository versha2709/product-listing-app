import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Button, Chip, Paper, Rating, Skeleton, Typography } from '@mui/material';
import { errorMessage, useGetProductQuery } from '../store/productsApi.js';
import { addItem, selectItemQty, setCartOpen, setQty } from '../store/cartSlice.js';
import { QtyStepper } from '../components/CartDrawer.jsx';

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const dispatch = useDispatch();
  const [qty, setPickQty] = useState(1);
  const inCart = useSelector(selectItemQty(Number(id)));
  const { currentData: p, isFetching: loading, isError, error, refetch } = useGetProductQuery(id);

  // Return to the exact listing URL (with its filters). Falls back to "/" on a direct visit.
  const goBack = () => navigate(state?.from || '/');

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
      <Button variant="outlined" color="inherit" onClick={goBack} sx={{ mb: 2 }}>← Back to products</Button>
      {loading && <Skeleton variant="rounded" height={420} />}
      {isError && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetch}>Retry</Button>}>
          Couldn't load this product: {errorMessage(error)}
        </Alert>
      )}
      {p && !loading && (
        <Paper variant="outlined" sx={{ p: { xs: 2, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4 }}>
          <Box component="img" src={p.images?.[0] || p.thumbnail} alt={p.title} sx={{ width: '100%', maxHeight: 460, objectFit: 'contain', bgcolor: '#f9fafb', borderRadius: 2 }} />
          <Box>
            <Typography variant="h4" component="h1" fontWeight={700}>{p.title}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1 }}>
              <Rating value={p.rating} precision={0.1} readOnly />
              <Typography color="text.secondary">{p.rating.toFixed(1)}</Typography>
            </Box>
            <Typography variant="h4" fontWeight={700} sx={{ my: 2 }}>${p.price.toFixed(2)}</Typography>
            <Typography sx={{ mb: 3 }}>{p.description}</Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
              <Chip label={`Brand: ${p.brand || '—'}`} />
              <Chip label={`Category: ${p.category}`} sx={{ textTransform: 'capitalize' }} />
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
              {inCart === 0 ? (
                <>
                  <QtyStepper value={qty} onChange={(q) => setPickQty(Math.max(1, q))} />
                  <Button variant="contained" color="secondary" size="large" disableElevation onClick={() => { dispatch(addItem({ product: p, qty })); setPickQty(1); }}>
                    Add to cart
                  </Button>
                </>
              ) : (
                <>
                  <QtyStepper value={inCart} onChange={(q) => dispatch(setQty({ id: p.id, qty: q }))} />
                  <Typography fontWeight={600}>in cart</Typography>
                </>
              )}
              <Button variant="outlined" color="inherit" size="large" onClick={() => dispatch(setCartOpen(true))}>View cart</Button>
            </Box>
          </Box>
        </Paper>
      )}
    </Box>
  );
}