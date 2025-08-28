import React, { useReducer, useState } from 'react';
import { todoReducer, initialTodos } from './TodoReducer';
import TodoInput from './Todoinput';
import TodoList from './TodoList';
import './todo.css'

export default function TodoApp() {
    const [todos, dispatch] = useReducer(todoReducer, initialTodos);
    const [text, setText] = useState('');
    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        saveHistory();
        dispatch({ type: 'ADD_TODO', payload: text });
        setText('');
    };

    const handleToggle = (id) => {
        saveHistory();
        dispatch({ type: 'TOGGLE_TODO', payload: id });
    };

    const handleRemove = (id) => {
        saveHistory();
        dispatch({ type: 'REMOVE_TODO', payload: id });
    };

    const handleEdit = (id, newText) => {
        saveHistory();
        dispatch({ type: 'EDIT_TODO', payload: { id, text: newText } });
    };

    const handleMarkAll = () => {
        saveHistory();
        dispatch({ type: 'MARK_ALL' });
    };

    const handleClearCompleted = () => {
        saveHistory();
        dispatch({ type: 'CLEAR_COMPLETED' });
    };

    const handleUndo = () => {
        if (history.length > 0) {
            const prev = history[history.length - 1];
            setHistory(history.slice(0, -1));
            dispatch({ type: 'UNDO', payload: prev });
        }
    };

    const saveHistory = () => {
        setHistory([...history, todos]);
    };

    const filteredTodos = todos.filter(todo =>
        todo.text.toLowerCase().includes(search.toLowerCase())
    );
    if (filteredTodos.length > 1) {
        throw "Error get not add more than one task";
    }
    return (
        <div className="todo-container">
            <h2>To-Do List</h2>

            <TodoInput text={text} setText={setText} onAdd={handleAdd} />

            <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginBottom: 20, padding: '10px', width: '100%', borderRadius: 6, border: '1px solid #ccc' }}
            />

            <TodoList
                todos={filteredTodos}
                onToggle={handleToggle}
                onRemove={handleRemove}
                onEdit={handleEdit}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
                <button onClick={handleMarkAll}> Mark All</button>
                <button onClick={handleClearCompleted}> Clear Completed</button>
                <button onClick={handleUndo} disabled={history.length === 0}>
                    Undo
                </button>
            </div>
        </div>
    );
}
