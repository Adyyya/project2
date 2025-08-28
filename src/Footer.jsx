import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-grid">
        {/* About Us */}
        <div className="footer-col">
          <h3>About Us</h3>
          <p>NP Fish Company delivers good quality and fresh fishes.</p>
          <p>Although we love eating fish, it is one thing to sit back in a restaurant and order; but it is a laborious task when you need to prepare the same at home. NP Fish Company delivers good quality and fresh fishes. Do visit our shop. We daily get fresh fishes from sea to the store.</p>
          <div className="footer-social">
            <a href="#"><i className="fa fa-facebook" /></a>
            <a href="#"><i className="fa fa-instagram" /></a>
            <a href="#"><i className="fa fa-youtube" /></a>
            <a href="#"><i className="fa fa-twitter" /></a>
          </div>
        </div>
        {/* Important Links */}
        <div className="footer-col">
          <h3>Important Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/offers">Offers</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
        {/* More Pages */}
        <div className="footer-col">
          <h3>More Pages</h3>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms and Conditions</a></li>
            <li><a href="#">Refund/Cancellation Policy</a></li>
          </ul>
        </div>
        {/* Contact Us */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <ul className="footer-contact">
            <li><span className="footer-icon">📍</span> No 1, Sundarar street, Velachery main road, Rajakilpakkam, Chennai 600 073</li>
            <li><span className="footer-icon">📞</span> +919047011110</li>
            <li><span className="footer-icon">✉️</span> customersupport@npfishcompany.com</li>
            <li><span className="footer-icon">⏰</span> Monday - Sunday : 7:00 AM – 9:00 PM</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
