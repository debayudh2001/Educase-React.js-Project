import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (validate()) {
      const accountInfo = JSON.parse(localStorage.getItem('accountInfo'));
      if(accountInfo){
        if(email === accountInfo.email && password === accountInfo.password){
          navigate('/profile');
        }
        else{
          setErrors({ form: "Invalid email or password", email: " ", password: " " });
        }
      }
      else{
        setErrors({ form: "No account found. Please sign up." });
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
          {errors.form && <div className="form-global-error">{errors.form}</div>}
          <InputField
            label="Email Address"
            type="text"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: null, form: null });
            }}
            error={errors.email}
          />
          
          <InputField
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: null, form: null });
            }}
            error={errors.password}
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
          <div className="auth-switch">
            New here? <span onClick={() => navigate('/signup')} className="auth-link">Sign Up</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
