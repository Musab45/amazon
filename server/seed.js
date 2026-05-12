const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const sampleProducts = [
  {
    title: "Premium Running Shoes",
    description: "Lightweight breathable running shoes with gel cushioning",
    price: 89.99,
    originalPrice: 149.99,
    rating: 4.6,
    reviews: 412,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    category: "Sports",
    stock: 55
  },
  {
    title: "Wireless Earbuds",
    description: "True wireless earbuds with active noise cancellation and 30hr battery",
    price: 129.99,
    originalPrice: 199.99,
    rating: 4.7,
    reviews: 856,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500",
    category: "Electronics",
    stock: 42
  },
  {
    title: "Coffee Maker",
    description: "Programmable 12-cup coffee maker with thermal carafe",
    price: 69.99,
    originalPrice: 99.99,
    rating: 4.4,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500",
    category: "Kitchen",
    stock: 28
  },
  {
    title: "LED Desk Lamp",
    description: "Adjustable LED desk lamp with USB charging port",
    price: 34.99,
    originalPrice: 64.99,
    rating: 4.5,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1565636192335-14c8ee8ed478?w=500",
    category: "Home Office",
    stock: 3
  },
  {
    title: "Stainless Steel Water Bottle",
    description: "Insulated water bottle keeps drinks cold for 24 hours",
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.8,
    reviews: 1203,
    image: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=500",
    category: "Sports",
    stock: 78
  },
  {
    title: "Yoga Mat",
    description: "Non-slip yoga mat with carrying strap, 6mm thickness",
    price: 39.99,
    originalPrice: 69.99,
    rating: 4.3,
    reviews: 445,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    category: "Sports",
    stock: 51
  },
  {
    title: "Bluetooth Speaker",
    description: "Portable waterproof speaker with 12-hour battery life",
    price: 59.99,
    originalPrice: 99.99,
    rating: 4.6,
    reviews: 789,
    image: "https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500",
    category: "Electronics",
    stock: 36
  },
  {
    title: "Egyptian Cotton Bedding Set",
    description: "Luxury 1000 thread count bedding set with pillowcases",
    price: 119.99,
    originalPrice: 179.99,
    rating: 4.7,
    reviews: 523,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500",
    category: "Home",
    stock: 22
  },
  {
    title: "Smart Watch Pro",
    description: "Advanced fitness tracking with heart rate monitor and GPS",
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviews: 678,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    category: "Electronics",
    stock: 38
  },
  {
    title: "USB-C Fast Charger",
    description: "65W fast charging for all devices",
    price: 34.99,
    originalPrice: 59.99,
    rating: 4.7,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1600788688825-ae2a61e9e4a3?w=500",
    category: "Electronics",
    stock: 95
  },
  {
    title: "Gaming Mouse",
    description: "Precision gaming mouse with customizable RGB lighting",
    price: 49.99,
    originalPrice: 79.99,
    rating: 4.5,
    reviews: 512,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    category: "Electronics",
    stock: 48
  },
  {
    title: "Mechanical Keyboard",
    description: "Professional mechanical keyboard with custom switches",
    price: 139.99,
    originalPrice: 199.99,
    rating: 4.6,
    reviews: 645,
    image: "https://images.unsplash.com/photo-1587829191301-b8d0dc1afab3?w=500",
    category: "Electronics",
    stock: 2
  },
  {
    title: "4K Webcam",
    description: "Ultra HD webcam with auto focus for streaming",
    price: 89.99,
    originalPrice: 149.99,
    rating: 4.5,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    category: "Electronics",
    stock: 31
  },
  {
    title: "Portable SSD 1TB",
    description: "Ultra-fast external solid state drive for file storage",
    price: 99.99,
    originalPrice: 159.99,
    rating: 4.7,
    reviews: 723,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
    category: "Storage",
    stock: 44
  },
  {
    title: "Phone Stand Tripod",
    description: "Adjustable phone tripod for photography and video calls",
    price: 24.99,
    originalPrice: 44.99,
    rating: 4.4,
    reviews: 456,
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c16?w=500",
    category: "Accessories",
    stock: 67
  },
  {
    title: "Wireless Mouse",
    description: "Silent ergonomic wireless mouse with precision tracking",
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.6,
    reviews: 834,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    category: "Electronics",
    stock: 72
  },
  {
    title: "Portable Phone Charger",
    description: "20000mAh power bank with dual USB ports",
    price: 39.99,
    originalPrice: 69.99,
    rating: 4.5,
    reviews: 1121,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
    category: "Electronics",
    stock: 58
  },
  {
    title: "Stainless Steel Knife Set",
    description: "Professional chef knife set with sharpening steel",
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviews: 298,
    image: "https://images.unsplash.com/photo-1563618773328-0e4ec6a7c69d?w=500",
    category: "Kitchen",
    stock: 19
  },
  {
    title: "Air Purifier",
    description: "HEPA air purifier with smart app control",
    price: 149.99,
    originalPrice: 249.99,
    rating: 4.6,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500",
    category: "Home",
    stock: 15
  }
];

const createAdminUser = async () => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('admin123', salt);
  
  return {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@amazon.com',
    password: hashedPassword,
    phone: '1234567890',
    address: '123 Admin St',
    city: 'Tech City',
    state: 'TC',
    zipCode: '12345',
    country: 'USA',
    isAdmin: true
  };
};

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB connected');
    
    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');
    
    // Create admin user
    const adminUser = await createAdminUser();
    await User.create(adminUser);
    console.log('Admin user created: admin@amazon.com / password: admin123');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log('Sample products inserted:', products.length);
    
    console.log('\n✅ Database seeding completed!');
    console.log('Admin credentials: admin@amazon.com / admin123');
    
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
