import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductsByCategory, addToCart } from '../services/api';
import ProductCard from '../components/ProductCard';
import { AuthContext } from '../App';
import './CategoryPage.css';

const CategoryPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const getProductsByCategory = async () => {
      try {
        setLoading(true);
        const { data } = await fetchProductsByCategory(category);
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    getProductsByCategory();
  }, [category]);

  const handleAddToCart = async (product) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await addToCart({
        userId: user._id,
        productId: product._id,
        quantity: 1
      });
      alert('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="category-page">
      <div className="category-header">
        <h1>{category}</h1>
        <p>{products.length} products found</p>
      </div>

      {products.length === 0 ? (
        <div className="no-products">
          <p>No products found in this category</p>
        </div>
      ) : (
        <div className="products-section">
          <div className="products-grid">
            {products.map(product => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
