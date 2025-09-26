import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    author_id: "",
    category_id: "",
    published_year: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const [booksRes, authorsRes, categoriesRes] = await Promise.all([
        api.get("/books"),
        api.get("/authors"),
        api.get("/categories"),
      ]);

      setBooks(
        booksRes.data.map((b) => ({
          ...b,
          _id: b._id.toString(),
          author_id: b.author_id?.toString(),
          category_id: b.category_id?.toString(),
        }))
      );
      setAuthors(
        authorsRes.data.map((a) => ({
          ...a,
          _id: a._id.toString(),
        }))
      );
      setCategories(
        categoriesRes.data.map((c) => ({
          ...c,
          _id: c._id.toString(),
        }))
      );
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(""); 
  };

  const validateBookTitle = () => {
    const duplicate = books.find(
      (b) =>
        b.title.trim().toLowerCase() === formData.title.trim().toLowerCase() &&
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
      const payload = {
        ...formData,
        published_year: formData.published_year
          ? Number(formData.published_year)
          : null,
      };

      if (editingId) {
        await api.put(`/books/${editingId}`, payload);
        setEditingId(null);
      } else {
        await api.post("/books", payload);
      }

      setFormData({
        title: "",
        author_id: "",
        category_id: "",
        published_year: "",
      });
      fetchBooks();
    } catch (err) {
      console.error("Error saving book:", err);
    }
  };

  const handleEdit = (book) => {
    setEditingId(book._id);
    setFormData({
      title: book.title,
      author_id: book.author_id || "",
      category_id: book.category_id || "",
      published_year: book.published_year || "",
    });
    setErrorMsg("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/books/${id}`);
      fetchBooks();
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  if (loading) return <div className="page">Loading Books...</div>;

  return (
    <div className="page">
      <h2>Books</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        {errorMsg && (
          <div style={{ color: "red", marginTop: "5px" }}>{errorMsg}</div>
        )}

        <select
          name="author_id"
          value={formData.author_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Author</option>
          {authors.map((a) => (
            <option key={a._id} value={a._id}>
              {a.name}
            </option>
          ))}
        </select>

        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="published_year"
          placeholder="Published Year"
          value={formData.published_year}
          onChange={handleChange}
        />

        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Published Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 && (
            <tr>
              <td colSpan="5">No books found</td>
            </tr>
          )}
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>
                {authors.find((a) => a._id === b.author_id)?.name || "Unknown"}
              </td>
              <td>
                {categories.find((c) => c._id === b.category_id)?.name ||
                  "Unknown"}
              </td>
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
