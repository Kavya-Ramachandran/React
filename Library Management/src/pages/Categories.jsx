import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "../features/categories/categoriesSlice";
import CategoriesTable from "../components/categories/CategoriesTable";
import CategoriesModal from "../components/categories/CategoriesModal";

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({ name: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const validateForm = () => {
    const duplicateName = categories.find(
      (c) =>
        c.name.toLowerCase() === formData.name.trim().toLowerCase() &&
        c._id !== editingId
    );
    if (duplicateName) {
      setErrorMsg("This category name already exists!");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingId) {
      dispatch(editCategory({ id: editingId, category: formData }));
    } else {
      dispatch(addCategory(formData));
    }

    setFormData({ name: "", description: "" });
    setEditingId(null);
    setShowModal(false);
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setFormData({ name: category.name, description: category.description || "" });
    setShowModal(true);
    setErrorMsg("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      dispatch(removeCategory(id));
    }
  };

  const openModal = () => {
    setFormData({ name: "", description: "" });
    setEditingId(null);
    setShowModal(true);
    setErrorMsg("");
  };

  const closeModal = () => setShowModal(false);

  if (loading) return <div className="page">Loading Categories...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Categories</h2>
        <button className="btn btn-primary" onClick={openModal}>
          + Add Category
        </button>
      </div>

      <CategoriesModal
        show={showModal}
        handleClose={closeModal}
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        errorMsg={errorMsg}
      />

      <CategoriesTable
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default CategoriesPage;
