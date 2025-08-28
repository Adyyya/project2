import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import back from './assets/background.mp4';
import logo from './assets/logo.png';
import './App.css';
import Home from './Home.jsx';
import Login from './Login.jsx';
import Profile from './Profile.jsx';
import SeaFish from './SeaFish.jsx';
import FreshWaterFish from './FreshWaterFish.jsx';
import Crabs from './Crabs.jsx';
import Prawns from './Prawns.jsx';
import Fillets_Slices from './Fillets_Slices.jsx';
import Combos from './Combos.jsx';
import Todays_Deals from './Todays_Deals.jsx';
import Lobsters from './Lobsters.jsx';
import DryFish from './DryFish.jsx';
import Contact from './Contact.jsx';
import Shop from './Shop.jsx';
import NPFishCompany from './NPFishCompany.jsx';
import { CartProvider } from './context/CartContext';

function App() {
  const [user, setUser] = useState(null);
  const [showSplash, setShowSplash] = useState(true);

  const handleLoginSuccess = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (showSplash) {
    return (
      <div className="hero-container">
        <video autoPlay loop muted className="background-video">
          <source src={back} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="overlay">
          <div className="logo-title">
            <img src={logo} alt="Mind Matters Logo" className="logo" />
            <h1 className="title">NP Fish Company</h1>
          </div>
          <h2 className="subtitle">
            "Fresh From the <span className='highlight'>Ocean</span> to Your <span className='highlight'>Plate.</span>"
          </h2>
          <p className="desc">
            "Catch fresh, choose quality, and taste the sea with OceanBite."
          </p>
          <button className="get-started-btn" onClick={() => setShowSplash(false)}>
            Get Started <span className="arrow">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/profile" element={<Profile user={user} onLogout={handleLogout} />} />
        <Route path="/seafish" element={<SeaFish user={user} />} />
        <Route path="/freshwaterfish" element={<FreshWaterFish user={user} />} />
        <Route path="/crabs" element={<Crabs user={user} />} />
        <Route path="/prawns" element={<Prawns user={user} />} />
        <Route path="/fillets-slices" element={<Fillets_Slices user={user} />} />
        <Route path="/combos" element={<Combos user={user} />} />
        <Route path="/todays-deals" element={<Todays_Deals user={user} />} />
        <Route path="/lobsters" element={<Lobsters user={user} />} />
        <Route path="/dryfish" element={<DryFish user={user} />} />
        <Route path="/contact" element={<Contact user={user} />} />
        <Route path="/shop" element={<Shop user={user} />} />
        <Route path="/offers" element={<NPFishCompany user={user} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
