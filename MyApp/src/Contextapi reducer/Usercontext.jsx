import React, { createContext, useReducer } from 'react';
import { validationSchema } from './ValidationSchema';

export const UserContext = createContext();

const initialState = {
  users: [],
  formData: {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  },
  errors: {},
  isEditing: false,
  editableUser: null, 
};

const validateField = (field, value, formData) => {
  const rule = validationSchema[field];
  if (!rule) return null;
  if (rule.required && !value.trim()) return rule.required;
  if (rule.validate) {
    const valid = rule.validate(value, formData);
    return valid === true ? null : valid;
  }
  return null;
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
        errors: {
          ...state.errors,
          [action.field]: validateField(action.field, action.value, state.formData)
        }
      };

    case 'START_EDIT':
      return {
        ...state,
        isEditing: true,
        editableUser: action.payload,
        formData: {
          name: action.payload.name,
          email: action.payload.email,
          password: action.payload.password,
          confirmPassword: action.payload.password
        },
        errors: {}
      };

    case 'CANCEL_EDIT':
      return {
        ...initialState
      };

    case 'SUBMIT_FORM':
      return {
        ...initialState,
        users: [...state.users, { ...state.formData, id: Date.now() }]
      };

    case 'UPDATE_USER':
      return {
        ...initialState,
        users: state.users.map(u =>
          u.id === state.editableUser.id ? { ...u, ...state.formData } : u
        )
      };

    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter(u => u.id !== action.payload)
      };

    default:
      return state;
  }
};

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <UserContext.Provider value={{ state, dispatch }}>{children}</UserContext.Provider>;
};
