import React, { Profiler, StrictMode } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter } from 'react-router-dom';
import { CartProvider } from './ContextApi/CartContext';
import Home from './ContextApi/Home';
import CartPage from './ContextApi/Cartpage';
import './ContextApi/header.css'
import Layout from './ContextApi/Layout';
import Usecontext from './applcation/Hooks/Usecontext';
import Deferred from './applcation/Hooks/Deferred';
import TodoApp from './applcation/Reducer/TodoApp';
import Withoutransition from './applcation/Hooks/Withouttransition'
import Transition from './applcation/Hooks/Transition';
import Errorcheck from './applcation/ErrorBoundaries';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* <Routes>
          <Route element={<Layout/>}>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<CartPage />} />
          </Route>
          <Route path='/Hook' element={Usecontext}/>

          <Route path="/error-boundary" element={<ErrorBoundaries/>} />
          <Route path="/fragments" element={<Fragments />} />

          <Route path="/portals" element={<Portals />} />
          <Route path="/profiler" element={<Profiler />} />
          <Route path="/react-without-jsx" element={<ReactWithoutjsx />} />
          <Route path="/strict-mode" element={<StrictMode />} />
          <Route path="/uncontrolled" element={<Uncontrolled />} />

        </Routes> */}
        <Routes>
          <Route path='/Todo' element={<Errorcheck><TodoApp/></Errorcheck>}></Route>
          <Route path='/deferred' element={<Deferred/>}></Route>
          <Route path='/Without' element={<Withoutransition/>}></Route>
          <Route path='/with' element={<Transition/>}/>
        </Routes>
      </BrowserRouter>
    </CartProvider>


    
    
  );
}
