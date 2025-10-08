import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import emptycart from '../assets/emptycart.png';
import { addToCartService, removeFromCartService, increaseQuantityService, decreaseQuantityService, getTotalService } from '../services/cartService';
import '../assets/styles/cartpage.css';
import  {useNavigate } from 'react-router-dom';

export function CartPages() {
  const { cartItems, setCartItems,product } = useContext(CartContext);
  const Navigate=useNavigate();

  if (!cartItems.length) return <img src={emptycart} alt="Your Cart is empty" style={{ transform: "translate(190%,50%)" }} />;

  const handleIncrease = id => increaseQuantityService( id, setCartItems);
  const handleDecrease = id => decreaseQuantityService( id,setCartItems);
  const handleRemove = id => removeFromCartService( id, setCartItems);

  const handlePlaceOrder = () => {   
         Navigate('/placeorder', { state: { product } });       
    }
  

  return (
    <div className="cart-list">
      <h1>Your Cart</h1>
      {cartItems.map(i => (
        <div key={i.id} className="cart-item">
          <img className="item-image" src={i.thumbnail} alt={i.title} />
          <div>
            <h4>{i.title}</h4>
            <p>Price: ${i.price.toFixed(2)}</p>
            <p>Quantity: {i.quantity}</p>
            <div className="cart-buttons">
              <button onClick={() => handleIncrease(i.id)}>+</button>
              <button onClick={() => handleDecrease(i.id)}>-</button>
              <button onClick={() => handleRemove(i.id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
      <h2>Total: {getTotalService(cartItems).toFixed(2)}</h2>
      <button className="placeorder-btn" onClick={handlePlaceOrder}>Place Order</button>
    </div>
  );
};

export default CartPages;
