# Forma — Product Explorer

A clean, responsive mini e-commerce storefront built with React, Vite, React Router, and the DummyJSON Products API. Browse products, search and filter the catalog, inspect product details, and manage a cart that persists across page refreshes.

## Features

- Product catalog loaded from DummyJSON, with debounced search and category filtering
- Responsive product cards with ratings, discounts, and quick add-to-cart actions
- Dynamic product detail pages with image gallery and availability information
- Global cart powered by Context API and `useReducer`
- Quantity controls, item removal, clear-cart action, and subtotal/total calculation
- Cart persistence through `localStorage`
- Loading, empty, and retryable error states
- Functional React components and hooks throughout

## Tech stack

- React + Vite
- React Router DOM
- Lucide React icons
- DummyJSON public products API

## Folder structure

```text
src/
├── components/
│   ├── Footer.jsx
│   ├── Loader.jsx
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── context/
│   └── CartContext.jsx
├── hooks/
│   └── useDebounce.js
├── pages/
│   ├── Cart.jsx
│   ├── Home.jsx
│   └── ProductDetail.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Getting started

1. Open a terminal in the `product-explorer` directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite.

Create a production build with `npm run build`.

## API endpoints used

- `https://dummyjson.com/products`
- `https://dummyjson.com/products/search?q={query}`
- `https://dummyjson.com/products/category-list`
- `https://dummyjson.com/products/category/{category}`
- `https://dummyjson.com/products/{id}`

## Screenshots

_Add screenshots here after running the app._

### Home / product catalog

![Home page screenshot placeholder](screenshots/home.png)

### Product details

![Product detail screenshot placeholder](screenshots/product-detail.png)

### Shopping cart

![Cart screenshot placeholder](screenshots/cart.png)
