import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import EmptyCart from "../components/EmptyCart";
import CartList from "../components/CartList";

import {
  removeFromCartService,
  increaseQuantityService,
  decreaseQuantityService,
} from "../services/cartService";

import "../assets/styles/cartpage.css";

export function CartPages() {
  const { cartItems, setCartItems, product } = useContext(CartContext);
  const navigate = useNavigate();

  if (!cartItems.length) return <EmptyCart />;

  const handleIncrease = (id) => increaseQuantityService(id, setCartItems);
  const handleDecrease = (id) => decreaseQuantityService(id, setCartItems);
  const handleRemove = (id) => removeFromCartService(id, setCartItems);
  const handlePlaceOrder = () => {
    navigate("/placeorder", { state: { product } });
  };

  return (
    <CartList
      cartItems={cartItems}
      onIncrease={handleIncrease}
      onDecrease={handleDecrease}
      onRemove={handleRemove}
      onPlaceOrder={handlePlaceOrder}
    />
  );
}

export default CartPages;
