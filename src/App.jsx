import { Link, Route, Routes } from 'react-router-dom';
import { AppBar, Badge, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import ListingPage from './pages/ListingPage.jsx';
import DetailPage from './pages/DetailPage.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { useCart } from './context/CartContext.jsx';

const pagePadding = { px: { xs: 2, md: 4 } };

export default function App() {
  const { count, setOpen } = useCart();
  return (
    <>
      <AppBar position="sticky">
        <Toolbar sx={pagePadding}>
          <Typography variant="h6" component={Link} to="/" sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 700 }}>
            🛍️ Shop
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Badge badgeContent={count} color="secondary" showZero={false} overlap="rectangular">
            <Button color="inherit" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>🛒 Cart</Button>
          </Badge>
        </Toolbar>
      </AppBar>

      <Container maxWidth={false} sx={{ py: 3, ...pagePadding }}>
        <Routes>
          <Route path="/" element={<ListingPage />} />
          <Route path="/product/:id" element={<DetailPage />} />
          <Route path="*" element={<Typography align="center" sx={{ py: 6 }}>Page not found. <Link to="/">Go home</Link></Typography>} />
        </Routes>
      </Container>
      <CartDrawer />
    </>
  );
}
