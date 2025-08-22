import React, { useState } from "react";
import { Home, ShoppingBag, Tag, Phone, User, LogIn, Search, ShoppingCart } from "lucide-react";
import logo from "./assets/logo.png";
import "./Header.css";

export default function Header({ onSignInClick, user, onProfileClick }) {
  const [query, setQuery] = useState("");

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
          <img src={logo} alt="NP Fish Company Logo" className="logo-img" />
          <div className="brand-title">NP Fish Company</div>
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
          <a href="#" className="header-link"><Home size={18} /> Home</a>
          <a href="#" className="header-link"><ShoppingBag size={18} /> Shop</a>
          <a href="#" className="header-link"><Tag size={18} /> Offers</a>
          <a href="#" className="header-link"><Phone size={18} /> Contact</a>
          
          {/* Profile / Sign-in */}
          {user ? (
            <span className="header-link profile-btn" onClick={onProfileClick}>
              <User size={18} /> {user}
            </span>
          ) : (
            <a href="#" className="header-link" onClick={onSignInClick}>
              <LogIn size={18} /> Sign In
            </a>
          )}

          {/* Cart */}
          <a href="#" className="header-link cart-link">
            <ShoppingCart size={20} />
            <span className="cart-badge">3</span>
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
