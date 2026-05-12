import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  fetchProducts, 
  getDashboardStats, 
  createProduct, 
  updateProduct, 
  deleteProduct
} from '../services/api';
import { AuthContext } from '../App';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    originalPrice: '',
    image: '',
    category: 'Electronics',
    stock: ''
  });
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.isAdmin) {
      navigate('/');
      return;
    }
    loadDashboard();
  }, [user]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const [productsRes, statsRes] = await Promise.all([
        fetchProducts(),
        getDashboardStats(user._id)
      ]);
      setProducts(productsRes.data);
      setStats(statsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, formData, user._id);
        alert('Product updated successfully!');
      } else {
        await createProduct(formData, user._id);
        alert('Product added successfully!');
      }
      setFormData({
        title: '',
        description: '',
        price: '',
        originalPrice: '',
        image: '',
        category: 'Electronics',
        stock: ''
      });
      setEditingProduct(null);
      loadDashboard();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      stock: product.stock
    });
    setActiveTab('products');
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id, user._id);
        alert('Product deleted successfully!');
        loadDashboard();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product');
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      description: '',
      price: '',
      originalPrice: '',
      image: '',
      category: 'Electronics',
      stock: ''
    });
  };

  if (loading) return <div className="loading">Loading admin panel...</div>;

  return (
    <div className="admin-panel">
      <div className="admin-sidebar">
        <h2>Admin Panel</h2>
        <nav className="admin-nav">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            📦 Products
          </button>
        </nav>
      </div>

      <div className="admin-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard-tab">
            <h1>Dashboard</h1>
            {stats && (
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Products</h3>
                  <p className="stat-value">{stats.totalProducts}</p>
                </div>
                <div className="stat-card alert">
                  <h3>Low Stock Items</h3>
                  <p className="stat-value">{stats.lowStockCount}</p>
                </div>
              </div>
            )}

            {stats?.lowStockProducts?.length > 0 && (
              <div className="low-stock-section">
                <h2>⚠️ Low Stock Products</h2>
                <div className="products-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Stock</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.lowStockProducts.map(product => (
                        <tr key={product._id}>
                          <td>{product.title}</td>
                          <td className="stock-alert">{product.stock}</td>
                          <td>${product.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="products-tab">
            <h1>{editingProduct ? 'Edit Product' : 'Add New Product'}</h1>
            
            <form onSubmit={handleAddProduct} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Title *</label>
                  <input 
                    type="text" 
                    name="title" 
                    value={formData.title}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <select 
                    name="category" 
                    value={formData.category}
                    onChange={handleFormChange}
                  >
                    <option>Electronics</option>
                    <option>Sports</option>
                    <option>Kitchen</option>
                    <option>Home Office</option>
                    <option>Home</option>
                    <option>Storage</option>
                    <option>Accessories</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea 
                  name="description" 
                  value={formData.description}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Price *</label>
                  <input 
                    type="number" 
                    name="price" 
                    step="0.01"
                    value={formData.price}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Original Price</label>
                  <input 
                    type="number" 
                    name="originalPrice" 
                    step="0.01"
                    value={formData.originalPrice}
                    onChange={handleFormChange}
                  />
                </div>
                <div className="form-group">
                  <label>Stock *</label>
                  <input 
                    type="number" 
                    name="stock" 
                    value={formData.stock}
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Image URL *</label>
                <input 
                  type="url"
                  name="image" 
                  value={formData.image}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
                {editingProduct && (
                  <button type="button" className="btn-secondary" onClick={handleCancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <hr />

            <h2>All Products</h2>
            <div className="products-list">
              {products.map(product => (
                <div key={product._id} className="product-item">
                  <img src={product.image} alt={product.title} />
                  <div className="product-details">
                    <h3>{product.title}</h3>
                    <p>{product.description.substring(0, 100)}...</p>
                    <div className="product-info-row">
                      <span className="price">${product.price}</span>
                      <span className={`stock ${product.stock < 5 ? 'low' : ''}`}>
                        Stock: {product.stock}
                      </span>
                    </div>
                  </div>
                  <div className="product-actions">
                    <button 
                      className="btn-edit" 
                      onClick={() => handleEditProduct(product)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDeleteProduct(product._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
