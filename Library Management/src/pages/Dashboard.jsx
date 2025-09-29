import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "../assets/styles/dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    roles: 0,
    books: 0,
    authors: 0,
    categories: 0,
    history: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, rolesRes, booksRes, authorsRes, categoriesRes, historyRes] = await Promise.all([
          api.get("/users"),
          api.get("/roles"),
          api.get("/books"),
          api.get("/authors"),
          api.get("/categories"),
          api.get("/history"),
        ]);

        setStats({
          users: usersRes.data.length,
          roles: rolesRes.data.length,
          books: booksRes.data.length,
          authors: authorsRes.data.length,
          categories: categoriesRes.data.length,
          history: historyRes.data.length,
        });
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="page">
      <h2>Admin Dashboard</h2>
      <div className="dashboard-cards">
        <div className="card">
          <h3>Users</h3>
          <p>{stats.users}</p>
        </div>
        <div className="card">
          <h3>Roles</h3>
          <p>{stats.roles}</p>
        </div>
        <div className="card">
          <h3>Books</h3>
          <p>{stats.books}</p>
        </div>
        <div className="card">
          <h3>Authors</h3>
          <p>{stats.authors}</p>
        </div>
        <div className="card">
          <h3>Categories</h3>
          <p>{stats.categories}</p>
        </div>
        <div className="card">
          <h3>History</h3>
          <p>{stats.history}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
