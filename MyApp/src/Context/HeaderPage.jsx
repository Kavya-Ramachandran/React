import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { CartContext } from './cart';
import './header.css';

const HeaderPage = () => {
    const { cartItems } = useContext(CartContext);

    return (
        <div>
            <span className='header'>E-commerce Website</span>
            <ul className='nav'>
                <li>
                    <NavLink 
                        to="/" 
                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/cart" 
                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                    >
                        Cart {cartItems.length > 0 && ` (${cartItems.length})`}
                    </NavLink>
                </li>
            </ul>
        </div>
    );
}

export default HeaderPage;
