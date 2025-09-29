import React, { useState } from 'react'

const Basics = () => {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>{count}</p>
            <Button setCount={setCount} />
        </div>
    )
}

const Button = ({ setCount }) => {
    return (
        <button onClick={()=>setCount((prev)=>prev + 1)}>update</button>
    )
}

export default Basics

