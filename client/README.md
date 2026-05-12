# Amazon Mock - Frontend Client

React frontend for the Amazon Mock MERN application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Project Structure

- `src/components/` - Reusable components (Header, ProductCard)
- `src/pages/` - Page components (Home, Auth, Cart, Orders)
- `src/services/` - API integration (api.js)
- `src/App.js` - Main app component
- `src/index.js` - Entry point

## Pages

### HomePage
- Displays featured products
- Product cards with add to cart functionality
- Requires authentication to add items

### AuthPage
- Login and registration
- Form validation
- JWT token storage

### CartPage
- View cart items
- Update quantities
- Remove items
- Order summary
- Checkout form

### OrdersPage
- View user's orders
- Order status display
- Shipping information

## Components

### Header
- Navigation menu
- Search bar
- User account section
- Cart and orders links

### ProductCard
- Product image
- Title and description
- Rating and reviews
- Price display
- Add to cart button

## Authentication

- JWT tokens stored in localStorage
- User data persisted across sessions
- Protected routes redirect to login

## API Base URL

Default: `http://localhost:5000/api`

Configured via proxy in package.json
