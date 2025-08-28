import React, { useState, useEffect, useDeferredValue } from 'react';

function Deferred() {
  const [Users, setUsers] = useState([]);           
  const [search, setSearch] = useState('');         
  const DeferredValue = useDeferredValue(search);  

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch('https://fakestoreapi.com/users');
        const data = await response.json();
        setUsers(data); 
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }

    fetchUsers();
  }, []);



  const filteredUsers = Users.filter(user =>
    `${user.name.firstname}`.toLowerCase().includes(DeferredValue.toLowerCase())
  );

  return (
    <div >
      <h2>User List</h2>

      <input
        type="text"
        placeholder="Search users"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '0.5rem',
          width: '300px',
          marginBottom: '1rem',
          fontSize: '1rem',
        }}
      />


      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredUsers.map((user) => (
          <li
            key={user.id}
            
          >
            <strong>{user.name.firstname}</strong>
            <div>Email: {user.email}</div>
            <div>Phone: {user.phone}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Deferred;
