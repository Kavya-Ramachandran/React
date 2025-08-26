// import React from 'react'
// import Header from './Header'
// import { Outlet } from 'react-router-dom'

// const Layout = () => {
//   return (
//     <div>
//       <Header/>
//       <Outlet/>
//     </div>
//   )
// }

// export default Layout

import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Header from './Header'
import './header.css'
export default function Layout() {
  return (

     <div>
        <Header/>
       <Outlet/>
   </div>
    
  );
}
