import { Box, Pagination as MuiPagination } from '@mui/material';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 1 }}>
      <MuiPagination count={totalPages} page={page} onChange={(_, p) => onChange(p)} color="primary" showFirstButton showLastButton />
    </Box>
  );
}
