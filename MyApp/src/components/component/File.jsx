import React, { useState } from 'react';
import Greetings from './Greetings';
import Userlist from './Userlist';

const File = () => {
  const [isLoggedin, setIsLoggedin] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [newUser, setNewUser] = useState('');
  const [users, setUsers] = useState([
    { id: 1, name: 'Kavya' },
    { id: 2, name: 'javascript' },
    { id: 3, name: 'React' }
  ]);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = (e) => {
    e.preventDefault();
    if (newUser.trim() === '') return;

    const newUserObj = {
      id: users.length + 1,
      name: newUser.trim()
    };

    setUsers([...users, newUserObj]);
    setNewUser('');
  };

  return (
    <div className='app'>
        <div style={{padding:'10px',display:"flex",justifyContent:"space-between",}}>
      <Greetings isLoggedin={isLoggedin} />
      <button style={{}}onClick={() => setIsLoggedin(prev => !prev)}>
        {isLoggedin ? 'Log Out' : 'Log In'}
        
      </button></div>

      {isLoggedin && (
        <div style={{width:'100%',display:'flex',justifyContent:'center',flexDirection:'column', gap:'10px',alignItems:'center'}}>
          <input style={{width:"fit-content"}}
            type="text"
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <form onSubmit={handleAddUser}>
            <input
              type="text"
              placeholder="Enter new user name"
              value={newUser}
              onChange={(e) => setNewUser(e.target.value)}
            />
            <button type="submit">Add User</button>
          </form>

          <Userlist users={filteredUsers} />
        </div>
      )}
    </div>
  );
};

export default File;
