import React, { useState } from 'react';

export default function TodoItem({ todo, onToggle, onRemove, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editText.trim()) return;
    onEdit(todo.id, editText.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <li>
      {isEditing ? (
        <form onSubmit={handleEditSubmit} style={{ flexGrow: 1, marginRight: 10 }}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        </form>
      ) : (
        <span
          onClick={() => onToggle(todo.id)}
          className={todo.completed ? 'completed' : ''}
        >
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <>
          <button type="button" onClick={handleEditSubmit} className="save-btn">Save</button>
          <button type="button" onClick={handleCancel} className="cancel-btn">Cancel</button>
        </>
      ) : (
        <>
          <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
          <button type="button" onClick={() => onRemove(todo.id)} className="remove-btn">Delete</button>
        </>
      )}
    </li>
  );
}
