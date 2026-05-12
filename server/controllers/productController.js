const Product = require('../models/Product');
const User = require('../models/User');

// Middleware to verify admin
const verifyAdmin = async (userId) => {
  if (!userId) return false;
  const user = await User.findById(userId);
  return user && user.isAdmin;
};

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: { $regex: req.params.category, $options: 'i' } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create product (admin only)
exports.createProduct = async (req, res) => {
  try {
    const isAdmin = await verifyAdmin(req.headers.userid);
    if (!isAdmin) return res.status(403).json({ message: 'Admin access required' });

    const { title, description, price, originalPrice, image, category, stock } = req.body;
    const product = new Product({ title, description, price, originalPrice, image, category, stock });
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update product (admin only)
exports.updateProduct = async (req, res) => {
  try {
    const isAdmin = await verifyAdmin(req.headers.userid);
    if (!isAdmin) return res.status(403).json({ message: 'Admin access required' });

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    Object.assign(product, req.body);
    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete product (admin only)
exports.deleteProduct = async (req, res) => {
  try {
    const isAdmin = await verifyAdmin(req.headers.userid);
    if (!isAdmin) return res.status(403).json({ message: 'Admin access required' });

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search products
exports.searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);
    
    const products = await Product.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } }
      ]
    }).limit(20);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get dashboard stats (admin only)
exports.getDashboardStats = async (req, res) => {
  try {
    const isAdmin = await verifyAdmin(req.headers.userid);
    if (!isAdmin) return res.status(403).json({ message: 'Admin access required' });

    const totalProducts = await Product.countDocuments();
    const lowStockProducts = await Product.find({ stock: { $lt: 5 } });
    
    res.json({
      totalProducts,
      lowStockCount: lowStockProducts.length,
      lowStockProducts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
