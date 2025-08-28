import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <div className="profile-full-bg">
      <button className="profile-back-btn" onClick={() => navigate('/')} aria-label="Back to Home">
        <span className="profile-back-arrow">&lt;</span>
      </button>
      <div className="profile-menu-card">
        <div className="profile-menu-avatar">
          <svg width="72" height="72" viewBox="0 极 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="#fff"/>
            <path d="M4 20c0-3.333 2.667-6 8-6s8 2.667 8 6" fill="#fff"/>
          </svg>
        </div>
        <div className="profile-menu-welcome">Welcome, <span>{user}</span></div>
        <div className="profile-menu-list">
          <div className="profile-menu-item"><span className="profile-menu-icon">ℹ️</span> Dashboard</div>
          <div className="profile-menu-item"><span className="profile-menu-icon">📝</span> New Translation</div>
          <div className="profile-menu-item"><span className="profile-menu-icon">📁</span> My Projects</div>
          <div className="profile-menu-item"><span className="profile-menu-icon">👥</span> My Translators</div>
          <div className="profile-menu-item"><span className="profile-menu-icon">💳</span> Billing & Payment</div>
          <div className="profile-menu-item"><span className="profile-menu-icon">⚙️</span> Settings</div>
        </div>
        <div className="profile-menu-divider"></div>
        <button className="profile-menu-logout" onClick={onLogout}><span className="profile-menu-icon">↩️</span> Log Out</button>
      </div>
    </div>
  );
}

export default Profile;
