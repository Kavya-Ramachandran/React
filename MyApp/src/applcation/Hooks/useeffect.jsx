import React, { useCallback, useState } from 'react'
import { Usestate } from './Usestate';
import { useEffect } from 'react';

const Useeffect = () => {

    const [State, setState] = useState(200);

    const handleadd = () => {
        setState((prev) => prev + 1)

    }
    useEffect(() => {
        console.log("fromuseeffect")
    }, [State])
    return (
        <div>
            <button onClick={handleadd}>Add</button>
            <h2 >{State}</h2>
        </div>
    )
}

export default Useeffect
