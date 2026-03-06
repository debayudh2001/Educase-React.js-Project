import React from 'react';
import './InputField.css';

const InputField = ({ label, type = 'text', placeholder, value, onChange, name, required = false, isFocused = false, error }) => {
  return (
    <div className="input-container">
      <fieldset className={`input-fieldset ${isFocused ? 'focused' : ''} ${error ? 'has-error' : ''}`}>
        <legend className={`input-legend ${error ? 'has-error' : ''}`}>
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
      {error && <span className="input-error-msg">{error}</span>}
    </div>
  );
};

export default InputField;
