import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import banner4 from './assets/banner4.jpg';
import banner3 from './assets/banner2.jpg';
import img1 from './assets/img1.jpg';
import img2 from './assets/img2.jpg';
import img3 from './assets/img3.jpg';
import img4 from './assets/img4.jpg';
import img5 from './assets/img5.jpg';
import img8 from './assets/img8.jpg';
import seafish from './assets/seafish.jpg';
import freshwaterfish from './assets/freshwaterfish.jpg';
import crabs from './assets/crabs.jpg';
import prawns from './assets/prawns.jpg';
import lobsters from './assets/lobsters.jpg';
import dryfish from './assets/dryfish.jpg';
import combos from './assets/combos.jpg';
import filletsandslices from './assets/fillets&slices.jpg'; // renamed file (avoid & issues)
import Header from './Header';
import Footer from './Footer';
import { useState, useEffect } from 'react';

const categories = [
  { label: 'SEA FISH', img: seafish },
  { label: 'FRESHWATER FISH', img: freshwaterfish },
  { label: 'CRABS', img: crabs },
  { label: 'PRAWNS', img: prawns },
  { label: 'FILLETS & SLICES', img: filletsandslices },
  { label: 'COMBOS', img: combos },
  { label: 'TODAY DEALS', img: img8 },
  { label: 'LOBSTERS', img: lobsters },
  { label: 'DRY FISH', img: dryfish },
];

