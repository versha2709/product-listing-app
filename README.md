# Product Listing & Detail App (React + MUI)

Amazon-style product listing built with React, React Router, Material UI and the [DummyJSON](https://dummyjson.com/docs/products) API.

**Demo:** _add your deployed link here_

## Setup
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```
Requires Node 18+. `vercel.json` / `public/_redirects` contain SPA rewrites so `/product/:id` works on refresh.

## Features
- Listing page: filters on the left, responsive card grid on the right, pagination at the bottom
- Filters: Category (from `/products/categories`), min/max price, multi-select Brand, all combined
- Detail page at `/product/:id` with image, title, price, rating, description, brand, category
- Loading skeletons and error alerts (with Retry) on every request
- Back button returns to the listing with filters and page intact
- Cart: add from cards or the detail page (with quantity), header badge, cart drawer with quantity +/-, remove, clear and subtotal; persisted in `localStorage`. Checkout is a demo stub.

## Assumptions
- Brand is derived from the products in the current result set; some DummyJSON products (e.g. groceries) have no brand, so they only show when no brand is selected.
- Selecting a category clears selected brands, since brands differ per category.
- Price filter is inclusive; empty min/max means unbounded. Page size is 12.

## Architectural decisions
- **URL as the source of truth for filters** (`?category=&min=&max=&brands=&page=`): makes "filters persist on Back" natural, and views refreshable and shareable.
- **Category uses the API** (`/products/category/{slug}`); price and brand are filtered **client-side** (DummyJSON has no endpoints for them). Products are fetched with `limit=0` (one request), so combined filtering and pagination are instant.
- Page resets to 1 on any filter change (centralised in `update()` in `ListingPage`).
- `useAsync` hook handles loading/error/retry and aborts stale requests.
- **MUI** used for layout and components (AppBar, Card, Select, Pagination, Skeleton, Alert) with a small custom theme in `src/theme.js`. No icon package, to keep the bundle lean.
- **Cart** state is a React Context + `useReducer` (`context/CartContext.jsx`), saved to `localStorage` in try/catch; the drawer and toast live in `CartDrawer.jsx`.
- Layout is full-width (`Container maxWidth={false}`) and the product grid auto-fills columns; the detail page is capped at 1200px for readability.
- Structure: `api.js` (data layer), `components/` (Filters, ProductCard, Pagination), `pages/` (routes), `theme.js`.

## Improvements with more time
- Server-side pagination (`limit`/`skip`) and caching (React Query / SWR)
- Debounced price inputs / price slider; sort and search (`/products/search`)
- Mobile filter drawer, image gallery on the detail page
- Unit tests (Vitest + Testing Library), TypeScript, accessibility audit
