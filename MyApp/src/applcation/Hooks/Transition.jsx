import React, { useEffect, useState, useTransition } from 'react'

const Transition = () => {

    const [Search, setSearch] = useState('')
    const [list, setlist] = useState([])

    useEffect(() => {
        startTransition(()=>{
            let tem = Array.from({ length: 100_000 }, (_, i) => {
                return `item: ${i + 1}`
            })
            console.log(tem);
    
            setlist(tem);
        })
    }, [])

    const [isPending,startTransition]=useTransition();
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
            <h1> Transition</h1>
            <input type='text'
                value={Search}
                placeholder='Search'
                onChange={handleSearch}
            ></input>
            <>
                {
                    isPending?
                    <div>Loading...</div>:
                    filtered.map((item, index) => <p key={index} >{item}</p>)
                }
            </>
        </div>
    )

}
export default Transition
