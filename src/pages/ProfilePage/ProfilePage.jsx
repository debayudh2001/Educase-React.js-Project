import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import './ProfilePage.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const accountInfo = localStorage.getItem('accountInfo');
    if (!accountInfo) {
      navigate('/login');
    } else {
      setUser(JSON.parse(accountInfo));
    }
  }, [navigate]);

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="profile-page-container">
      <div className="profile-header">
        <h2>Account Settings</h2>
      </div>
      
      <div className="profile-content">
        <div className="profile-user-info">
          <div className="avatar-container">
            <img 
              src="https://www.gravatar.com/avatar/00000000000000000000000000000000?s=150&d=mp&r=g" 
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
            <h3 className="user-name">{user.fullName}</h3>
            <p className="user-email">{user.email}</p>
          </div>
        </div>
        
        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
        
        <div className="dashed-divider"></div>

        <div style={{ marginTop: '24px' }}>
          <Button 
            variant="danger-light" 
            onClick={() => {
              localStorage.removeItem('accountInfo');
              navigate('/login');
            }}
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
