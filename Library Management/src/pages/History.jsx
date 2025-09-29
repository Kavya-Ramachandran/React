import React, { useState, useEffect } from "react";
import { createHistory, updateHistory, deleteHistory } from "../services/historyService";
import api from "../api/axiosConfig";

const History = () => {
  const [historyRecords, setHistory] = useState([]);
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    user_id: "",
    book_id: "",
    borrowed_date: "",
    return_date: "",
    status: ""
  });
  const [editingId, setEditingId] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [histRes, usersRes, booksRes] = await Promise.all([
        api.get("/history"),
        api.get("/users"),
        api.get("/books"),
      ]);
      setHistory(histRes.data);
      setUsers(usersRes.data);
      setBooks(booksRes.data);
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateHistory(editingId, formData);
      } else {
        await createHistory(formData);
      }
      setFormData({ user_id: "", book_id: "", borrowed_date: "", return_date: "", status: "" });
      setEditingId(null);
      await fetchAll(); 
    } catch (err) {
      console.error("Failed to create/update history:", err);
    }
  };


  const handleEdit = (record) => {
    setEditingId(record._id);
    setFormData({
      user_id: record.user_id,
      book_id: record.book_id,
      borrowed_date: record.borrowed_date?.split("T")[0] || "",
      return_date: record.return_date?.split("T")[0] || "",
      status: record.status
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteHistory(id);
      await fetchAll(); 
    } catch (err) {
      console.error("Failed to delete history:", err);
    }
  };

  if (loading) return <div className="page">Loading History...</div>;

  return (
    <div className="page">
      <h2>History</h2>
      <form onSubmit={handleSubmit}>
        <select name="user_id" value={formData.user_id} onChange={handleChange} required>
          <option value="">Select User</option>
          {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
        </select>

        <select name="book_id" value={formData.book_id} onChange={handleChange} required>
          <option value="">Select Book</option>
          {books.map(b => <option key={b._id} value={b._id}>{b.title}</option>)}
        </select>

        <input type="date" name="borrowed_date" value={formData.borrowed_date} onChange={handleChange} required />
        <input type="date" name="return_date" value={formData.return_date} onChange={handleChange} />
        <input placeholder="Status" name="status" value={formData.status} onChange={handleChange} required />

        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Borrowed Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {historyRecords.map(h => (
            <tr key={h._id}>
              <td>{h.user_name}</td>
              <td>{h.book_name}</td>
              <td>{h.borrowed_date?.split("T")[0]}</td>
              <td>{h.return_date?.split("T")[0] || "-"}</td>
              <td>{h.status}</td>
              <td>
                <button onClick={() => handleEdit(h)}>Edit</button>
                <button onClick={() => handleDelete(h._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;
