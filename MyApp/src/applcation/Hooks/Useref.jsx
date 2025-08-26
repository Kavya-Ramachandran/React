import React, { useEffect, useRef, useState } from 'react'

const Useref = () => {
    const [data, setdata] = useState(0);

    let refCount = useRef(0);

    function value() {
        setdata(data + 1);
        refCount.current = data;
    }
    return (
        <div>

            <h2>count:{data}, prev:{refCount.current}</h2>
            <button onClick={value}>add</button>
        </div>
    )
}


export default Useref
