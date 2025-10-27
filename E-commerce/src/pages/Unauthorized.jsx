import React from "react";
import { useNavigate } from "react-router-dom";
import '../assets/styles/unauthorized.css';

const UnAuthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="unauthorized-container">
      <h2>You are not allowed to access this page!</h2>
      <p>Please login to continue.</p>
      <button onClick={() => navigate("/login")}>Go to Login</button>
    </div>
  );
};

export default UnAuthorized;
