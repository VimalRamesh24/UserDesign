import React, { useState, useEffect } from 'react';
import './UserProfile.css';
import avatar from '../../assets/avatar.jpg';

const UserProfile = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <div className="profile__wrapper">
      <div className="theme-toggle">
        <button onClick={() => setIsDarkMode(prev => !prev)}>
          {isDarkMode ? '🌞 Light Theme' : '🌙 Dark Theme'}
        </button>
      </div>

      <div className="profile__card">
        <div className="profile__header">
          <img src={avatar} alt="Liam Smith" className="profile__avatar" />
          <h2 className="profile__name">
            Liam Smith <span className="profile__badge">✔</span>
          </h2>
          <p className="profile__email">wilson@example.com</p>
        </div>

        <div className="profile__grid">
          <div className="profile__section">
            <h3 className="profile__section-title">👤 Personal Info</h3>
            <ul className="profile__list">
              <li><strong>Full Name:</strong> Samuel Wilson</li>
              <li><strong>DOB:</strong> Jan 1, 1987</li>
              <li><strong>Gender:</strong> Male</li>
              <li><strong>Nationality:</strong> American</li>
              <li><strong>Location:</strong> 🇺🇸 California, USA</li>
              <li><strong>Phone:</strong> (213) 555‑1234</li>
              <li><strong>Email:</strong> wilson@example.com</li>
            </ul>
          </div>

          <div className="profile__section">
            <h3 className="profile__section-title">📄 Account Details</h3>
            <ul className="profile__list">
              <li><strong>Username:</strong> s_wilson_168920</li>
              <li><strong>Joined:</strong> March 20, 2020</li>
              <li><strong>Last Login:</strong> Aug 22, 2024</li>
              <li><strong>Status:</strong> Premium Member</li>
              <li><strong>Verification:</strong> <span className="text--verified">Verified</span></li>
              <li><strong>Language:</strong> English</li>
              <li><strong>Time Zone:</strong> GMT‑5 (EST)</li>
            </ul>
          </div>

          <div className="profile__section">
            <h3 className="profile__section-title">🔐 Security</h3>
            <ul className="profile__list">
              <li><strong>Password Changed:</strong> Jul 15, 2024</li>
              <li><strong>2FA:</strong> <span className="text--enabled">Enabled</span></li>
              <li><strong>Security Qs:</strong> Set</li>
              <li><strong>Login Alerts:</strong> <span className="text--enabled">Enabled</span></li>
              <li><strong>Devices:</strong> 3 connected</li>
              <li><strong>Activity:</strong> No suspicious logins</li>
            </ul>
          </div>

          <div className="profile__section">
            <h3 className="profile__section-title">⚙ Preferences</h3>
            <ul className="profile__list">
              <li><strong>Email Alerts:</strong> <span className="text--subscribed">Subscribed</span></li>
              <li><strong>SMS Alerts:</strong> <span className="text--enabled">Enabled</span></li>
              <li><strong>Topics:</strong> Tech, Design, Innovation</li>
              <li><strong>Dashboard:</strong> Compact View</li>
              <li><strong>Dark Mode:</strong> On</li>
              <li><strong>Language:</strong> English</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
