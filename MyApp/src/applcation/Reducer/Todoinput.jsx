import React from 'react';

export default function TodoInput({ text, setText, onAdd }) {
  return (
    <form onSubmit={onAdd}>
      <input
        type="text"
        placeholder="Enter new task"
        value={text}
        onChange={(e) => setText(e.target.value)}
                style={{ padding: '8px', width: '70%' }}

      />
      <button type="submit" style={{ padding: '8px 16px', marginLeft: 10 }}>Add</button>
    </form>
  );
}

