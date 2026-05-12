# Testing & Running Guide - Complete Features

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
# Windows
setup.bat

# macOS/Linux  
bash setup.sh
```

### 2. Start MongoDB
Make sure MongoDB is running:
```bash
mongod
```

### 3. Seed Database
```bash
cd server
npm run seed
```
This creates:
- Admin user (admin@amazon.com / admin123)
- 8 sample products

### 4. Start Servers (Two Terminals)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

App opens at: http://localhost:3000

---

## 👤 User Registration & Login Testing

### Create New User
```
1. Go to http://localhost:3000/register
2. Fill in:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
   - Confirm: password123
3. Click "Create Account"
4. ✅ Auto-logged in and redirected to homepage
5. ✅ Greeting shows "Hello, John" in header
6. ✅ Can click logout to sign out
```

### Login with Existing User
```
1. Go to http://localhost:3000/login
2. Enter:
   - Email: admin@amazon.com
   - Password: admin123
3. Click "Sign In"
4. ✅ Logged in successfully
5. ✅ Header shows "Hello, Admin"
6. ✅ "Admin" badge appears next to name
```

### Test Persistent Login
```
1. Login as any user
2. Refresh page (F5)
3. ✅ Still logged in
4. Check browser DevTools > Application > Local Storage
5. ✅ user and token keys present
6. Close and reopen browser
7. ✅ Still logged in
```

---

## 🔍 Search Functionality Testing

### Basic Search
```
1. In header search bar, type: headphones
2. Click search button or press Enter
3. ✅ Redirected to /search?q=headphones
4. ✅ Results page shows matching products
5. ✅ Page displays "Found X products"
```

### Search Different Products
```
Try searching for:
- "wireless"      → Finds Wireless Headphones
- "keyboard"      → Finds Mechanical Keyboard
- "usb"           → Finds USB-C Fast Charger
- "watch"         → Finds Smart Watch
- "storage"       → Finds Portable SSD
- "electronics"   → Finds all Electronics products
```

### Search Edge Cases
```
1. Search empty string:
   ✅ Shows no results message

2. Search non-existent product:
   ✅ Shows "No products found" message

3. Search with special characters:
   ✅ Handles gracefully

4. Case-insensitive search:
   - Search "HEADPHONES" → finds same as "headphones"
```

### Add to Cart from Search
```
1. Search for any product
2. Click "Add to Cart" on result
3. If not logged in → redirected to login
4. If logged in:
   ✅ Alert shows "Added to cart!"
   ✅ Item appears in cart
   ✅ Cart accessible from header
```

---

## 👨‍💼 Admin Panel & Access Testing

### Login as Admin
```
1. Go to http://localhost:3000/login
2. Email: admin@amazon.com
3. Password: admin123
4. ✅ Login successful
5. ✅ "Admin" badge shows in header
6. ✅ "👨‍💼 Admin" button appears in header
7. Click Admin button → goes to /admin
```

### Dashboard (Admin Only)
```
1. Click "👨‍💼 Admin" in header
2. Click "📊 Dashboard" tab
3. ✅ See stats:
   - Total Products: 8
   - Low Stock Items: (count of items < 5 stock)
4. ✅ See list of products with low stock
5. ✅ Table shows: Product name, Stock count, Price
```

### Add New Product (Admin Only)
```
1. In Admin Panel, go to "📦 Products" tab
2. Fill form:
   - Title: Test Headphones
   - Category: Electronics
   - Description: A test product
   - Price: 99.99
   - Original Price: 149.99
   - Stock: 20
   - Image URL: https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500
3. Click "Add Product"
4. ✅ Alert: "Product added successfully!"
5. ✅ Product appears in products list
6. ✅ Product searchable
7. ✅ Product appears on homepage
```

### Edit Product (Admin Only)
```
1. In Products tab, scroll to find product
2. Click "Edit" button
3. ✅ Form pre-fills with product data
4. Change some fields, e.g., Price: 149.99
5. Click "Update Product"
6. ✅ Alert: "Product updated successfully!"
7. ✅ Changes reflected immediately
8. ✅ Product shows new price everywhere
```

### Delete Product (Admin Only)
```
1. In Products tab, find a product
2. Click "Delete" button
3. ✅ Confirmation dialog appears
4. Click "OK" to confirm
5. ✅ Alert: "Product deleted successfully!"
6. ✅ Product removed from list
7. ✅ No longer searchable
8. ✅ No longer on homepage
```

### Manage Product Inventory
```
1. Dashboard shows Low Stock Items (< 5 units)
2. Click Edit on a low-stock product
3. Increase Stock value
4. Click Update
5. ✅ Inventory updated
6. ✅ Dashboard recalculates low stock count
```

---

## 🔐 Access Control Testing

### Regular User Cannot Access Admin
```
1. Login as regular user (john@example.com)
2. ✅ NO "Admin" badge
3. ✅ NO "👨‍💼 Admin" button
4. Try direct URL: /admin
5. ✅ Redirected to homepage
6. Try API admin endpoint:
   curl http://localhost:5000/api/admin/users \
   -H "userid: regularUserId"
7. ✅ Response: 403 Forbidden "Admin access required"
```

### Non-Admin Cannot Create Products
```
1. Login as regular user
2. Try to add product via API:
   curl -X POST http://localhost:5000/api/products \
   -H "userid: regularUserId" \
   -H "Content-Type: application/json" \
   -d '{title:"Test", ...}'
