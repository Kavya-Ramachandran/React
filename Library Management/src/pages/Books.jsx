import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    author_id: "",
    category_id: "",
    published_year: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [booksRes, authorsRes] = await Promise.all([
          api.get("/books"),
          api.get("/authors"),
        ]);
        setBooks(booksRes.data);
        setAuthors(authorsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const validateBookTitle = () => {
    const duplicate = books.find(
      (b) =>
        b.title.toLowerCase() === formData.title.toLowerCase() &&
        b._id !== editingId
    );
    if (duplicate) {
      setErrorMsg("This book title already exists!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateBookTitle()) return;

    try {
      if (editingId) {
        await api.put(`/books/${editingId}`, formData);
      } else {
        await api.post("/books", formData);
      }
      setFormData({ title: "", author_id: "", published_year: "" });
      setEditingId(null);
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (book) => {
    setEditingId(book._id);
    setFormData({
      title: book.title,
      author_id: book.author_id,
      published_year: book.published_year,
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/books/${id}`);
    setBooks(books.filter((b) => b._id !== id));
  };

  if (loading) return <div className="page">Loading Books...</div>;

  return (
    <div className="page">
      <h2>Books</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <select
          name="author_id"
          value={formData.author_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Author</option>
          {authors.map((a) => (
            <option key={a._id} value={a._id}>{a.name}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Published Year"
          name="published_year"
          value={formData.published_year}
          onChange={handleChange}
        />
        {errorMsg && <div style={{ color: "red" }}>{errorMsg}</div>}
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Published Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author_name}</td>
              <td>{b.published_year}</td>
              <td>
                <button onClick={() => handleEdit(b)}>Edit</button>
                <button onClick={() => handleDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Books;
