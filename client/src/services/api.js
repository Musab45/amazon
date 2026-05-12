import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Add user ID to headers for admin operations
const getAdminHeaders = (userId) => {
  return { headers: { userid: userId } };
};

// Product API calls
export const fetchProducts = () => API.get('/products');
export const fetchProductById = (id) => API.get(`/products/${id}`);
export const fetchProductsByCategory = (category) => API.get(`/products/category/${category}`);
export const searchProducts = (query) => API.get(`/products/search?q=${query}`);
export const getDashboardStats = (userId) => API.get('/products/stats/dashboard', getAdminHeaders(userId));
export const createProduct = (data, userId) => API.post('/products', data, getAdminHeaders(userId));
export const updateProduct = (id, data, userId) => API.put(`/products/${id}`, data, getAdminHeaders(userId));
export const deleteProduct = (id, userId) => API.delete(`/products/${id}`, getAdminHeaders(userId));

// User API calls
export const registerUser = (data) => API.post('/users/register', data);
export const loginUser = (data) => API.post('/users/login', data);
export const getUserById = (id) => API.get(`/users/${id}`);
export const updateUserProfile = (id, data) => API.put(`/users/${id}`, data);

// Admin API calls
export const getAllUsers = (userId) => API.get('/admin/users', getAdminHeaders(userId));
export const makeUserAdmin = (id, userId) => API.put(`/admin/users/${id}/make-admin`, {}, getAdminHeaders(userId));
export const removeUserAdmin = (id, userId) => API.put(`/admin/users/${id}/remove-admin`, {}, getAdminHeaders(userId));
export const deleteUser = (id, userId) => API.delete(`/admin/users/${id}`, getAdminHeaders(userId));

// Cart API calls
export const getCart = (userId) => API.get(`/cart/${userId}`);
export const addToCart = (data) => API.post('/cart', data);
export const updateCartItem = (id, data) => API.put(`/cart/${id}`, data);
export const removeFromCart = (id) => API.delete(`/cart/${id}`);
export const clearCart = (userId) => API.delete(`/cart/clear/${userId}`);

// Order API calls
export const getUserOrders = (userId) => API.get(`/orders/user/${userId}`);
export const createOrder = (data) => API.post('/orders', data);
export const getOrderById = (id) => API.get(`/orders/${id}`);
export const updateOrderStatus = (id, data) => API.put(`/orders/${id}/status`, data);
export const cancelOrder = (id) => API.put(`/orders/${id}/cancel`);

export default API;
