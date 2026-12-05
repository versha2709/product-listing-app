import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, Box, Button, Skeleton, Typography } from '@mui/material';
import { errorMessage, useGetProductsQuery } from '../store/productsApi.js';
import Filters from '../components/Filters.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Pagination from '../components/Pagination.jsx';

const PAGE_SIZE = 12;
const gridSx = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 2 };

export default function ListingPage() {
  // All filter + page state lives in the URL, so it survives navigating to a product and back.
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const min = params.get('min') || '';
  const max = params.get('max') || '';
  const brandsParam = params.get('brands') || '';
  const selectedBrands = brandsParam ? brandsParam.split(',') : [];
  const page = Math.max(1, Number(params.get('page')) || 1);

  const update = (changes) => {
    const next = { category, min, max, brands: selectedBrands, page: 1, ...changes }; // page resets unless set explicitly
    if ('category' in changes && !('brands' in changes)) next.brands = []; // brands differ per category
    const p = new URLSearchParams();
    if (next.category) p.set('category', next.category);
    if (next.min !== '') p.set('min', next.min);
    if (next.max !== '') p.set('max', next.max);
    if (next.brands.length) p.set('brands', next.brands.join(','));
    if (next.page > 1) p.set('page', next.page);
    setParams(p);
  };

const { currentData: products, isFetching: loading, isError, error, refetch: retry } = useGetProductsQuery(category);

  const brands = useMemo(() => [...new Set((products || []).map((p) => p.brand).filter(Boolean))].sort(), [products]);

  const filtered = useMemo(() => {
    const lo = min === '' ? -Infinity : Number(min);
    const hi = max === '' ? Infinity : Number(max);
    const chosen = brandsParam ? brandsParam.split(',') : [];
    return (products || []).filter((p) => p.price >= lo && p.price <= hi && (!chosen.length || chosen.includes(p.brand)));
  }, [products, min, max, brandsParam]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '270px 1fr' }, gap: 3, alignItems: 'start' }}>
      <Filters category={category} min={min} max={max} brands={brands} selectedBrands={selectedBrands} onChange={update} onClear={() => setParams({})} />
      <Box>
        {loading && (
          <Box sx={gridSx}>
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} variant="rounded" height={300} />)}
          </Box>
        )}
        {error && (
          <Alert severity="error" action={<Button color="inherit" size="small" onClick={retry}>Retry</Button>}>
            Something went wrong: {error}
          </Alert>
        )}
        {!loading && !error && (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {filtered.length} product{filtered.length === 1 ? '' : 's'} found
            </Typography>
            {visible.length === 0 ? (
              <Typography align="center" color="text.secondary" sx={{ py: 8 }}>No products match your filters.</Typography>
            ) : (
              <Box sx={gridSx}>{visible.map((p) => <ProductCard key={p.id} product={p} />)}</Box>
            )}
            <Pagination page={currentPage} totalPages={totalPages} onChange={(n) => { update({ page: n }); window.scrollTo({ top: 0 }); }} />
          </>
        )}
      </Box>
    </Box>
  );
}
