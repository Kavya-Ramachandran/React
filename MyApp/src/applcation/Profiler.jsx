import React, { Profiler, useEffect, useMemo, useState } from 'react';

const generateLargeDataSet = () => {
  const data = [];
  for (let i = 0; i < 1000; i++) {
    data.push({
      id: i,
      name: `User ${i}`,
      email: `user${i}@example.com`,
    });
  }
  return data;
};

const UserList = ({ users }) => {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <strong>{user.name}</strong> - {user.email}
        </li>
      ))}
    </ul>
  );
};

const FilterableUserList = () => {
  const [query, setQuery] = useState('');
  const [allUsers] = useState(() => generateLargeDataSet());

  const filteredUsers = useMemo(() => {
    return allUsers.filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, allUsers]);

  return (
    <div>
      <h2>Search Users</h2>
      <input
        type="text"
        value={query}
        placeholder="Search by name..."
        onChange={(e) => setQuery(e.target.value)}
      />
      <UserList users={filteredUsers} />
    </div>
  );
};

function onRenderCallback(
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime,
  interactions
) {
  console.log(` Profiler (${id}) - ${phase}`);
  console.log(` Actual render time: ${actualDuration.toFixed(2)}ms`);
  console.log(` Estimated base duration: ${baseDuration.toFixed(2)}ms`);
  console.log(` Start time: ${startTime}`);
  console.log(` Commit time: ${commitTime}`);
  console.log(' Interactions:', interactions);
}

export default function ProfilerExample() {
  return (
    <div style={{ padding: 20 }}>
      <h1>React Profiler Example: User List</h1>
      <Profiler id="UserListProfiler" onRender={onRenderCallback}>
        <FilterableUserList />
      </Profiler>
    </div>
  );
}
