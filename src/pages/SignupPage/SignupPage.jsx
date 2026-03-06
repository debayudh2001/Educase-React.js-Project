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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.fullName && formData.phone && formData.email && formData.password) {
      localStorage.setItem('accountInfo', JSON.stringify(formData))
      navigate('/login');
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
          />
          
          <InputField
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required={true}
          />
          
          <InputField
            label="Email address"
            name="email"
            type="email"
            placeholder="Enter Email Address"
            value={formData.email}
            onChange={handleChange}
            required={true}
          />
          
          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required={true}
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
        </div>
      </form>
    </div>
  );
};

export default SignupPage;
