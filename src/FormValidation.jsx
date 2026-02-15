import { useState } from 'react';
import './FormValidation.css';

const FormValidation = () => {
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const validateName = (name) => {
    const trimmedName = name.trim();
    
    if (trimmedName === '') {
      return 'Name is required';
    }
    if (trimmedName.length < 2) {
      return 'Name must be at least 2 characters long';
    }
    
    return '';
  };

  const validateEmail = (email) => {
    const trimmedEmail = email.trim();
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (trimmedEmail === '') {
      return 'Email is required';
    }
    if (!emailPattern.test(trimmedEmail)) {
      return 'Please enter a valid email address';
    }
    
    return '';
  };

  const validatePassword = (password) => {
    if (password === '') {
      return 'Password is required';
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters long';
    }
    
    return '';
  };

  const validateField = (fieldName, value) => {
    switch (fieldName) {
      case 'name':
        return validateName(value);
      case 'email':
        return validateEmail(value);
      case 'password':
        return validatePassword(value);
      default:
        return '';
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    setTouched({
      name: true,
      email: true,
      password: true
    });

    setErrors({
      name: nameError,
      email: emailError,
      password: passwordError
    });

    if (!nameError && !emailError && !passwordError) {
      console.log('Form submitted successfully!', formData);
      
      setShowSuccess(true);

      setFormData({ name: '', email: '', password: '' });
      setTouched({ name: false, email: false, password: false });
      setErrors({ name: '', email: '', password: '' });

      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }
  };

  const isFormValid = () => {
    return (
      formData.name.trim() !== '' &&
      formData.email.trim() !== '' &&
      formData.password !== '' &&
      errors.name === '' &&
      errors.email === '' &&
      errors.password === ''
    );
  };

  return (
    <div className="form-container">
      <h1>Registration Form</h1>
      
      <form onSubmit={handleSubmit} noValidate>
        
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="Enter your full name"
            className={touched.name && errors.name ? 'invalid' : ''}
          />
          {touched.name && errors.name && (
            <span className="error-message">{errors.name}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="Enter your email address"
            className={touched.email && errors.email ? 'invalid' : ''}
          />
          {touched.email && errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            onBlur={handleBlur}
            placeholder="Enter at least 6 characters"
            className={touched.password && errors.password ? 'invalid' : ''}
          />
          {touched.password && errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={!isFormValid()}
        >
          Submit
        </button>
      </form>

      {showSuccess && (
        <div className="success-message">
          ✓ Form submitted successfully!
        </div>
      )}
    </div>
  );
};

export default FormValidation;