function Home({ user }) {
  const navigate = useNavigate();
  const categoryMenuRef = React.useRef(null);
  const banners = [banner4, banner3];
  const [currentBanner, setCurrentBanner] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 3500);
    return () => clearTimeout(timer);
  }, [currentBanner, banners.length]);

  const handleCategoryClick = (categoryLabel) => {
    // Map category labels to route paths
    const categoryRoutes = {
      'SEA FISH': '/seafish',
      'FRESHWATER FISH': '/freshwaterfish',
      'CRABS': '/crabs',
      'PRAWNS': '/prawns',
      'FILLETS & SLICES': '/fillets-slices',
      'COMBOS': '/combos',
      'TODAY DEALS': '/todays-deals',
      'LOBSTERS': '/lobsters',
      'DRY FISH': '/dryfish',
    };
    
    navigate(categoryRoutes[categoryLabel] || '/');
  };

  const uniqueWays = [
    { icon: '🍣', title: 'Freshly cut', desc: 'After your order' },
    { icon: '🎣', title: 'Hook Catch', desc: 'Fish' },
    { icon: '🛡️', title: 'Safe & healthy', desc: 'Chemical free fish' },
    { icon: '📍', title: 'Daily catch', desc: 'Locally sourced' },
  ];

  const slideCategoryMenu = (direction) => {
    const menu = categoryMenuRef.current;
    if (menu) {
      const scrollAmount = 300;
      menu.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="main">
      {/* Top Bar */}
      {/* <div className="top-bar">
        <span>
          Download Our App: <span role="img" aria-label="android">🤖</span>
        </span>
        <span>Support</span>
        <span>Offers</span>
        <span>Store Locator</span>
        <span>Order Tracking</span>
        <span style={{ float: 'right' }}>
          📞 9047011110 | 🚚 120 Minutes Delivery
        </span>
      </div> */}
      
      {/* Header with user */}
      <Header user={user} />
      
      {/* Category Menu  if want you can add the this */}
      {/* <div className="category-menu-wrapper">
        <button
          className="category-slider-btn left"
          onClick={() => slideCategoryMenu('left')}
        >
          &lt;
        </button>

        <nav className="category-menu" ref={categoryMenuRef}>
          {categories.map((cat, idx) => (
            <div className="category-item" key={idx}>
              <img src={cat.img} alt={cat.label} className="category-img" />
              <span>{cat.label}</span>
            </div>
          ))}
        </nav>

        <button
          className="category-slider-btn right"
          onClick={() => slideCategoryMenu('right')}
        >
          &gt;
        </button>
      </div> */}

      {/* Hero Section (Image Slider) */}
      <section className="hero-slider-section">
        <div className="hero-slider-wrapper">
          {banners.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Banner ${idx + 1}`}
              className="hero-slider-img"
              style={{
                opacity: currentBanner === idx ? 1 : 0,
                zIndex: currentBanner === idx ? 2 : 1,
                transition: 'opacity 1s cubic-bezier(0.4,0,0.2,1)',
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          ))}
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="shop-category">
        <h2 style={{color:'#62ff6aff',fontWeight:600,marginBottom:'32px',fontSize:'2rem',letterSpacing:'1px'}}>SHOP BY CATEGORY</h2>
        <div className="shop-category-list">
          {categories.map((cat, idx) => (
            <div 
              className="shop-category-card" 
              key={idx}
              onClick={() => handleCategoryClick(cat.label)}
              style={{ cursor: 'pointer' }}
            >
              <img src={cat.img} alt={cat.label} />
              <div className="shop-category-label">{cat.label}</div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-banner-content">
          <img src={img1} alt="Fresh Fish" className="hero-banner-img" />
          <div className="hero-banner-text">
            <h1>Freshly cut after your order!</h1>
            <h3>HOOK CATCH FISH</h3>
          </div>
        </div>
      </section>

      {/* NP Fish Unique Way */}
      <section className="unique-way">
        <h2 className="Header1">NP Fish Unique Way</h2>
        <div className="unique-way-list">
          {uniqueWays.map((way, idx) => (
            <div className="unique-way-card" key={idx}>
              <div className="unique-way-icon">{way.icon}</div>
              <div className="unique-way-title">{way.title}</div>
              <div className="unique-way-desc">{way.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-list">
          {[img2, img3, img4].map((product, idx) => (
            <div className="product-card" key={idx}>
              <img src={product} alt="Fish Product" />+
              
              <h3>Premium Fish {idx + 1}</h3>
              <p>₹{299 + idx * 50}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-section">
        <div className="about-content-wrapper">
          <div className="about-img-frame">
            <center><img src={img5} alt="NP Fish Company" className="about-img" style={{display:'flex',alignContent:'center'}}/></center>
          </div>
          <center><div className="about-info">
            <h2 className="about-title">About NP Fish Company</h2>
            <p className="about-desc" style={{textAlign:'center',fontFamily :'"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',fontSize:'1.1rem',color:'#333'}}>
              NP Fish Company is dedicated to delivering the freshest, highest quality seafood directly from the ocean to your plate. Our commitment to excellence means every fish is carefully selected, freshly cut after your order, and delivered with care. We source locally and ensure our products are chemical-free, safe, and healthy for your family. With a wide variety of sea fish, freshwater fish, crabs, prawns, fillets, combos, and more, we make it easy for you to enjoy premium seafood at the best prices. Experience the difference with NP Fish Company—where freshness and quality come first!
            </p>
            <ul className="about-list">
              <li>Freshly cut after your order</li>
              <li>Locally sourced daily catch</li>
              <li>Safe & chemical-free seafood</li>
              <li>Fast delivery and excellent service</li>
              <li>Wide variety for every taste</li>
            </ul>
          </div></center>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="reviews">
        <h2>What Our Customers Say</h2>
        <div className="reviews-list">
          <div className="review-card">
            ⭐⭐⭐⭐⭐
            <p>"Freshest fish I've ever had, delivery on time!"</p>
            <span>- Rajesh</span>
          </div>
          <div className="review-card">
            ⭐⭐⭐⭐⭐
            <p>"Very tasty and clean cuts. Highly recommended."</p>
            <span>- Priya</span>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>Stay Updated</h2>
        <p>Get the latest offers and fresh catch updates.</p>
        <form>
          <input type="email" placeholder="Enter your email" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* How to Order Section */}
      <section className="how-to-order">
        <h2>How to Order</h2>
        <div style={{display:'flex',justifyContent:'center',gap:'32px',flexWrap:'wrap',marginTop:'24px'}}>
          <div style={{background:'#e0f7fa',borderRadius:'12px',padding:'24px',width:'220px'}}>
            <span style={{fontSize:'2rem'}}>📱</span>
            <h4 style={{color:'#0077b6'}}>Step 1</h4>
            <p style={{color:'#0077b6'}}>Visit our website</p>
          </div>
          <div style={{background:'#e0f7fa',borderRadius:'12px',padding:'24px',width:'220px'}}>
            <span style={{fontSize:'2rem'}}>🛒</span>
            <h4 style={{color:'#0077b6'}}>Step 2</h4>
            <p style={{color:'#0077b6'}}>Select your favorite fish and seafood</p>
          </div>
          <div style={{background:'#e0f7fa',borderRadius:'12px',padding:'24px',width:'220px'}}>
            <span style={{fontSize:'2rem'}}>💳</span>
            <h4 style={{color:'#0077b6'}}>Step 3</h4>
            <p style={{color:'#0077b6'}}>Place your order and pay securely</p>
          </div>
          <div style={{background:'#e0f7fa',borderRadius:'12px',padding:'24px',width:'220px'}}>
            <span style={{fontSize:'2rem'}}>🚚</span>
            <h4 style={{color:'#0077b6'}}>Step 4</h4>
            <p style={{color:'#0077b6'}}>Get delivery in 180 minutes</p>
          </div>
        </div>
      </section>

      {/* Service Locations Section */}
      <section className="service-locations">
        <h2>Our Service Locations</h2>
        <p style={{maxWidth:'700px',margin:'16px auto',fontSize:'1.1rem',color:'#333'}}>
          कराड, इस्लामपूर, विटा, पलूस, वरणा-कोडोली, सातारा, सांगोला, उरगांव, कोल्हापूर, रंकाळा, कोल्हापूर, रेठारे
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default Home;