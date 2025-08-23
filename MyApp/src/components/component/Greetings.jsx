import React from 'react'

const Greetings = ({isLoggedin}) => {

  return (
    
      <h1 style={{margin:'0'}}>{isLoggedin?"Welcome to my page":"Can you please log in"}</h1>
    
  )
}

export default Greetings
