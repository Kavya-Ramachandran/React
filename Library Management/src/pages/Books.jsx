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
import EditIcons from "../components/Icons/EditIcons";
import DeleteIcons from "../components/Icons/DeleteIcons";
import { checkPermissions } from "../utilities/checkPermissions";

const BooksPage = () => {
  const dispatch = useDispatch();

  const { books, loading: booksLoading } = useSelector((state) => state.books);
  const { authors, author: selectedAuthor, loading: authorLoading } = useSelector(
    (state) => state.authors
  );
  const { categories } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({
    title: "",
    author_id: "",
    category_id: "",
    total_copies: 1,
    published_year: new Date().getFullYear(),
  });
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

  const closeAuthorModal = () => setIsAuthorModalOpen(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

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
      setEditingId(null);
      closeModal();
      dispatch(fetchBooks());
    } catch (err) {
      console.error("Error saving book:", err);
      alert("Failed to save book.");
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
    openModal();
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

  if (booksLoading) return <div className="text-center mt-5">Loading Books...</div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Books</h2>
        {ROLE !== "student" && (
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingId(null);
              setFormData({
                title: "",
                author_id: "",
                category_id: "",
                total_copies: 1,
                published_year: new Date().getFullYear(),
              });
              openModal();
            }}
          >
            Add Book
          </button>
        )}
      </div>

      <table className="table table-bordered table-striped align-middle">
        <thead className="table-light">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Total Copies</th>
            <th>Year</th>
            {ROLE !== "student" && (
              <th className="text-center" style={{ width: "120px" }}>
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {books?.length > 0 ? (
            books.map((b) => (
              <tr key={b._id}>
                <td>{b.title}</td>
                <td>
                  {b.author ? (
                    <button
                      className="btn btn-link p-0 text-primary text-decoration-none"
                      onClick={() => handleAuthorClick(b.author._id)}
                    >
                      {b.author.name}
                    </button>
                  ) : (
                    "-"
                  )}
                </td>
                <td>{b.category?.name || "-"}</td>
                <td>{b.total_copies}</td>
                <td>{b.published_year}</td>
                {ROLE !== "student" && (
                  <td className="text-center">
                    <EditIcons handleEdit={() => handleEdit(b)} />
                    {checkPermissions("delete") && (
                      <DeleteIcons handleDelete={() => handleDelete(b._id)} />
                    )}
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={ROLE !== "student" ? 6 : 5} className="text-center">
                No books found
              </td>
            </tr>
          )}
        </tbody>
      </table>


      {isModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editingId ? "Edit Book" : "Add Book"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeModal}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Author</label>
                      <select
                        name="author_id"
                        value={formData.author_id}
                        onChange={handleChange}
                        className="form-select"
                        required
                      >
                        <option value="">Select Author</option>
                        {authors.map((a) => (
                          <option key={a._id} value={a._id}>
                            {a.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Category</label>
                      <select
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleChange}
                        className="form-select"
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Total Copies</label>
                      <input
                        type="number"
                        name="total_copies"
                        value={formData.total_copies}
                        onChange={handleChange}
                        className="form-control"
                        min="1"
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Published Year</label>
                      <input
                        type="number"
                        name="published_year"
                        value={formData.published_year}
                        onChange={handleChange}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingId ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {isAuthorModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Author Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeAuthorModal}
                ></button>
              </div>
              <div className="modal-body">
                {authorLoading ? (
                  <p>Loading...</p>
                ) : selectedAuthor ? (
                  <>
                    <h5>{selectedAuthor.name}</h5>
                    <p>
                      <strong>Bio:</strong>{" "}
                      {selectedAuthor.bio || "No bio available."}
                    </p>
                  </>
                ) : (
                  <p>No author data available.</p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeAuthorModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BooksPage;
