import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      const accountInfo = JSON.parse(localStorage.getItem('accountInfo'))
      if(accountInfo){
        if(email === accountInfo.email && password === accountInfo.password){
          navigate('/profile');
        }
        else{
          alert("Invalid Credentials")
        }
      }
      else{
        alert("No Account Found")
      }
    }
  };

  const isFormValid = email.length > 0 && password.length > 0;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Signin to your PopX account</h1>
        <p className="page-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>
      
      <form className="login-form" onSubmit={handleLogin}>
        <div className="form-inputs">
          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          
          <InputField
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
        <div className="login-action">
          <Button 
            type="submit" 
            variant={isFormValid ? 'primary' : 'disabled'}
            disabled={!isFormValid}
          >
            Login
          </Button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
