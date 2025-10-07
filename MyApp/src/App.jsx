import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LayoutPage from "./Context/LayoutPage";
import CartPages from "./Context/CartPages";
import { HomePage } from './Context/HomePage';
import './Context/header.css'
import ProductDetails from "./Context/ProductDetails";
import Signup from "./Context/Signup";
import Login from "./Context/Login";

const PrivateRouter = ({ element }) => {
  const userId = sessionStorage.getItem('userId'); 
  return userId ? element : <Navigate to="/login" replace />;
}

export const App = () => {
  return (
      <Router>
        <Routes>
          <Route element={<LayoutPage />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<PrivateRouter element={<CartPages />} />} />
            <Route path="product/:id" element={<ProductDetails />} />
          </Route>
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </Router>
  );
}
