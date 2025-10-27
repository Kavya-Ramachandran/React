import React from "react";

function OrderSummary({ cartItems, onIncrease, onDecrease, onRemove, total }) {
  if (!cartItems.length) return <p>Your cart is empty.</p>;

  return (
    <div className="cart-summary">
      {cartItems.map((item) => (
        <div key={item.id} className="cart-sum">
          <img className="order-image" src={item.thumbnail} alt={item.title} />
          <div>
            <h4>{item.title}</h4>
            <p>Price: ${item.price.toFixed(2)}</p>
            <div className="order-buttons">
              <button onClick={() => onIncrease(item.id)}>+</button>
              <button>{item.quantity}</button>
              <button onClick={() => onDecrease(item.id)}>-</button>
              <button onClick={() => onRemove(item.id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
      <h4>Total: ${total.toFixed(2)}</h4>
    </div>
  );
}

export default OrderSummary;
