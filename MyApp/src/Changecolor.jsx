import React, { useState } from 'react'

const Changecolor = () => {

    const[color,setcolor]=useState(blue);

    function greeting({user}){
        return `hello ${user}`;
    }

  return (
    <div>


      <button 
      style={{backgroundColor:color}}
      onClick={color?"black":"blue"}
      >Click me..</button>
      
      <greeting user="kavya"/>

    </div>
  )
}

export default Changecolor
