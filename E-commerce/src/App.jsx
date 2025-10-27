import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CartPages from './pages/CartPages';
import HomePage from './pages/Homepage';
import SignupPage from './pages/Signup';
import LoginPage from './pages/Login';
import ProductDetailsPage from './pages/ProductDetails';
import PlaceOrderPage from './pages/PlaceOrder';
import HeaderPage from './components/HeaderPage';
import UnAuthorized from './pages/Unauthorized';
import PrivateRoute from './components/PrivateRoute';
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
function App() {
  return (
    <Router>
      <HeaderPage />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/unauthorized" element={<UnAuthorized />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />

        <Route 
          path="/cart" 
          element={
            <PrivateRoute>
              <CartPages />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/placeorder" 
          element={
            <PrivateRoute>
              <PlaceOrderPage />
            </PrivateRoute>
          } 
        />     
        <Route path="/not-authorized" element={<UnAuthorized />} />

      </Routes>
    </Router>
  );
}

export default App;


