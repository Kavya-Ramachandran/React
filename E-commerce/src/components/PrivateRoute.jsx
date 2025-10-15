import React from "react";
import { Navigate } from "react-router-dom";
import { STORAGE_KEYS } from "../constants/api";

const PrivateRoute = ({ children }) => {
  const isLoggedIn = !!sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);

  if (!isLoggedIn) {
    
    return <Navigate to="/not-authorized" replace />;
  }

  return children; 
};

export default PrivateRoute;
