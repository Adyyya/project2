import { useState } from 'react';
import back from './assets/background.mp4';
import logo from './assets/logo.png';
import './App.css';
import Home from './Home.jsx';
import Login from './Login.jsx';
import Profile from './Profile.jsx';
import SeaFish from './SeaFish.jsx';
import FreshWaterFish from './freshwaterfish.jsx';
import Crabs from './Crabs.jsx';
import Prawns from './Prawns.jsx';
import Fillets_Slices from './Fillets_Slices.jsx';
import Combos from './Combos.jsx';
import Todays_Deals from './Todays_Deals.jsx';
import Lobsters from './Lobsters.jsx';
import DryFish from './DryFish.jsx';

function App() {
  const [page, setPage] = useState('splash');
  const [user, setUser] = useState(null);

  const handleCategoryClick = (categoryLabel) => {
    // Map category labels to page names
    const categoryPages = {
      'SEA FISH': 'seafish',
      'FRESHWATER FISH': 'freshwaterfish',
      'CRABS': 'crabs',
      'PRAWNS': 'prawns',
      'FILLETS & SLICES': 'fillets_slices',
      'COMBOS': 'combos',
      'TODAY DEALS': 'todays_deals',
      'LOBSTERS': 'lobsters',
      'DRY FISH': 'dryfish',
    };
    
    setPage(categoryPages[categoryLabel] || 'home');
  };

  if (page === 'splash') {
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
          <button className="get-started-btn" onClick={() => setPage('home')}>
            Get Started <span className="arrow">→</span>
          </button>
        </div>
      </div>
    );
  }
  
  if (page === 'login') {
    return <Login onLoginSuccess={(username) => { setUser(username); setPage('home'); }} />;
  }
  
  if (page === 'home') {
    return (
      <Home 
        onSignInClick={() => setPage('login')} 
        user={user} 
        onProfileClick={() => setPage('profile')}
        onCategoryClick={handleCategoryClick}
      />
    );
  }
  
  if (page === 'profile') {
    return <Profile user={user} onLogout={() => { setUser(null); setPage('login'); }} onBack={() => setPage('home')} />;
  }

  // Category pages
  if (page === 'seafish') {
    return <SeaFish onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'freshwaterfish') {
    return <FreshWaterFish onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'crabs') {
    return <Crabs onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'prawns') {
    return <Prawns onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'fillets_slices') {
    return <Fillets_Slices onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'combos') {
    return <Combos onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'todays_deals') {
    return <Todays_Deals onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'lobsters') {
    return <Lobsters onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }
  if (page === 'dryfish') {
    return <DryFish onBack={() => setPage('home')} user={user} onProfileClick={() => setPage('profile')} />;
  }

  return null;
}

export default App;