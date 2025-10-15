import React from "react";
import CartItem from "./CartItem";
import { getTotalService } from "../services/cartService";

function CartList({ cartItems, onIncrease, onDecrease, onRemove, onPlaceOrder }) {
  const total = getTotalService(cartItems).toFixed(2);

  return (
    <div className="cart-list">
      <h1>Your Cart</h1>

      {cartItems.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onRemove={onRemove}
        />
      ))}

      <h2>Total: ${total}</h2>

      <button className="placeorder-btn" onClick={onPlaceOrder}>
        Place Order
      </button>
    </div>
  );
}

export default CartList;
