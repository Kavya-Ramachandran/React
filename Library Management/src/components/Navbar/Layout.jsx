import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Layout = () => {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("permissions");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="d-flex vh-100">
      <div
        className="offcanvas-lg offcanvas-start bg-light p-0 vh-100"
        tabIndex="-1"
        id="sidebar"
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title">Menu</h5>
          <button
            type="button"
            className="btn-close text-reset d-lg-none"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body p-3 pt-0">


          <ul className="nav flex-column mt-5">
            {role === "admin" && (
              <>
                <li className="nav-item mb-2">
                  <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                      "nav-link text-dark " +
                      (isActive ? "fw-bold bg-secondary rounded" : "")
                    }
                  >
                    <i className="bi bi-speedometer2 me-2"></i> Dashboard
                  </NavLink>
                </li>
                
              </>
            )}

            {(role === "admin" || role === "staff") && (
              <>
                <li className="nav-item mb-2">
                  <NavLink
                    to="/users"
                    className={({ isActive }) =>
                      "nav-link text-dark " +
                      (isActive ? "fw-bold bg-secondary rounded" : "")
                    }
                  >
                    <i className="bi bi-people me-2"></i> Users
                  </NavLink>
                </li>
                <li className="nav-item mb-2">
                  <NavLink
                    to="/categories"
                    className={({ isActive }) =>
                      "nav-link text-dark " +
                      (isActive ? "fw-bold bg-secondary rounded" : "")
                    }
                  >
                    <i className="bi bi-tags me-2"></i> Categories
                  </NavLink>
                </li>
              </>
            )}


            <li className="nav-item mb-2">
              <NavLink
                to="/books"
                className={({ isActive }) =>
                  "nav-link text-dark " +
                  (isActive ? "fw-bold bg-secondary rounded" : "")
                }
              >
                <i className="bi bi-book me-2"></i> Books
              </NavLink>
            </li>

            <li className="nav-item mb-2">
              <NavLink
                to="/authors"
                className={({ isActive }) =>
                  "nav-link text-dark " +
                  (isActive ? "fw-bold bg-secondary rounded" : "")
                }
              >
                <i className="bi bi-person me-2"></i> Authors
              </NavLink>
            </li>

            <li className="nav-item mb-2">
              <NavLink
                to="/history"
                className={({ isActive }) =>
                  "nav-link text-dark " +
                  (isActive ? "fw-bold bg-secondary rounded" : "")
                }
              >
                <i className="bi bi-clock-history me-2"></i> History
              </NavLink>
            </li>

            <li className="nav-item mt-4">
              <button className="btn btn-danger w-100" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex-grow-1 d-flex flex-column">
        <nav className="navbar navbar-dark bg-dark px-3">
          <span className="navbar-brand mb-0 h1">Library System</span>
          {token && role && (
            <div className="d-flex align-items-center text-light ms-auto">
              <i className="bi bi-person-circle me-2"></i>
              <span>{user?.name || role}</span>
            </div>
          )}
        </nav>

        <div className="p-4 flex-grow-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
