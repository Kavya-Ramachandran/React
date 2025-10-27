import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUserService } from "../services/authService";
import SignupForm from "../components/SignupForm";
import "../assets/styles/signup.css";

export default function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length) return setError(errors);

    try {
      const payload = {
        firstname: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password,
      };
      const data = await signupUserService(payload);
      setSuccess(`Signup successful! Welcome ${data.firstname}`);
      setFormData({ name: "", username: "", email: "", password: "" });
      setError({});
      navigate("/login");
    } catch (err) {
      setError({ api: "Something went wrong. Please try again." });
      setSuccess("");
    }
  };

  return (
    <div className="signup-container">
      <h2>Signup</h2>

      <SignupForm formData={formData} error={error} onChange={handleChange} onSubmit={handleSubmit} />

      <p className="redirect-text">
        Already have an account? <Link to="/login" className="login-link">Login</Link>
      </p>

      {success && <p className="success">{success}</p>}
    </div>
  );
}
