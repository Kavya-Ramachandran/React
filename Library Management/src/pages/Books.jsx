import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBooks,
  addBook,
  editBook,
  removeBook,
} from "../features/books/booksSlice";
import {
  fetchAuthors,
  fetchAuthorById, 
} from "../features/authors/authorsSlice";
import { fetchCategories } from "../features/categories/categoriesSlice";
import { ROLE } from "../constants/stoargeValue";
import BookForm from "../components/books/BookForm";
import BooksTable from "../components/books/BooksTable";
import AuthorModal from "../components/authors/AuthorModal";

const BooksPage = () => {
  const dispatch = useDispatch();

  const { books, loading: booksLoading } = useSelector((state) => state.books);
  const { authors, author: selectedAuthor, loading: authorLoading } = useSelector((state) => state.authors);
  const { categories } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({ title: "", author_id: "", category_id: "", total_copies: 1, published_year: new Date().getFullYear() });
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthorModalOpen, setIsAuthorModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchAuthors());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleAuthorClick = async (id) => {
    await dispatch(fetchAuthorById(id));
    setIsAuthorModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "total_copies" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.author_id || !formData.category_id) {
      alert("Please select author and category");
      return;
    }
    try {
      if (editingId) await dispatch(editBook({ id: editingId, data: formData })).unwrap();
      else await dispatch(addBook(formData)).unwrap();

      setFormData({ title: "", author_id: "", category_id: "", total_copies: 1, published_year: new Date().getFullYear() });
      setEditingId(null);
      setIsModalOpen(false);
      dispatch(fetchBooks());
    } catch (err) {
      console.error("Error saving book:", err);
      alert("Failed to save book.");
    }
  };

  const handleEdit = (book) => {
    setEditingId(book._id);
    setFormData({ title: book.title || "", author_id: book.author?._id || "", category_id: book.category?._id || "", total_copies: book.total_copies || 1, published_year: book.published_year || new Date().getFullYear() });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try { await dispatch(removeBook(id)).unwrap(); dispatch(fetchBooks()); }
      catch (err) { console.error("Failed to delete book:", err); }
    }
  };

  if (booksLoading) return <div className="text-center mt-5">Loading Books...</div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Books</h2>
        {ROLE !== "student" && (
          <button className="btn btn-primary" onClick={() => { setEditingId(null); setFormData({ title: "", author_id: "", category_id: "", total_copies: 1, published_year: new Date().getFullYear() }); setIsModalOpen(true); }}>
            Add Book
          </button>
        )}
      </div>

      <BooksTable books={books} handleEdit={handleEdit} handleDelete={handleDelete} handleAuthorClick={handleAuthorClick} />
      {isModalOpen && <BookForm formData={formData} handleChange={handleChange} authors={authors} categories={categories} handleSubmit={handleSubmit} closeModal={() => setIsModalOpen(false)} editingId={editingId} />}
      {isAuthorModalOpen && <AuthorModal selectedAuthor={selectedAuthor} authorLoading={authorLoading} closeAuthorModal={() => setIsAuthorModalOpen(false)} />}
    </div>
  );
};

export default BooksPage;
