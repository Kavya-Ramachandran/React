import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import '../assets/styles/header.css';
import { STORAGE_KEYS } from '../constants/api';

const HeaderPage = () => {
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();
    const username = sessionStorage.getItem(STORAGE_KEYS.USERNAME);
    const email = sessionStorage.getItem(STORAGE_KEYS.EMAIL); 
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = () => {
        [STORAGE_KEYS.ACCESS_TOKEN,STORAGE_KEYS.REFRESH_TOKEN,STORAGE_KEYS.USER_ID,STORAGE_KEYS.USERNAME,STORAGE_KEYS.EMAIL].forEach(k => sessionStorage.removeItem(k));
        navigate('/login');
    }

    return (
  <header className="header-container">
            <div className="header-left">
                <span className="logo">E-commerce</span>
            </div>

            <nav className="header-nav">
                <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    Home
                </NavLink>
                
                <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    Cart
                    {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
                </NavLink>
             
            </nav>
            <div className='signing'>

                {username ? (
                    <div className="avatar-container">
                        <div 
                            className="user-avatar" 
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            {username.charAt(0).toUpperCase()}
                        </div>
                        {showDropdown && (
                            <div className="user-dropdown">
                                <p><strong>{username}</strong></p>
                                {email && <p>{email}</p>}
                                <button className="logout-btn" onClick={handleLogout}>Logout</button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <button className='btn-link' onClick={()=>navigate('/login')}>Login</button>
                        <button className='btn-link' onClick={()=>navigate('/signup')}>Signup</button>
                    </>
                )}
            </div>
        </header>
    )
}

export default HeaderPage;
