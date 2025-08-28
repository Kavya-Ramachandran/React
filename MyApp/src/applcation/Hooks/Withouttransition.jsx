import React, { useEffect, useState } from 'react'

const Withouttransition = () => {

    const [Search, setSearch] = useState('')
    const [list, setlist] = useState([])

    useEffect(() => {
        let tem = Array.from({ length: 100000 }, (_, i) => {
            return `item: ${i + 1}`
        })
        console.log(tem);

        setlist(tem);
    }, [])
    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
    }
    const filtered = list?.filter((item) => {
        return item.toLowerCase().includes(Search.toLowerCase())
    });
    console.log(filtered);
    
    return (
        <div>
            <h1>without transition</h1>
            <input type='text'
                value={Search}
                placeholder='Search'
                onChange={handleSearch}
            ></input>
            <>
                {
                    filtered.map((item, index) => <p key={index} >{item}</p>)
                }
            </>
        </div>
    )

}
export default Withouttransition
