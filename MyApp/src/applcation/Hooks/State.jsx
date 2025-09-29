import React, { useState } from 'react'

const State = () => {

    // const [count,setcount]=useState(0);  
    const[username,setusername]=useState("");
    const[password,setpassword]=useState("");
    const handleclick=()=>{
        e.preventdefault();
        if(!username||!password){
            alert("Fill the required fields");
            return;
        }
       console.log(username);
       console.log(password);       
    }

    return (
        <form>
        <div>
            <label>Username</label>
            <input 
            type="text"
            value={username}
            onChange={ (e)=>setusername(e.target.value)}></input>
        </div>
        <div>
            <label>Password:</label>
             <input 
            type="text"
            value={password}
            
            onChange={ (e)=>setpassword(e.target.value)}></input>
        </div>
        <button onClick={handleclick}>Login</button>
        </form>
   
  )
}

export default State
