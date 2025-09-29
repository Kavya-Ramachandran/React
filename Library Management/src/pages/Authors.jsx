import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";
import page from '../assets/styles/page.css'

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", bio: "" });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchAuthors = async () => {
    setLoading(true);
    try {
      const res = await api.get("/authors");
      setAuthors(res.data);
    } catch (err) {
      console.error("Failed to fetch authors:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(""); 
  };

  const validateAuthorName = () => {
    const duplicate = authors.find(
      (a) =>
        a.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
        a._id !== editingId
    );

    if (duplicate) {
      setErrorMsg("This author name already exists!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAuthorName()) return;

    try {
      if (editingId) {
        await api.put(`/authors/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post("/authors", formData);
      }
      setFormData({ name: "", bio: "" });
      fetchAuthors();
    } catch (err) {
      console.error("Error saving author:", err);
    }
  };

  const handleEdit = (author) => {
    setEditingId(author._id);
    setFormData({ name: author.name, bio: author.bio || "" });
    setErrorMsg("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/authors/${id}`);
      fetchAuthors();
    } catch (err) {
      console.error("Error deleting author:", err);
    }
  };

  if (loading) return <div className="page">Loading Authors...</div>;

  return (
    <div className="page">
      <h2>Authors</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Author Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        {errorMsg && (
          <div style={{ color: "red", marginTop: "5px" }}>{errorMsg}</div>
        )}
        <input
          type="text"
          name="bio"
          placeholder="Bio"
          value={formData.bio}
          onChange={handleChange}
        />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Bio</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {authors.length === 0 && (
            <tr>
              <td colSpan="3">No authors found</td>
            </tr>
          )}
          {authors.map((a) => (
            <tr key={a._id}>
              <td>{a.name}</td>
              <td>{a.bio}</td>
              <td>
                <button onClick={() => handleEdit(a)}>Edit</button>
                <button onClick={() => handleDelete(a._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Authors;
