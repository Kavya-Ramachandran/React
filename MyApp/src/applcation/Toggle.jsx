import React from 'react'
import { useState } from 'react'

const Toggle = () => {
    const [State,setState]=useState({name:'',age:'',degree:''})
        const[Submitted,setSubmitted]=useState();

    const handleevent=(e)=>{
        const{name,value}=e.target;
        setState(prev=>({...prev,[name]:value}));
    };

     const handleKey=(e)=>{
        if(e.key=="Enter"){
            setSubmitted(State)
            setState({name:'',age:'',degree:''})
        }
     }
  return (
    <div>
      <h1>Enter your details</h1>
      <input type="text" name="name" value={State.name} onChange={handleevent} /><br></br>
      <input type="text" name="age" value={State.age} onChange={handleevent} /><br></br>
      <input type="text" name="degree" value={State.degree} onChange={handleevent} onKeyDown={handleKey}/><br></br>
    
        {Submitted &&(
            <div>
                <h4>Personal Details</h4>
                <p>name:{Submitted.name}</p>
                <p>Age:{Submitted.age}</p>
                <p>Degree:{Submitted.degree}</p>

            </div>
        )
        }
    
    </div>
  )
}

export default Toggle

// import React from 'react'
// import { useState } from 'react';

// const Toggle = () => {
//     const[isLoggedIn,setisLoggedIn]=useState(false);
    
//     const handleLogin=()=>{
//         setisLoggedIn(!isLoggedIn);
//     }
//   return (
//     <>
//     <div>
//       <h1>{isLoggedIn?"Welcome to the page":"Please Log in"}</h1>
//       <button onClick={handleLogin}>{isLoggedIn?"logout":"login"}</button>
//     </div>
//     <Nextcomponent/>
//     </>
//   )
// }

// export default Toggle


// const Nextcomponent = () => {
//     const [State,setState]=useState('');
//     const handleevent=(e)=>{
        
//         setState(e.target.value);
//     }

//   return (
//     <div>
//       <h3>It is for entering input as text</h3>
//       <input type="text" value={State} onChange={handleevent}></input>
//       <p>Your content is:{State}</p>
//     </div>
//   )
// }



