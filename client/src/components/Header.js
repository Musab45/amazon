import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import './Header.css';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="header">
      <div className="header-top">
        <Link to="/" className="logo">
          <span className="amazon">amazon</span>
        </Link>
        <form onSubmit={handleSearch} className="search-bar">
          <input 
            type="text" 
            placeholder="Search Amazon" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">🔍</button>
        </form>
        <div className="header-links">
          {user ? (
            <>
              <div className="account">
                <p>Hello, {user.firstName}</p>
                {user.isAdmin && <p className="admin-badge">Admin</p>}
                <p className="logout-btn" onClick={logout}>Sign Out</p>
              </div>
            </>
          ) : (
            <Link to="/login" className="link">
              <p>Sign In</p>
            </Link>
          )}
          <Link to="/cart" className="link">
            <p>🛒 Cart</p>
          </Link>
          {user && (
            <Link to="/orders" className="link">
              <p>Orders</p>
            </Link>
          )}
          {user?.isAdmin && (
            <Link to="/admin" className="link admin-link">
              <p>👨‍💼 Admin</p>
            </Link>
          )}
        </div>
      </div>
      <div className="header-bottom">
        <Link to="/" className="link">All</Link>
        <Link to="/category/Electronics" className="link">Electronics</Link>
        <Link to="/category/Sports" className="link">Sports</Link>
        <Link to="/category/Home" className="link">Home</Link>
        <Link to="/category/Kitchen" className="link">Kitchen</Link>
        <Link to="/category/Home%20Office" className="link">Home Office</Link>
        <Link to="/category/Accessories" className="link">Accessories</Link>
        <Link to="/category/Storage" className="link">Storage</Link>
      </div>
    </header>
  );
};

export default Header;
