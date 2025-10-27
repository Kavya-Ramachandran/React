import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks, addBook, editBook, removeBook } from "../features/books/booksSlice";
import { fetchAuthors } from "../features/authors/authorsSlice";
import { fetchCategories } from "../features/categories/categoriesSlice";
import "../assets/styles/page.css";
import { ROLE } from "../constants/stoargeValue";

const BooksPage = () => {
  const dispatch = useDispatch();
  const { books, loading: booksLoading } = useSelector((state) => state.books);
  const { authors } = useSelector((state) => state.authors);
  const { categories } = useSelector((state) => state.categories);


  const [formData, setFormData] = useState({
    title: "",
    author_id: "",
    category_id: "",
    total_copies: 1,
    published_year: new Date().getFullYear(),
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchAuthors());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "total_copies" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.author_id || !formData.category_id) {
      alert("Please select author and category");
      return;
    }

    try {
      if (editingId) {
        await dispatch(editBook({ id: editingId, data: formData })).unwrap();
        setEditingId(null);
      } else {
        await dispatch(addBook(formData)).unwrap();
      }
      setFormData({
        title: "",
        author_id: "",
        category_id: "",
        total_copies: 1,
        published_year: new Date().getFullYear(),
      });
      dispatch(fetchBooks());
    } catch (err) {
      console.error("Error saving book:", err);
      alert("Failed to save book. Check console.");
    }
  };

  const handleEdit = (book) => {
    setEditingId(book._id);
    setFormData({
      title: book.title || "",
      author_id: book.author?._id || "",
      category_id: book.category?._id || "",
      total_copies: book.total_copies || 1,
      published_year: book.published_year || new Date().getFullYear(),
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await dispatch(removeBook(id)).unwrap();
        dispatch(fetchBooks());
      } catch (err) {
        console.error("Failed to delete book:", err);
      }
    }
  };

  if (booksLoading) return <div className="page">Loading Books...</div>;

  return (
    <div className="page">
      <h2> Books</h2>

      {ROLE !== "student" && <form onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />

        <select name="author_id" value={formData.author_id} onChange={handleChange} required>
          <option value="">Select Author</option>
          {authors?.map((a) => (
            <option key={a._id} value={a._id}>{a.name}</option>
          ))}
        </select>

        <select name="category_id" value={formData.category_id} onChange={handleChange} required>
          <option value="">Select Category</option>
          {categories?.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>


        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>}

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            {ROLE !== "student" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {books?.length === 0 ? (
            <tr><td colSpan="6">No books found</td></tr>
          ) : (
            books.map((b) => (
              <tr key={b._id}>
                <td>{b.title}</td>
                <td>{b.author?.name || "-"}</td>
                <td>{b.category?.name || "-"}</td>
                {ROLE !== "student" && <td>
                  <button onClick={() => handleEdit(b)}>Edit</button>
                  {checkPermissions("delete") && <button onClick={() => handleDelete(b._id)}>Delete</button>}
                </td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BooksPage;
