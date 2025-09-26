import React, { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";
import { createCategory, updateCategory, deleteCategory } from "../services/categoryService";

const Categories = () => {
  const { data: initialCategories, loading } = useFetch("/categories");

  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (initialCategories) setCategories(initialCategories);
  }, [initialCategories]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (editingId) {
        await updateCategory(editingId, formData);
        setCategories(
          categories.map((c) =>
            c._id === editingId ? { ...c, ...formData } : c
          )
        );
        setEditingId(null);
      } else {
        const newCategoryResponse = await createCategory(formData);
        const newCategory = { ...formData, _id: newCategoryResponse.categoryId };
        setCategories([...categories, newCategory]);
      }
      setFormData({ name: "", description: "" });
    } catch (err) {
      console.error("Error creating/updating category:", err);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setFormData({ name: category.name, description: category.description || "" });
    setErrorMsg("");
  };

  const handleDelete = async (id) => {
    try {
      await deleteCategory(id);
      setCategories(categories.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Failed to delete category:", err);
    }
  };

  if (loading) {
    return <div className="page">Loading Categories...</div>;
  }

  return (
    <div className="page">
      <h2>Categories</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Category Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        {errorMsg && <div style={{ color: "red", marginBottom: "5px" }}>{errorMsg}</div>}
        <input
          placeholder="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 && (
            <tr>
              <td colSpan="3">No categories found</td>
            </tr>
          )}
          {categories.map((c) => (
            <tr key={c._id}>
              <td>{c.name}</td>
              <td>{c.description || "-"}</td>
              <td>
                <button onClick={() => handleEdit(c)}>Edit</button>
                <button onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Categories;
