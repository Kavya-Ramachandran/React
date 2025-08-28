export const initialTodos = [];

export function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];

    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );

    case 'REMOVE_TODO':
      return state.filter(todo => todo.id !== action.payload);

    case 'EDIT_TODO':
      return state.map(todo =>
        todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo
      );

    case 'MARK_ALL':
      return state.map(todo => ({ ...todo, completed: true }));

    case 'CLEAR_COMPLETED':
      return state.filter(todo => !todo.completed);

    case 'UNDO':
      return action.payload; 

    default:
      return state;
  }
}