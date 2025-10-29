import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, addCategory, editCategory, removeCategory } from "../features/categories/categoriesSlice";
import "../assets/styles/page.css";
import { ROLE } from "../constants/stoargeValue";
import { checkPermissions } from "../utilities/checkPermissions";

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const { categories, loading } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({ name: "", description: "" });
  const [editingId, setEditingId] = useState(null);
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
      setEditingId(null);
    } else {
      dispatch(addCategory(formData));
    }

    setFormData({ name: "", description: "" });
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setFormData({ name: category.name, description: category.description || "" });
    setErrorMsg("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      dispatch(removeCategory(id));
    }
  };

  if (loading) return <div className="page">Loading Categories...</div>;

  return (
    <div className="page">
      <h2>Categories</h2>

    
      {ROLE !== "student" && <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Category Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        {errorMsg && <div style={{ color: "red" }}>{errorMsg}</div>}
        <input
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>}

    
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            {ROLE !== "student" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="3">No categories found</td>
            </tr>
          ) : (
            categories.map((c, index) => (
              <tr key={c._id || index}>
                <td>{c.name}</td>
                <td>{c.description || "-"}</td>
                {ROLE !== "student" && <td>
                  <button onClick={() => handleEdit(c)}>Edit</button>
                  {checkPermissions("delete") &&<button onClick={() => handleDelete(c._id)}>Delete</button>}
                </td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CategoriesPage;
