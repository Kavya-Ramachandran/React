import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupUserService } from '../services/authService';
import '../assets/styles/signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "", username: "", email: "", password: ""
  });
  const [error, setError] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length) return setError(errors);

    try {
      const payload = {
        firstname: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password
      };
      const data = await signupUserService(payload);
      setSuccess(`Signup successful! Welcome ${data.firstname}`);
      setFormData({ name: "", username: "", email: "", password: "" });
      setError({});
      navigate('/login');
    } catch (err) {
      setError({ api: 'Something went wrong. Please try again.' });
      setSuccess('');
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    else if (formData.name.trim().length < 3) errors.name = "At least 3 characters";

    if (!formData.username.trim()) errors.username = "Username is required";
    else if (formData.username.trim().length < 4) errors.username = "At least 4 characters";

    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = "Invalid email";

    if (!formData.password.trim()) errors.password = "Password is required";
    else if (formData.password.trim().length < 6) errors.password = "At least 6 characters";

    return errors;
  };

  return (
    <div className="signup-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange}/>
          {error.name && <p className="error">{error.name}</p>}
        </div>

        <div className="form-group">
          <label>Username:</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange}/>
          {error.username && <p className="error">{error.username}</p>}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="text" name="email" value={formData.email} onChange={handleChange}/>
          {error.email && <p className="error">{error.email}</p>}
        </div>

        <div className="form-group">  
          <label>Password:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange}/>
          {error.password && <p className="error">{error.password}</p>}
        </div>

        {error.api && <p className="error">{error.api}</p>}

        <button type="submit" className='submit-btn'>Sign Up</button>
      </form>

      <p className="redirect-text">
  Already have an account? <Link to="/login" className="login-link">Login</Link>
    </p>
      {success && <p className="success">{success}</p>}
    </div>
  );
};

export default Signup;
