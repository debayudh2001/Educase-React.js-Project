import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container landing-page">
      <div className="landing-content">
        <h1>Welcome to PopX</h1>
        <p className="landing-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>
      
      <div className="landing-actions">
        <Button 
          variant="primary" 
          onClick={() => navigate('/signup')}
        >
          Create Account
        </Button>
        <Button 
          variant="secondary" 
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
};

export default LandingPage;
