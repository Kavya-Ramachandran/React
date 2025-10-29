import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../assets/styles/navbar.css";

const Navbar = () => {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    console.log("role:", role);
    console.log("token:", token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("permissions");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">Library System</Link>
      </div>

      {token && role && (
        <>
          <ul className="navbar-links">
            {role === "admin" && (
              <>
                <li><Link to="/dashboard">Dashboard</Link></li>
                {/* <li><Link to="/roles">Roles</Link></li> */}
              </>
            )}
            {(role === "admin" || role === "staff") && <li><Link to="/users">Users</Link></li>}
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/authors">Authors</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/history">History</Link></li>
          </ul>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;
