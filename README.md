# E-Commerce Product App (Expo Web Friendly)

This project implements an e-commerce product browser with pagination, search, and a cart using Expo (web-compatible) and only React Native core components.

## Features
- Product list with infinite scroll (DummyJSON API)
- Search products with debounce
- Product detail screen
- Cart management via Context + custom hook (add/remove/update)
- Real-time total items and total price
- Loading, error, and empty states

## Project structure
```
src/
  api/products.js
  context/CartContext.js
  hooks/useCart.js
  components/
    SearchBar.js
    ProductCard.js
    CartItem.js
    PriceSummary.js
    EmptyState.js
    ErrorState.js
    LoadingOverlay.js
  screens/
    ProductListScreen.js
    ProductDetailScreen.js
    CartScreen.js
App.js
```

## How to run (web)

- Install dependencies (already in repo):

```powershell
npm install
```

- Start on web:

```powershell
npm run web
```

Open the printed URL in your browser.

## How to try on Expo Snack
- Copy the contents of `App.js` and the `src/` folder into a new Snack project.
- Ensure the folder structure is preserved (`src/...`).
- Snack uses the same React Native core components, so it should run without extra dependencies.

## Notes
- API: https://dummyjson.com/products
- No external navigation or state libraries are used to keep it Snack-friendly.
- Adjust `LIMIT` in `ProductListScreen.js` if you want more/less items per page.
