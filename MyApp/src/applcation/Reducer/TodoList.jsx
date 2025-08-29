import React from 'react';
import TodoItem from './Todo';

export default function TodoList({ todos, onToggle, onRemove, onEdit }) {
  if (todos.length === 0) return <p>No todos yet!</p>;

  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
