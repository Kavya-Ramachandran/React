import React from "react";

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <img className="item-image" src={item.thumbnail} alt={item.title} />
      <div className="item-info">
        <h4>{item.title}</h4>
        <p>Price: ${item.price.toFixed(2)}</p>
        <p>Quantity: {item.quantity}</p>
        <div className="cart-buttons">
          <button onClick={() => onIncrease(item.id)}>+</button>
          <button onClick={() => onDecrease(item.id)}>-</button>
          <button onClick={() => onRemove(item.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
