import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from './cart';
import './header.css';

const HeaderPage = () => {
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const username = sessionStorage.getItem("username");
    const email = sessionStorage.getItem("email"); 
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        sessionStorage.removeItem("userId")
        sessionStorage.removeItem("username");
        sessionStorage.removeItem("email");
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
    );
}

export default HeaderPage;
