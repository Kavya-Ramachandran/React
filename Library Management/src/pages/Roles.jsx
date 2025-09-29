import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ role_name: "" });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await api.get("/roles");
      setRoles(res.data);
    } catch (err) {
      console.error("Failed to fetch roles:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(""); 
  };

  const validateRoleName = () => {
    const duplicate = roles.find(
      (r) =>
        r.role_name.toLowerCase() === formData.role_name.trim().toLowerCase() &&
        r._id !== editingId
    );
    if (duplicate) {
      setErrorMsg("This role name already exists!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateRoleName()) return;

    try {
      if (editingId) {
        await api.put(`/roles/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post("/roles", formData);
      }
      setFormData({ role_name: "" });
      fetchRoles(); 
    } catch (err) {
      console.error("Error creating/updating role:", err);
    }
  };

  const handleEdit = (role) => {
    setEditingId(role._id);
    setFormData({ role_name: role.role_name });
    setErrorMsg("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/roles/${id}`);
      fetchRoles(); 
    } catch (err) {
      console.error("Error deleting role:", err);
    }
  };

  if (loading) return <div className="page">Loading Roles...</div>;

  return (
    <div className="page">
      <h2>Roles</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Role Name"
          name="role_name"
          value={formData.role_name}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
        {errorMsg && <div style={{ color: "red", marginTop: "5px" }}>{errorMsg}</div>}
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Role Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.length === 0 && <tr><td colSpan="2">No roles found</td></tr>}
          {roles.map((r) => (
            <tr key={r._id}>
              <td>{r.role_name}</td>
              <td>
                <button onClick={() => handleEdit(r)}>Edit</button>
                <button onClick={() => handleDelete(r._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Roles;
