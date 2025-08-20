import React, { useState } from 'react'


const Usestate = () => {
    //syntax
    const [state,setState]=useState(1);
    let x=1;
   const clickablefunction=()=>{
    // x=x+1;
    console.log(state);
    setState((prev)=>prev+1)
    


   }
  
  return (
    <div>
      <h1> {state}</h1>
      <button onClick={clickablefunction}>Add</button>
    </div>
  )
};


export default Usestate
