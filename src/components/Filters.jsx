import { Alert, Box, Button, Checkbox, Divider, FormControlLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material';
import { fetchCategories, useAsync } from '../api.js';

const label = (c) => (typeof c === 'string' ? c : c.name);
const slug = (c) => (typeof c === 'string' ? c : c.slug);

const Section = ({ title, children, ...rest }) => (
  <Box sx={{ py: 2 }} {...rest}>
    <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1, lineHeight: 1.5 }}>{title}</Typography>
    {children}
  </Box>
);

export default function Filters({ category, min, max, brands, selectedBrands, onChange, onClear }) {
  const { data: categories, error } = useAsync((s) => fetchCategories(s), []);

  const toggleBrand = (b) =>
    onChange({ brands: selectedBrands.includes(b) ? selectedBrands.filter((x) => x !== b) : [...selectedBrands, b] });

  return (
    <Paper variant="outlined" sx={{ p: 2, position: { md: 'sticky' }, top: 80, maxHeight: { md: 'calc(100vh - 100px)' }, display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Typography variant="h6" fontWeight={700}>Filters</Typography>
        <Button size="small" onClick={onClear}>Clear all</Button>
      </Box>
      <Divider />

      <Section title="Category">
        {error && <Alert severity="error" sx={{ mb: 1 }}>Couldn't load categories.</Alert>}
        <Select fullWidth size="small" displayEmpty value={category} onChange={(e) => onChange({ category: e.target.value })}
          MenuProps={{ PaperProps: { sx: { maxHeight: 320 } } }}>
          <MenuItem value="">All categories</MenuItem>
          {(categories || []).map((c) => <MenuItem key={slug(c)} value={slug(c)}>{label(c)}</MenuItem>)}
        </Select>
      </Section>
      <Divider />

      <Section title="Price range ($)">
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField size="small" type="number" label="Min" value={min} onChange={(e) => onChange({ min: e.target.value })} slotProps={{ htmlInput: { min: 0 } }} />
          <Typography>–</Typography>
          <TextField size="small" type="number" label="Max" value={max} onChange={(e) => onChange({ max: e.target.value })} slotProps={{ htmlInput: { min: 0 } }} />
        </Box>
      </Section>
      <Divider />

      <Section title="Brand" sx={{ py: 2, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {brands.length === 0 && <Typography variant="body2" color="text.secondary">No brands available</Typography>}
        <Box sx={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', maxHeight: { xs: 220, md: 'none' }, flex: 1 }}>
          {brands.map((b) => (
            <FormControlLabel key={b} label={b} control={<Checkbox size="small" color="secondary" checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)} />} />
          ))}
        </Box>
      </Section>
    </Paper>
  );
}
