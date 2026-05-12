# Amazon Mock - Backend Server

Express.js backend for the Amazon Mock MERN application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/amazon-mock
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

3. Start the server:
```bash
npm start          # Production
npm run dev        # Development with auto-reload
```

## Database Seeding

To populate the database with sample products:
```bash
npm run seed
```

## Project Structure

- `models/` - MongoDB schemas (Product, User, Order, CartItem)
- `routes/` - API endpoints
- `controllers/` - Business logic
- `server.js` - Express app setup

## Models

### Product
- title, description, price, rating, reviews
- image, category, stock, seller

### User
- firstName, lastName, email, password
- phone, address, city, state, zipCode, country

### Order
- userId, items[], totalPrice
- shippingAddress, paymentMethod, orderStatus

### CartItem
- userId, productId, quantity

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret for JWT tokens
- `NODE_ENV` - Environment (development/production)
