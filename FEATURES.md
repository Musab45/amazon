# Amazon Mock - Feature Documentation

## 🔐 User Registration & Login

### Registration
- Navigate to `/register`
- Fill in required fields: First Name, Last Name, Email, Password
- Confirm password must match
- User account is created with JWT authentication
- Token is stored in localStorage for persistent login

### Login
- Navigate to `/login`
- Enter email and password
- Upon successful login:
  - JWT token is stored in localStorage
  - User data is persisted in localStorage
  - User is redirected to homepage
  - User greeting appears in header

### Test Credentials
```
Admin Account:
Email: admin@amazon.com
Password: admin123

Regular User:
Create a new account via registration page
```

### Features
- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Persistent login across sessions
- ✅ Sign out functionality
- ✅ Protected routes require authentication

---

## 🔍 Search Functionality

### Features
- **Real-time Search**: Search from the header search bar
- **Multi-field Search**: Searches across product title, description, and category
- **Case-insensitive**: Search queries are case-insensitive
- **Result Limit**: Returns up to 20 most relevant results

### How to Use
1. Enter search query in header search bar
2. Click search button or press Enter
3. Results display on dedicated search results page
4. Click "Add to Cart" on any product (requires login)

### Search by Category
- Use category navigation in header bottom
- Direct links to:
  - Electronics
  - Accessories
  - Storage

### API Endpoint
```
GET /api/products/search?q=query
```

Example:
```
/api/products/search?q=headphones
/api/products/search?q=wireless
/api/products/search?q=Electronics
```

---

## 👨‍💼 Admin Panel & Access Control

### Admin Features

#### Dashboard
- **Total Products Count**: Shows total number of products
- **Low Stock Alert**: Displays count of items with stock < 5
- **Low Stock List**: Table of products needing restock

#### Product Management
- **Add Products**: Create new products with:
  - Title, Description, Price, Original Price
  - Category (Electronics, Accessories, Storage, Other)
  - Stock Quantity
  - Image URL
  
- **Edit Products**: Modify existing product details
  
- **Delete Products**: Remove products from catalog
  
- **Product List**: View all products with quick edit/delete actions

### Accessing Admin Panel

1. **Login with Admin Account**
   ```
   Email: admin@amazon.com
   Password: admin123
   ```

2. **Navigate to Admin Panel**
   - Click "👨‍💼 Admin" button in header (only visible to admins)
   - Or direct URL: `/admin`

3. **Admin Badge**: "Admin" badge appears next to your name in header when logged in as admin

### Admin-Only Features

#### Product Creation
- Only admins can create new products
- Non-admin users attempting to create products get "Admin access required" error

#### Product Editing
- Only admins can modify product details
- Edit button visible in admin panel products list

#### Product Deletion
- Only admins can delete products
- Confirmation dialog prevents accidental deletion

#### Dashboard Statistics
- Only admins can view dashboard stats
- Real-time inventory monitoring

### Access Control Implementation

**Backend Protection**:
- All admin routes verify `isAdmin` flag in user document
- User ID passed in request headers for verification
- Admin endpoints return 403 Forbidden for non-admin users

**Frontend Protection**:
- Admin-only components render only if `user.isAdmin` is true
- Protected routes redirect to homepage if not admin
- Admin panel link only shows for admin users

### API Endpoints (Admin Only)

```
POST /api/products                    - Create product
PUT /api/products/:id                 - Update product
DELETE /api/products/:id              - Delete product
GET /api/products/stats/dashboard     - Get dashboard stats

GET /api/admin/users                  - Get all users
PUT /api/admin/users/:id/make-admin   - Make user admin
PUT /api/admin/users/:id/remove-admin - Remove admin access
DELETE /api/admin/users/:id           - Delete user
```

### Making a User Admin

**Via API**:
```bash
curl -X PUT http://localhost:5000/api/admin/users/{userId}/make-admin \
  -H "userid: {adminUserId}"
```

**Via Database** (Direct):
```javascript
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { isAdmin: true } }
)
```

---

## 🛒 Integration with Other Features

### Admin Creating Products
1. Log in as admin
2. Go to Admin Panel → Products
3. Fill product form
4. Click "Add Product"
5. Product appears in:
   - Homepage products list
   - Search results
   - Category filters

### Admin Inventory Management
1. Dashboard shows low stock items
2. Can quickly edit stock from product list
3. Real-time updates reflected across app

### Search & Admin Products
- Search results include all products created by admins
- Admins can search their own products
- Search works across all product fields

---

## 📱 User Experience Flow

### New User Journey
1. Register new account (`/register`)
2. Automatically logged in after registration
3. Browse products on homepage
4. Search for products using search bar
5. Add items to cart (requires login - already done)
6. View cart and checkout
7. View order history

### Admin Journey
1. Login as admin
2. Header shows "Admin" badge
3. Header shows "👨‍💼 Admin" button
4. Click Admin to access dashboard
5. View statistics and low stock alerts
6. Add, edit, or delete products as needed
7. Can still shop as regular user

---

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Stateless token-based auth
- **Protected Routes**: Admin routes require verification
- **User Isolation**: Users can only access their own orders and cart
- **Admin Verification**: Checked on both frontend and backend

---

## 🚀 Testing the Features

### Test Registration
```
1. Go to http://localhost:3000/register
2. Fill in form with test data
3. Click "Create Account"
4. Verify redirected to homepage
5. User greeting shows in header
```

### Test Admin Access
```
1. Login with admin@amazon.com / admin123
2. Verify "Admin" badge appears
3. Click "👨‍💼 Admin" button
4. View dashboard and manage products
5. Try to access /admin as regular user - redirected to home
```

### Test Search
```
1. Type "headphones" in search bar
2. Click search button
3. View results page with matching products
4. Try different search terms:
   - "wireless"
   - "Electronics"
   - "keyboard"
   - "USB"
```

### Test Access Control
```
1. Login as regular user
2. Verify no Admin button in header
3. Try direct URL /admin - redirected to home
4. Try to add product via API - get 403 error
5. Login as admin - now can access all features
```

---

## 🐛 Troubleshooting

### Search Not Working
- Ensure backend is running on port 5000
- Check MongoDB connection
- Verify product data exists (run seed)

### Admin Features Not Accessible
- Verify user has `isAdmin: true` in database
- Check user ID is passed in headers correctly
- Ensure JWT token is valid

### Can't Login After Creating Account
- Clear browser cache and localStorage
- Verify MongoDB has the user record
- Check password hashing worked correctly

### Products Not Showing in Admin Panel
- Run database seed: `npm run seed`
- Verify MongoDB connection string in .env
- Check product collection exists

---

## 📊 Database Schema Updates

### User Model
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  country: String,
  isAdmin: Boolean (default: false),  // NEW
  createdAt: Date
}
```

---

## 🔄 Future Enhancements

- [ ] User management interface in admin panel
- [ ] Product reviews and ratings system
- [ ] Inventory alerts and email notifications
- [ ] Order management for admins
- [ ] Sales analytics dashboard
- [ ] Product image upload
- [ ] Advanced search filters and sorting
- [ ] Two-factor authentication

