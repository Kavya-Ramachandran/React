import React from 'react'
import HeaderPage from '../components/HeaderPage'
import { Outlet } from 'react-router-dom'
import '../assets/styles/header.css'


const LayoutPage = () => {
  return (
    <div>
    
        <HeaderPage/>
        <Outlet/>
      
        
    </div>
  )
}

export default LayoutPage
