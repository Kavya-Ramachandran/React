import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/"); 
  };

  return (
    <nav>
      <Link to="/authors">Authors</Link> | 
      <Link to="/books">Books</Link> | 
      <Link to="/categories">Categories</Link> | 
      <Link to="/history">History</Link> | 
      <Link to="/users">Users</Link> | 
      <Link to="/roles">Roles</Link> | 
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#f44336",
          color: "#fff",
          border: "none",
          padding: "5px 10px",
          borderRadius: "4px",
          cursor: "pointer",
          marginLeft: "10px"
        }}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
  