import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LayoutPage from './pages/LayoutPage';
import CartPages from './pages/CartPages';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import HomePage from './pages/Homepage';
import PlaceOrder from './pages/PlaceOrder';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LayoutPage />}>
          <Route index element={<HomePage />} />
          <Route path="cart" element={<CartPages />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path='/placeorder' element={<PlaceOrder/>}/>
          
        </Route>

        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
