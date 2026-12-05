import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (build) => ({
    getCategories: build.query({ query: () => 'products/categories' }),
    // limit=0 returns every product, so price/brand filtering and pagination stay client-side
    getProducts: build.query({
      query: (category) =>
        category ? `products/category/${encodeURIComponent(category)}?limit=0` : 'products?limit=0',
      transformResponse: (res) => res.products,
    }),
    getProduct: build.query({ query: (id) => `products/${id}` }),
  }),
});

export const { useGetCategoriesQuery, useGetProductsQuery, useGetProductQuery } = productsApi;

export const errorMessage = (e) => (!e ? '' : 'status' in e ? `Request failed (${e.status})` : 'Network error');