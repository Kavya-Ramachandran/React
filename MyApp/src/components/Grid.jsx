import React from 'react'
import Skincare from '../assets/Skincare.jpg';
import './grid.css';

const Grid = () => {
  return (
    <div className='page'>
      <div className='right-grid'>
        <h5>Discover the Nature with</h5>
        <h2>COSME</h2>
        <p>This is a content for the website. This website is for pureGlow skincare, we believe in the power of nature to nurture and restore the skin</p>

    <button>learn More</button>
      </div>
      <div className='left-grid'>
    <img src={Skincare} alt="Skincare" className='Skincare-image'/>

      </div>
    </div>
  )
}

export default Grid
