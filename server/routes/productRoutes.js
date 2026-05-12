const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getDashboardStats
} = require('../controllers/productController');

// Literal routes first (exact matches)
router.get('/search', searchProducts);
router.get('/stats/dashboard', getDashboardStats);

// Then pattern routes (most specific to least specific)
router.get('/category/:category', getProductsByCategory);

// Generic routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Create, Update, Delete
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
