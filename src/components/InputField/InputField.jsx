import React from 'react';
import './InputField.css';

const InputField = ({ label, type = 'text', placeholder, value, onChange, name, required = false, isFocused = false }) => {
  return (
    <div className="input-container">
      <fieldset className={`input-fieldset ${isFocused ? 'focused' : ''}`}>
        <legend className="input-legend">
          {label} {required && <span className="required-asterisk">*</span>}
        </legend>
        <input
          type={type}
          name={name}
          className="custom-input"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
      </fieldset>
    </div>
  );
};

export default InputField;
