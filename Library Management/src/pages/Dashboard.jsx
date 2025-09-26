import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await api.get("/dashboard");
        console.log(res.data.message);
      } catch (err) {
        alert("Access denied. Only admins can access dashboard.");
        navigate("/"); 
      }
    };
    checkAdmin();
  }, [navigate]);

  return <div className="page"><h2>Admin Dashboard</h2></div>;
};

export default Dashboard;
