import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import usersReducer from "../features/users/usersSlice";
import rolesReducer from "../features/roles/rolesSlice";
import booksReducer from "../features/books/booksSlice";
import authorsReducer from "../features/authors/authorsSlice";
import categoriesReducer from "../features/categories/categoriesSlice";
import historyReducer from "../features/history/historySlice";

const token = localStorage.getItem("token");
const role = localStorage.getItem("role");
const name = localStorage.getItem("name");

const preloadedState = {
  auth: {
    user: token ? { token, role, name } : null,
    loading: false,
    error: null,
  },
};
export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    roles: rolesReducer,
    books: booksReducer,
    authors: authorsReducer,
    categories: categoriesReducer,
    history: historyReducer,
  },
    preloadedState,

});
