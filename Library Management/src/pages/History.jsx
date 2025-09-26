import React, { useState } from "react";
import useFetch from "../hooks/useFetch";
import { createHistory, updateHistory, deleteHistory } from "../services/historyService";

const History = () => {
  const { data: historyRecords, loading } = useFetch("/history");
  const { data: users } = useFetch("/users");
  const { data: books } = useFetch("/books");

  const [formData, setFormData] = useState({
    user_id: "",
    book_id: "",
    borrowed_date: "",
    return_date: "",
    status: ""
  });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateHistory(editingId, formData);
      setEditingId(null);
    } else {
      await createHistory(formData);
    }
    setFormData({
      user_id: "",
      book_id: "",
      borrowed_date: "",
      return_date: "",
      status: ""
    });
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
    await deleteHistory(id);
  };

  if (loading) return <div className="page">Loading History...</div>;

  return (
    <div className="page">
      <h2>History</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="User ID"
          name="user_id"
          value={formData.user_id}
          onChange={handleChange}
          required
        />
        <input
          placeholder="Book ID"
          name="book_id"
          value={formData.book_id}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="borrowed_date"
          value={formData.borrowed_date}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="return_date"
          value={formData.return_date}
          onChange={handleChange}
        />
        <input
          placeholder="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Book ID</th>
            <th>Borrowed Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {historyRecords.map((h) => (
            <tr key={h._id}>
              <td>{h.user_id}</td>
              <td>{h.book_id}</td>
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
