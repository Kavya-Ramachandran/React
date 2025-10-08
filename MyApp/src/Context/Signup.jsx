import React, { useState } from 'react';
import axios from 'axios';
import './signup.css'
import { Navigate, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    username:"",
    email: "",
    password: "",
  });

  const [error, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const Navigate=useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validateForm();
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "At least 3 characters";
    }

    if(!formData.username.trim()){
        newErrors.username="username is required";
    }
    else if(formData.username.trim().length<4){
        newErrors.username="Atleast 4 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.trim().length < 6) {
      newErrors.password = "At least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
     SignupUser();
    } else {
      setSuccess('');
    }
  };

  const SignupUser=async()=>{
    try{
        const response=axios.post('https://dummyjson.com/users/add',{
            firstname:  formData.name,
            username:formData.username,
            email:formData.email,
            password:formData.password

        });

        console.log("Api response:",response.data);
        setSuccess(`Form submitted successfully!,${(await response).data.firstname}`);
      setFormData({ name: "",username:"",email: "", password: "" });
      setErrors({});
      Navigate('/login')
    }catch(err){
            console.log("Errors:",err);
            setErrors("There is something went wrong,Please try again later");
        }
  }

  return (
    <div className="signup-container">
      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit} className="signup-form">

        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {error?.name && <p className="error">{error.name}</p>}
        </div>

       < div className="form-group">
          <label>UserName:</label>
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
          <label>Email:</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          {error?.email && <p className="error">{error.email}</p>}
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

            <button type="submit" className="submit-btn">Sign Up</button>
      </form>

      {success && <p className="success">{success}</p>}
    </div>
  );
};

export default Signup;
