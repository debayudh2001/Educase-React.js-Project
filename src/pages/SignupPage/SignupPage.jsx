import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../../components/InputField/InputField';
import Button from '../../components/Button/Button';
import './SignupPage.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes' // default checked
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.length < 3) {
      newErrors.fullName = 'Full Name must be at least 3 characters.';
    }
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear field error on change
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem('accountInfo', JSON.stringify(formData));
      navigate('/profile');
    }
  };

  return (
    <div className="page-container signup-page">
      <div className="page-header">
        <h1>Create your PopX account</h1>
      </div>
      
      <form className="signup-form" onSubmit={handleSignup}>
        <div className="form-inputs-scroll">
          <InputField
            label="Full Name"
            name="fullName"
            placeholder="Enter Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required={true}
            error={errors.fullName}
          />
          
          <InputField
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required={true}
            error={errors.phone}
          />
          
          <InputField
            label="Email address"
            name="email"
            type="text"
            placeholder="Enter Email Address"
            value={formData.email}
            onChange={handleChange}
            required={true}
            error={errors.email}
          />
          
          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required={true}
            error={errors.password}
          />
          
          <InputField
            label="Company name"
            name="company"
            placeholder="Enter Company Name"
            value={formData.company}
            onChange={handleChange}
          />
          
          <div className="radio-group-container">
            <label className="radio-group-label">
              Are you an Agency?<span className="required-asterisk">*</span>
            </label>
            <div className="radio-options">
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                Yes
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                No
              </label>
            </div>
          </div>
        </div>
        
        <div className="signup-action">
          <Button type="submit" variant="primary">
            Create Account
          </Button>
          <div className="auth-switch">
            Already have an account? <span onClick={() => navigate('/login')} className="auth-link">Login</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignupPage;
