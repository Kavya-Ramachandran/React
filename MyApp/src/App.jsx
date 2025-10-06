import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LayoutPage from "./Context/LayoutPage";
import CartPages from "./Context/CartPages";
import { CartProvider } from './Context/cart';
import { HomePage } from './Context/HomePage';
import './Context/header.css'
import ProductDetails from "./Context/ProductDetails";


export const App = () => {
  return (
      <Router>
        <Routes>
          <Route element={<LayoutPage />}>
            <Route path="/" element={<HomePage  />} />
            <Route path="/cart" element={<CartPages />} />
          <Route path="product/:id" element={<ProductDetails/>} />
          </Route>
        </Routes>
      </Router>
  );
}

