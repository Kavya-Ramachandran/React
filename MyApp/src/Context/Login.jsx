import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './login.css';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validateForm();
  };

  const validateForm = async () => {
    let newErrors = {};

    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";

    setError(newErrors);

    if (Object.keys(newErrors).length === 0) {
      await loginUser();
    } else {
      setSuccess('');
    }
  };

  const loginUser = async () => {
    try {
      const response = await axios.post('https://dummyjson.com/user/login', {
        username: formData.username,
        password: formData.password,
        expiresInMins: 30
      });

      const data = response.data;

      sessionStorage.setItem("accessToken", data.accessToken);
      sessionStorage.setItem("refreshToken", data.refreshToken);
      sessionStorage.setItem("username",data.username);
      sessionStorage.setItem("email",data.email);
      sessionStorage.setItem("userId", data.id);


      setSuccess(`Welcome back, ${data.username}!`);
      setError({});
      setFormData({ username: '', password: '' });
      navigate('/');
    } catch (err) {
      console.error('Login Error:', err.response?.data || err.message);
      setError({ api: 'Invalid username or password' });
      setSuccess('');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
          />
          {error?.username && <p className="error">{error.username}</p>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
          {error?.password && <p className="error">{error.password}</p>}
        </div>

        {error?.api && <p className="error">{error.api}</p>}

        <button type="submit" className="submit-btn">Login</button>
      </form>

      {success && <p className="success">{success}</p>}
    </div>
  );
};

export default Login;
