# Quick Start Guide

## Installation & Running

### 1. Install Dependencies

**Windows:**
```bash
setup.bat
```

**macOS/Linux:**
```bash
bash setup.sh
```

**Or manually:**
```bash
# Backend
cd server
npm install
cd ..

# Frontend
cd client
npm install
cd ..
```

### 2. Setup MongoDB

Make sure MongoDB is running:

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas (Cloud):**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster and copy connection string
- Update `.env` file in server folder

### 3. Configure Environment

Create `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/amazon-mock
PORT=5000
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

### 4. Run the Application

**Option A: Terminal 1 & 2 (Recommended for development)**

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

**Option B: Sequential (for quick demo)**

```bash
cd server
npm start &
cd ../client
npm start
```

### 5. Access the App

- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api

## Testing the Application

1. **Register a new account** at http://localhost:3000/register
2. **Browse products** on the homepage
3. **Add products to cart** (requires login)
4. **View cart** and update quantities
5. **Checkout** with shipping info
6. **View orders** to see order history

## Database Seeding (Optional)

To populate sample products:

```bash
cd server
node seed.js
```

## Troubleshooting

**Port already in use:**
```bash
# Kill process on port 5000 (Backend)
# Windows: netstat -ano | findstr :5000
# macOS/Linux: lsof -i :5000

# Kill process on port 3000 (Frontend)
# Similar commands with port 3000
```

**MongoDB connection error:**
- Make sure MongoDB is running
- Check MONGODB_URI in `.env`
- For Atlas, whitelist your IP

**Dependencies not installing:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Project Features

✅ User Authentication (Register/Login)
✅ Product Catalog with Ratings
✅ Shopping Cart Management
✅ Order Checkout
✅ Order History
✅ Responsive Design
✅ RESTful API
✅ MongoDB Database

## File Structure

```
amazon/
├── server/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── controllers/     # Business logic
│   ├── server.js        # Main server file
│   ├── seed.js          # Database seeding
│   ├── .env             # Environment variables
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API calls
│   │   ├── App.js       # Main App
│   │   └── index.js     # Entry point
│   ├── public/          # Static files
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Create account
- `POST /api/users/login` - Login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `GET /api/products/category/:category` - Filter by category

### Cart
- `GET /api/cart/:userId` - Get cart items
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:id` - Update quantity
- `DELETE /api/cart/:id` - Remove item

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders/:id` - Get order details

## Next Steps

1. ✅ Run the application
2. ✅ Test all features
3. 📝 Customize styling and branding
4. 🔧 Add more features (reviews, filters, search, etc.)
5. 🚀 Deploy to production

## Support

For more details, see:
- [Main README](./README.md)
- [Server README](./server/README.md)
- [Client README](./client/README.md)

Enjoy your Amazon Mock MERN application! 🎉
