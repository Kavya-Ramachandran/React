import React, { useContext } from 'react';
import { UserContext } from './Usercontext';
import './userlist.css';

const UserList = () => {
  const { state, dispatch } = useContext(UserContext);
  const { users } = state;

  if (!users.length) return <p>No users added yet.</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          <span>{user.name} — {user.email}</span>
          <div>
            <button onClick={() => dispatch({ type: 'START_EDIT', payload: user })}>Edit</button>
            <button onClick={() => dispatch({ type: 'DELETE_USER', payload: user.id })}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default UserList;
