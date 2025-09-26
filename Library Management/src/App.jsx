import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import Categories from "./pages/Categories";
import History from "./pages/History";


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={
            <Login />
            } />
        <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
        <Route path="/users" element={
            <ProtectedRoute><Users /></ProtectedRoute>
            } />
        <Route path="/roles" element={
            <ProtectedRoute><Roles /></ProtectedRoute>
            } />
        <Route path="/books" element={
            <ProtectedRoute><Books /></ProtectedRoute>
            } />
        <Route path="/authors" element={
            <ProtectedRoute><Authors /></ProtectedRoute>
            } />
        <Route path="/categories" element={
            <ProtectedRoute><Categories /></ProtectedRoute>
            } />
        <Route path="/history" element={
            <ProtectedRoute><History /></ProtectedRoute>
            } />
            
      </Routes>
    </Router>
  );
};

export default App;
