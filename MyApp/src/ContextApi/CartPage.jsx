import React, { useContext } from 'react';
import { CartContext } from './CartContext';

export default function CartPage() {
  const {cartItems,increaseQuantity,decreaseQuantity,removeFromCart,getTotal,} = useContext(CartContext);

  if (cartItems.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="cart-list">
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} />
          <div>
            <h4>{item.title}</h4>
            <p>Price: ${item.price.toFixed(2)}</p>
            <p>Quantity: {item.quantity}</p>
            <div className="cart-actions">
              <button onClick={() => decreaseQuantity(item.id)}>-</button>
              <button onClick={() => increaseQuantity(item.id)}>+</button>
              <button onClick={() => removeFromCart(item.id)}>🗑️ Remove</button>
            </div>
          </div>
        </div>
      ))}
      <h2>Total: ${getTotal().toFixed(2)}</h2>
    </div>
  );
}
