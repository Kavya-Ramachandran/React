import React, { useState } from 'react';

function Useritem({ name }) {
  const [clicks,setClicks]=useState(0);

  return (
    <>
      <li style={{listStyleType:'none'}}>
        <br></br>
        {name} has Clicked {clicks} times<br></br><br></br>
        <button onClick={()=>setClicks(clicks + 1)}> Add </button>
      </li>
    </>
  );
}

export default Useritem;
