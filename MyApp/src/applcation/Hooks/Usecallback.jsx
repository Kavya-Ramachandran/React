import React, { useCallback, useMemo, useState } from 'react'
import ListItem from './ListItem';

const Usecallback = () => {
    const [num, setnum] = useState(0);
    const [dark, setdark] = useState(false);

    const getvalues = useCallback(() => {
        return [num + 1, num + 2, num + 3];
    }, [num]);
    const theme = {
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black",
    }
    return (
        <div>
            <input type="num" value={num} onChange={(e) => {
                setnum(e.target.value)
            }} />
            <button onClick={() => {
                setdark((curr) => !curr)
            }}>button to toggle</button>
            <ListItem getvalues={getvalues}/>
        </div>
    )
}

export default Usecallback
