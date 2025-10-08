import React, { useContext } from 'react'
import { CartContext } from './cart';
import emptycart from '../assets/emptycart.png';
import './cartpage.css'



export function CartPages(){
    const{cartItems,removeFromCart,increasequantity,decreaseQuantity,getTotal,setCartItems}=useContext(CartContext);
    if(cartItems.length===0){
        return <img src={emptycart} alt='Your Cart is empty' style={{transform:"translate(190%,50%)"}}></img>
    }
const handlePlaceOrder = () => {
        const isConfirmed = window.confirm("Are you sure you want to place the order?");
        if (isConfirmed) {
            alert("Your order is placed!");
            setCartItems([]);
        }
    }
    
  return (
    <div className='cart-list'>
        <h1>Your Cart Page</h1>
        {cartItems.map((i)=>(
           <div key={i.id} className='cart-item'>
            <img className='item-image' src={i.thumbnail} alt={i.title}/>
            <div>
                <h4>{i.title}</h4>
                <p>price:{i.price.toFixed(2)}</p>
                <p>Quantity:{i.quantity}</p>
                <div className='cart-buttons'>
                    <button onClick={()=>increasequantity(i.id)}>+</button>
                    <button onClick={()=>decreaseQuantity(i.id)}>-</button>
                    <button onClick={()=>removeFromCart(i.id)}>Delete</button>
                </div>
            </div>
           </div> 
        ))}  
        <h2>Total:{getTotal().toFixed(2)}</h2> 

        <button className='placeorder-btn' onClick={()=>handlePlaceOrder()}>Place Order</button>
  

    </div>
  )
}

export default CartPages
