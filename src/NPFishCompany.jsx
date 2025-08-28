import React from "react";
import "./NPFishCompany.css";
import simg3 from "./assets/simg2.png";
import simg4 from "./assets/simg4.png"; 
import simg5 from "./assets/fimg5.png";
import simg6 from "./assets/simg.png";
import Header from "./Header";
import Footer from "./Footer";

const NPFishCompany = ({ onBack, user, onProfileClick }) => {
  return (
    <>
    <Header 
      onHomeClick={onBack}
      user={user}
      onProfileClick={onProfileClick}
      onSignInClick={() => {}} // Will need to be implemented if needed
      onOffersClick={() => {}} // Empty function since we're already on offers page
      onContactClick={() => {}} // Will need to be implemented if needed
      onShopClick={() => {}} // Will need to be implemented if needed
    />
    <div className="npfish-container">
      <h1 className="npfish-heading">
        Relish the real
        <br />
        <span className="npfish-subheading">deep sea treasures!</span>
      </h1>

      <div className="npfish-offer-box">
        <div className="npfish-price">₹299</div>
        <div className="npfish-store">STORE</div>
      </div>

      <div className="npfish-products">
        {/* Left Product */}
        <div className="npfish-card">
          <img
            src={simg3}
            alt="Sea Fish"
            className="npfish-img"  
          />
          <div className="npfish-title">Amberjack Skinless (500 gms)</div>
          <div className="npfish-price-row">
            <span className="npfish-old">₹350</span>
            ₹299
          </div>
          <div className="npfish-off-tag">₹51 OFF</div>
        </div>

        {/* Center Offer */}
        <div className="npfish-center-box">
          <div className="npfish-center-price">₹299</div>
          <div className="npfish-center-store">STORE</div>
        </div>

        {/* Right Product */}
        <div className="npfish-card">
          <img
            src={simg4}
            alt="Shrimp PDTO"
            className="npfish-img"
          />
          <div className="npfish-title">Seer Fish / Vanjaram / Nei Meen</div>
          <div className="npfish-price-row">
            <span className="npfish-old">₹330</span>
            ₹299
          </div>
          <div className="npfish-off-tag">₹31 OFF</div>
        </div>
      </div>

      <div className="npfish-footer-links">
        <a
          href="https://www.dailyfish.in"
          target="_blank"
          rel="noopener noreferrer"
        >
          🌐 www.NPfish.in
        </a>
        <a href="tel:9020022222">📞 90200 22222</a>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default NPFishCompany;
