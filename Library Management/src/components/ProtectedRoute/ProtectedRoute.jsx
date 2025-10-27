import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ allowedRoles }) => {
  // const { user } = useSelector((state) => state.auth);
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  console.log(token," ",role);
  console.log(allowedRoles);
  
  

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (!allowedRoles.includes(role)) {
    alert("Don't have access");
    return;
  }

  return <Outlet />;
};

export default ProtectedRoute;
