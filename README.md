# Amazon Mock - MERN Stack

A full-stack e-commerce application built with MERN (MongoDB, Express, React, Node.js) that mimics core Amazon functionality.

## ✨ Features

- 🛍️ **Product Catalog** - Browse products with ratings and reviews
- 👤 **User Authentication** - Register and login with JWT
- 🔍 **Advanced Search** - Search products by title, description, or category
- 🛒 **Shopping Cart** - Add/remove products, update quantities
- 💳 **Checkout** - Complete orders with shipping and payment info
- 📦 **Order Management** - View order history and status
- 👨‍💼 **Admin Panel** - Manage products, inventory, and dashboard stats
- 🔐 **Access Control** - Role-based access for admins
- 📱 **Responsive Design** - Works on desktop and mobile
- 🔒 **Secure Authentication** - Password hashing and JWT tokens

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
amazon/
├── server/                 # Backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── controllers/       # Business logic
│   ├── server.js          # Entry point
│   ├── seed.js            # Database seeding
│   └── package.json
├── client/                 # Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API calls
│   │   ├── App.js         # Main app
│   │   └── index.js       # Entry point
│   ├── public/            # Static files
│   └── package.json
├── README.md              # This file
├── FEATURES.md            # Feature documentation
├── QUICKSTART.md          # Quick start guide
└── .gitignore
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Quick Setup

**Windows:**
```bash
setup.bat
```

**macOS/Linux:**
```bash
bash setup.sh
```

### Manual Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with:
```env
MONGODB_URI=mongodb://localhost:27017/amazon-mock
PORT=5000
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Seed the database with sample data and admin user:
```bash
npm run seed
```

5. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The server will run on `http://localhost:5000`

### Manual Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Quick Start

Once installed, run both servers in separate terminals:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm start
```

Then visit http://localhost:3000

## 🔑 Default Credentials

After running `npm run seed`, use:

**Admin Account:**
- Email: `admin@amazon.com`
- Password: `admin123`

**Regular User:**
- Create via registration page

## 🚀 Using the Application

### User Registration & Login
1. Click "Sign In" in header
2. Click "Create an account" link
3. Fill in your information
4. You're automatically logged in after registration

### Browsing Products
1. Homepage shows all featured products
2. Use category links to filter products
3. Use search bar to find specific products
4. Click product card to view details (coming soon)

### Shopping
1. Click "Add to Cart" on any product (requires login)
2. Go to cart via header
3. Update quantities or remove items
4. Enter shipping address and select payment method
5. Click "Proceed to Checkout"

### Orders
1. Click "Orders" in header
2. View all your past orders
3. See order status and tracking information

### Admin Features (Admin Only)
1. Login as `admin@amazon.com`
2. Click "👨‍💼 Admin" button in header
3. **Dashboard**: View product stats and low stock items
4. **Products**: 
   - Add new products
   - Edit existing products
   - Delete products
   - Monitor inventory

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Filter by category
- `GET /api/products/search?q=query` - Search products
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)
- `GET /api/products/stats/dashboard` - Dashboard stats (admin)

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart/clear/:userId` - Clear entire cart

### Orders
- `GET /api/orders/user/:userId` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status
- `PUT /api/orders/:id/cancel` - Cancel order

### Admin (Admin Only)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/make-admin` - Make user admin
- `PUT /api/admin/users/:id/remove-admin` - Remove admin access
- `DELETE /api/admin/users/:id` - Delete user

## Sample Data

After running `npm run seed`, database includes:

**8 Sample Products:**
- Wireless Headphones
- Smart Watch
- USB-C Fast Charger
- Gaming Mouse
- Mechanical Keyboard
- 4K Webcam
- Portable SSD
- Phone Tripod

**Admin User:**
- Email: admin@amazon.com
- Password: admin123

## 📚 Documentation

- [Quick Start Guide](./QUICKSTART.md)
- [Feature Documentation](./FEATURES.md)
- [Server README](./server/README.md)
- [Client README](./client/README.md)

## 🔒 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Role-based access control
- ✅ Protected admin routes
- ✅ Secure API endpoints
- ✅ User data isolation

## 🌟 Key Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Product catalog |
| Search | `/search?q=query` | Search results |
| Login | `/login` | User login |
| Register | `/register` | User registration |
| Cart | `/cart` | Shopping cart |
| Orders | `/orders` | Order history |
| Admin | `/admin` | Admin panel (admin only) |

## 🔄 Workflow

```
User Registration/Login
         ↓
    Browse Products
         ↓
    Search/Filter
         ↓
    Add to Cart
         ↓
    Checkout
         ↓
    Place Order
         ↓
    View Orders
```

## 🚀 Development

### Running Tests

Product search:
```bash
curl http://localhost:5000/api/products/search?q=headphones
```

User registration:
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 📝 Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb://localhost:27017/amazon-mock
PORT=5000
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Client
- API proxy configured in package.json
- Base URL: http://localhost:5000/api

## 🐛 Troubleshooting

See [QUICKSTART.md](./QUICKSTART.md#troubleshooting) for common issues and solutions.

## 🔮 Future Features

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Payment gateway integration
- [ ] Advanced filtering and sorting
- [ ] Product recommendations
- [ ] User reviews management (admin)
- [ ] Email notifications
- [ ] Two-factor authentication

## 📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📞 Support

For issues and questions, please open an issue on GitHub or check the documentation files.

---

**Made with ❤️ using MERN Stack**

