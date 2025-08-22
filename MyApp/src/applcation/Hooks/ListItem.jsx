import React, { useEffect, useState } from 'react'

const ListItem = ({ getvalues }) => {
    const [items, setitems] = useState([]);
    useEffect(() => {
        setitems(getvalues)
    }, [getvalues])
    return (
        <div>
            {items.map((item, index) => <p key={index}>{item}</p>)}
        </div>
    )
}

export default ListItem
