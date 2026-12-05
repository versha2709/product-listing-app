import { Link, useLocation } from 'react-router-dom';
import { Box, Button, Card, CardActionArea, CardActions, CardContent, CardMedia, Rating, Typography } from '@mui/material';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { pathname, search } = useLocation();
  const { items, add, setQty } = useCart();
  const qty = items.find((i) => i.id === product.id)?.qty || 0;

  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'box-shadow .2s, transform .2s', '&:hover': { boxShadow: 6, transform: 'translateY(-3px)' } }}>
      <CardActionArea component={Link} to={`/product/${product.id}`} state={{ from: pathname + search }} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
        <CardMedia component="img" image={product.thumbnail} alt={product.title} loading="lazy" sx={{ aspectRatio: '1', objectFit: 'contain', bgcolor: '#f9fafb' }} />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1" fontWeight={600} title={product.title}
            sx={{ lineHeight: 1.3, minHeight: '2.6em', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.title}
          </Typography>
          <Typography variant="h6" fontWeight={700} sx={{ mt: 1 }}>${product.price.toFixed(2)}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            <Rating value={product.rating} precision={0.1} size="small" readOnly />
            <Typography variant="body2" color="text.secondary">{product.rating.toFixed(1)}</Typography>
          </Box>
        </CardContent>
      </CardActionArea>

      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        {qty === 0 ? (
          <Button fullWidth variant="contained" color="secondary" disableElevation onClick={() => add(product)}>
            Add to cart
          </Button>
        ) : (
          <Box sx={{ width: '100%', height: 36.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid', borderColor: 'secondary.main', borderRadius: 1 }}>
            <Button color="secondary" sx={{ minWidth: 52, height: '100%', fontSize: 20 }} aria-label="Decrease quantity" onClick={() => setQty(product.id, qty - 1)}>−</Button>
            <Typography fontWeight={700}>{qty}</Typography>
            <Button color="secondary" sx={{ minWidth: 52, height: '100%', fontSize: 20 }} aria-label="Increase quantity" onClick={() => setQty(product.id, qty + 1)}>+</Button>
          </Box>
        )}
      </CardActions>
    </Card>
  );
}