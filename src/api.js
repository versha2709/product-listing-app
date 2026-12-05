import { useCallback, useEffect, useState } from 'react';

const BASE = 'https://dummyjson.com/products';

async function get(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export const fetchCategories = (signal) => get(`${BASE}/categories`, signal);
// limit=0 returns every product, so price/brand filtering and pagination can be done client-side.
export const fetchProducts = (category, signal) =>
  get(category ? `${BASE}/category/${encodeURIComponent(category)}?limit=0` : `${BASE}?limit=0`, signal).then((d) => d.products);
export const fetchProduct = (id, signal) => get(`${BASE}/${id}`, signal);

// Small data-fetching hook: { data, loading, error, retry }. Aborts stale requests.
export function useAsync(fn, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    fn(ctrl.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ data: null, loading: false, error: err.message });
      });
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);
  const retry = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, retry };
}
