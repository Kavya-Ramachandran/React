import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchHistory,
  createHistory,
  updateHistory,
  deleteHistory,
} from "../features/history/historySlice";
import { fetchUsers } from "../features/users/usersSlice";
import { fetchBooks } from "../features/books/booksSlice";
import "../assets/styles/page.css";

const HistoryPage = () => {
  const dispatch = useDispatch();
  const { historyRecords, loading } = useSelector((state) => state.history);
  const { users } = useSelector((state) => state.users);
  const { books } = useSelector((state) => state.books);

  const [formData, setFormData] = useState({
    user_id: "",
    book_id: "",
    borrowed_date: "",
    return_date: "",
    status: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchHistory());
    dispatch(fetchUsers());
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      dispatch(updateHistory({ id: editingId, data: formData }));
      setEditingId(null);
    } else {
      dispatch(createHistory(formData));
    }
    setFormData({
      user_id: "",
      book_id: "",
      borrowed_date: "",
      return_date: "",
      status: "",
    });
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setFormData({
      user_id: record.user_id || "",
      book_id: record.book_id || "",
      borrowed_date: record.borrowed_date?.split("T")[0] || "",
      return_date: record.return_date?.split("T")[0] || "",
      status: record.status || "",
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteHistory(id));
  };

  if (loading) return <div className="page">Loading History...</div>;

  return (
    <div className="page">
      <h2>History</h2>

      <form onSubmit={handleSubmit}>
        <select name="user_id" value={formData.user_id} onChange={handleChange} required>
          <option value="">Select User</option>
          {users?.map((u) => (
            <option key={u._id} value={u._id}>{u.name}</option>
          ))}
        </select>

        <select name="book_id" value={formData.book_id} onChange={handleChange} required>
          <option value="">Select Book</option>
          {books?.map((b) => (
            <option key={b._id} value={b._id}>{b.title}</option>
          ))}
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
          {historyRecords?.map((h) => (
            <tr key={h._id}>
              <td>{h.user_name || "Unknown"}</td>
              <td>{h.book_name || "Unknown"}</td>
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

export default HistoryPage;
