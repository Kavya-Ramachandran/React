import React from 'react';
import Useritem from './Useritem';

function Userlist({ users }) {
  return (
    <ul>
      {users.map(user => (
        <Useritem key={user.id} name={user.name} />
      ))}
    </ul>
  );
}

export default Userlist;
