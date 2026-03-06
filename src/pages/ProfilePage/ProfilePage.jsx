import React from 'react';
import './ProfilePage.css';

const ProfilePage = () => {
  return (
    <div className="profile-page-container">
      <div className="profile-header">
        <h2>Account Settings</h2>
      </div>
      
      <div className="profile-content">
        <div className="profile-user-info">
          <div className="avatar-container">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" 
              alt="User Avatar" 
              className="user-avatar"
            />
            <div className="camera-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
            </div>
          </div>
          
          <div className="user-details">
            <h3 className="user-name">Marry Doe</h3>
            <p className="user-email">Marry@Gmail.Com</p>
          </div>
        </div>
        
        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
        
        <div className="dashed-divider"></div>
      </div>
    </div>
  );
};

export default ProfilePage;