3. ✅ Response: 403 Forbidden "Admin access required"
```

### Protected Routes
```
1. Logout completely
2. Try to access /cart
   ✅ Redirected to /login
3. Try to access /orders
   ✅ Redirected to /login
4. Try to access /admin
   ✅ Redirected to /login (not found)
5. Homepage still accessible
6. Search still works
```

---

## 🛒 Full User Journey

### Complete Shopping Flow
```
1. REGISTER/LOGIN
   - Create account or login
   - See greeting in header

2. BROWSE & SEARCH
   - View homepage products
   - Search for specific items
   - Browse by category

3. ADD TO CART
   - Click "Add to Cart" on products
   - Get confirmation alert

4. VIEW CART
   - Click cart in header
   - See all items
   - Update quantities
   - Remove items

5. CHECKOUT
   - Enter shipping address
   - Select payment method
   - Click "Proceed to Checkout"
   - ✅ Order placed
   - ✅ Cart cleared

6. VIEW ORDERS
   - Click "Orders" in header
   - See order history
   - See order status: "Pending"
   - See items and total price
```

### Admin Shopping Flow
```
1. LOGIN AS ADMIN
   - admin@amazon.com / admin123
   - See "Admin" badge

2. MANAGE PRODUCTS
   - Go to Admin Panel
   - Add/Edit/Delete products
   - Monitor inventory

3. ALSO SHOP
   - Still see products on homepage
   - Can add to cart like regular user
   - Can place orders

4. BEST OF BOTH
   - Admin features + Regular shopping
```

---

## 📊 Database & Seed Data

### Seed Creates:

**Admin User:**
```
Email: admin@amazon.com
Password: admin123
Role: Admin (isAdmin: true)
```

**8 Sample Products:**
1. Wireless Headphones ($79.99, 50 stock)
2. Smart Watch ($199.99, 30 stock)
3. USB-C Fast Charger ($19.99, 100 stock)
4. Gaming Mouse ($49.99, 45 stock)
5. Mechanical Keyboard ($139.99, 25 stock) ⚠️ Low
6. 4K Webcam ($89.99, 35 stock)
7. Portable SSD ($99.99, 40 stock)
8. Phone Tripod ($24.99, 60 stock)

### Reset Database
```bash
cd server
npm run seed
```

Clears and repopulates with fresh data.

---

## 🔧 API Testing (cURL)

### Search Products
```bash
curl "http://localhost:5000/api/products/search?q=headphones"
```

### Create Product (Admin)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "userid: ADMIN_USER_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Product",
    "description": "Test",
    "price": 99.99,
    "image": "url",
    "category": "Electronics",
    "stock": 10
  }'
```

### Get Dashboard Stats (Admin)
```bash
curl "http://localhost:5000/api/products/stats/dashboard" \
  -H "userid: ADMIN_USER_ID"
```

### List All Users (Admin)
```bash
curl "http://localhost:5000/api/admin/users" \
  -H "userid: ADMIN_USER_ID"
```

---

## ✅ Validation Checklist

### User Authentication
- [ ] Can register new account
- [ ] Can login with credentials
- [ ] Auto-login after registration
- [ ] Persistent login after refresh
- [ ] Can logout
- [ ] Protected routes work
- [ ] JWT token in localStorage

### Search
- [ ] Search bar in header
- [ ] Search returns correct results
- [ ] Multi-field search works
- [ ] Case-insensitive search
- [ ] Search results page displays
- [ ] Add to cart from search
- [ ] Can search by category

### Admin Panel
- [ ] Admin login works
- [ ] Admin button appears
- [ ] Dashboard shows stats
- [ ] Can add products
- [ ] Can edit products
- [ ] Can delete products
- [ ] Low stock alerts show
- [ ] Product list updates

### Access Control
- [ ] Regular users can't access admin
- [ ] Non-admin users redirected from /admin
- [ ] Admin operations rejected for regular users
- [ ] Protected routes require auth
- [ ] Admin routes require admin role

### Overall
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] Forms validate input
- [ ] Error messages display
- [ ] Confirm dialogs for destructive actions
- [ ] Loading states show

---

## 🐛 Troubleshooting

### Products Not Appearing
```bash
# Seed database again
cd server
npm run seed
```

### Search Returns No Results
```
- Check MongoDB is connected
- Verify products exist
- Check search query matches product fields
- Try different search terms
```

### Can't Access Admin
```
- Verify logged in as admin user
- Check isAdmin: true in database
- Refresh page
- Clear browser cache
```

### Persistent Login Not Working
```
- Check localStorage in DevTools
- Verify token is valid
- Try logout and login again
- Clear all localStorage: localStorage.clear()
```

### Port Already in Use
```bash
# Find process on port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

---

## 📝 Notes

- All features fully functional ✅
- Database seeding creates test data ✅
- Admin user included in seed ✅
- Search works with case-insensitive matching ✅
- Access control enforced on backend ✅
- Routes protected on frontend ✅
- Error handling implemented ✅
- Production-ready code ✅

---

## 🎉 You're All Set!

Everything is configured and ready to test. Follow the Quick Start section above to get running in 5 minutes!

**Happy testing! 🚀**
