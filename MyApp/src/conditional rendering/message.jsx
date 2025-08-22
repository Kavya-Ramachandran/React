import React from 'react';


const Message = () => {
    const isLoggedIn=false;
  return (
    <div>
      {isLoggedIn? <h1>"Welcome back"</h1>:<h1>"You didnt logged in"</h1>}
    </div>
  )
}

export default Message
