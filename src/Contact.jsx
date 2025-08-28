import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import "./Contact.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
function Contact({ onBack, user, onProfileClick }) {

  return (
    <div className="contact-app">
      {/* Header */}
      <Header onBack={onBack} user={user} onProfileClick={onProfileClick} />
      <header className="contact-header">Contact Us</header>

      <div className="contact-container">
        {/* Contact Details */}
        <div className="contact-card">
          <h3 className="contact-section-title">Contact Details</h3>

          <div className="contact-detail-item">
            <MapPin className="contact-icon" size={20} />
            <p>No 1, Sundarar Street, Velachery main road, Rajakilpakkam, Chennai 600 073</p>
          </div>

          <div className="contact-detail-item">
            <Phone className="contact-icon" size={20} />
            <p>+91 9047011110</p>
          </div>

          <div className="contact-detail-item">
            <Mail className="contact-icon" size={20} />
            <p>customersupport@freshma.in</p>
          </div>

          <div className="contact-detail-item">
            <Clock className="contact-icon" size={20} />
            <p>Monday - Sunday : 7:00 AM – 9:00 PM</p>
          </div>
        </div>

        {/* Contact Form & Map */}
        <div className="contact-card">
          <h3 className="contact-section-title">Contact Form</h3>
          <p style={{ color: "#555", marginBottom: "15px" }}>
            Whether you have questions or you would just like to say hello, contact us.
          </p>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" className="contact-input" required />
            <input type="email" placeholder="Email Address" className="contact-input" required />
            <input type="text" placeholder="Phone Number" className="contact-input" required />
            <textarea placeholder="Hi there, we would like to hear your words" className="contact-textarea"></textarea>
            <button type="submit" className="contact-button">
              SUBMIT
            </button>
          </form>

          <div className="contact-map">
            <h3 className="contact-section-title">Contact Location</h3>
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.548795377274!2d80.197034!3d13.0836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265de9ecdb8fb%3A0x1f9f81cf5c7d6c2d!2sRRK%20Fish%20Stall%20Annanagar!5e0!3m2!1sen!2sin!4v1692000000000!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: "8px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
