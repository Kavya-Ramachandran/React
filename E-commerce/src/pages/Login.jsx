import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUserService } from '../services/authService';
import '../assets/styles/login.css';
import { STORAGE_KEYS } from '../constants/api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length) return setError(errors);

    try {
      const data = await loginUserService(formData.username, formData.password);
      sessionStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
      sessionStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
      sessionStorage.setItem(STORAGE_KEYS.USERNAME, data.username);
      sessionStorage.setItem(STORAGE_KEYS.EMAIL, data.email);
      sessionStorage.setItem(STORAGE_KEYS.USER_ID, data.id);

      setSuccess(`Welcome back, ${data.username}!`);
      setError({});
      setFormData({ username: '', password: '' });
      navigate('/');
    } catch (err) {
      setError({ api: 'Invalid username or password' });
      setSuccess('');
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.username.trim()) errors.username = "Username is required";
    if (!formData.password.trim()) errors.password = "Password is required";
    return errors;
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Username:</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange} />
          {error.username && <p className="error">{error.username}</p>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
          {error.password && <p className="error">{error.password}</p>}
        </div>

        {error.api && <p className="error">{error.api}</p>}

        <button type="submit" className="submit-btn">Login</button>
      </form>
      
      <p className="redirect-texting">
         Don't have an account? <Link to="/signup" className="signup-link">Signup</Link>
    </p>
      {success && <p className="success">{success}</p>}
    </div>
  );
};

export default Login;
