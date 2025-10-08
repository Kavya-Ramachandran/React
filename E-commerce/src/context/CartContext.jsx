import React, { createContext, useState } from 'react';
import {addToCartService,removeFromCartService,increaseQuantityService,decreaseQuantityService,getTotalService} from '../services/cartService';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  const addToCart = (product) => addToCartService(product, setCartItems);

  const removeFromCart = (id) => removeFromCartService(id, setCartItems);

  const increaseQuantity = (id) => increaseQuantityService(id, setCartItems);

  const decreaseQuantity = (id) => decreaseQuantityService(id, setCartItems);

  const getTotal = () => getTotalService(cartItems); 

  const cartLogic = {cartItems,addToCart,removeFromCart,increaseQuantity,decreaseQuantity,getTotal,setCartItems,products,setProducts};

  return (
    <CartContext.Provider value={cartLogic}>
      {children}
    </CartContext.Provider>
  );
}
