import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToCartService } from "../services/cartService";
import { STORAGE_KEYS } from "../constants/api";

function ProductActions({ product, cartItems, setCartItems }) {
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const userId = sessionStorage.getItem(STORAGE_KEYS.USER_ID);
  const isPresent = cartItems?.some(p => p.id === product?.id);

  const handleAddToCart = () => {
    if (!userId) {
      navigate('/login');
      return;
    }
    addToCartService(product, setCartItems);
    setAdded(true);
  };

  const handleButtonClick = () => {
    if (added || isPresent) navigate("/cart");
    else handleAddToCart();
  };

  const handleBuyNow = () => {
    if (!userId) {
      navigate('/login');
      return;
    }
    if (!isPresent) {
      addToCartService(product, setCartItems);
    }
    navigate('/placeorder', { state: { product } });
  };

  return (
    <div className="two-btn">
      <button
        className={`add-to-cart-btn ${added || isPresent ? 'added' : ''}`}
        onClick={handleButtonClick}
      >
        {added || isPresent ? "Product Added" : "Add to Cart"}
      </button>
      <button className="buynow" onClick={handleBuyNow}>Buy Now</button>
    </div>
  );
}

export default ProductActions;
