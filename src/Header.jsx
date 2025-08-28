import React, { useState } from "react"; 
import { useCart } from "./context/CartContext"; // Import the useCart hook
import { Link } from "react-router-dom";
import { Home, ShoppingBag, Tag, Phone, User, LogIn, Search, ShoppingCart } from "lucide-react";
import logo from "./assets/logo.png";
import "./Header.css";

export default function Header({ user }) {
  const [query, setQuery] = useState("");
  const { state } = useCart(); // Access the cart state
  const count = state.items.reduce((s, i) => s + (i.qty || 0), 0); // Calculate total items in cart

  const products = [
    "Fresh Salmon",
    "Tuna Fish",
    "Crab",
    "Lobster",
    "Shrimp",
    "Catfish",
    "Pomfret",
    "King Fish",
    "Rohu",
    "Tilapia",
  ];

  const filteredProducts = products.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="header-container">
      <header className="main-header">
        {/* Logo + Brand */}
        <div className="header-left">
          <Link to="/" className="logo-link">
            <img src={logo} alt="NP Fish Company Logo" className="logo-img" />
            <div className="brand-title">NP Fish Company</div>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            className="search-input"
            type="text"
            placeholder="Search fresh seafood..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="search-btn">
            <Search size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          <Link to="/" className="header-link"><Home size={18} /> Home</Link>
          <Link to="/shop" className="header-link"><ShoppingBag size={18} /> Shop</Link>
          <Link to="/offers" className="header-link"><Tag size={18} /> Offers</Link>
          <Link to="/contact" className="header-link"><Phone size={18} /> Contact</Link>
          
          {/* Profile / Sign-in */}
          {user ? (
            <Link to="/profile" className="header-link profile-btn">
              <User size={18} /> {user}
            </Link>
          ) : (
            <Link to="/login" className="header-link">
              <LogIn size={18} /> Sign In
            </Link>
          )}

          {/* Cart */}
          <a href="#" className="header-link cart-link">
            <ShoppingCart size={20} />
            <span className="cart-badge">0</span>
          </a>
        </nav>
      </header>

      {/* Search Results */}
      {query && (
        <div className="search-results">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item, index) => (
              <p key={index}>{item}</p>
            ))
          ) : (
            <p className="no-results">No products found</p>
          )}
        </div>
      )}
    </div>
  );
}
