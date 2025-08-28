import React from 'react'
import './header.css'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
        <span className='header'> React Contect Api</span>
        <ul className='nav'>
        <li><Link to="/" className="nav-link">Home</Link></li>
        <li><Link to="/cart" className="nav-link">Cart</Link></li>
        </ul>
    </div>
  )
}

export default Header
