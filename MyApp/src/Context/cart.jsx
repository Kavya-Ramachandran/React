import React, {createContext, useState } from 'react'

export const CartContext = createContext();
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const [products,setProducts] = useState([]);

    const addToCart = (product) => {
        setCartItems((prev) => {
            const existing = prev.find((i) => i.id === product.id)
            if (existing) {
                return prev.map((i) =>
                    i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prev, { ...product, quantity: 1 }]
        })
    }

    const removeFromCart = (id) => {
        setCartItems((prev) =>
            prev.filter((i) => i.id !== id))
    };

    const increasequantity = (id) => {
        setCartItems((prev) =>
            prev.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    }

    const decreaseQuantity = (id) => {
        setCartItems((prev) =>
            prev.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity - 1 } : i).filter((i) => i.quantity > 0))
    }

    const getTotal = () => {
        return cartItems.reduce((total, i) => total + i.price * i.quantity, 0);
    }

    const fetchAllProducts=async()=>{
        try {
            const resonse = await fetch('https://dummyjson.com/products?limit=194');
            const jsonResponse = await resonse.json();
            setProducts(jsonResponse?.products);
        } catch (error) {
            console.log(error);
        }
    }

    const cartLogic = {
        cartItems, addToCart, removeFromCart, increasequantity, decreaseQuantity, getTotal,fetchAllProducts,setCartItems,products
    }
    return (
        <CartContext.Provider value={cartLogic}>
            {children}
        </CartContext.Provider>
    )
}