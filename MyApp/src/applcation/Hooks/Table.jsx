import React, { useState, useEffect } from 'react'
import './table.css'
const Table = () => {

    const [User, setUser] = useState([]);
    useEffect(() => {
        fetch('https://fakestoreapi.com/users')
            .then((res) => {
                if (!res.ok) {
                    throw new Error(res.StatusText)
                }
                return res.json();
            })
            .then((data) => {
                setUser(data)
            }).catch((error) => {
                console.log(error)
            })
    }, [])
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>firstname</th>
                        <th>lastname</th>
                        <th>Username</th>
                        <th>email</th>
                    </tr>
                </thead>
                <tbody>
                    {User.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name.firstname}</td>
                            <td>{user.name.lastname}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Table
