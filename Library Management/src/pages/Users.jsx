import React, { useState, useEffect } from "react";
import useFetch from "../hooks/useFetch";
import { createUser, updateUser, deleteUser } from "../services/userService";

const Users = () => {
  const { data: initialUsers, loading } = useFetch("/users");
  const { data: roles } = useFetch("/roles");

  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role_id: "" 
  });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (initialUsers) setUsers(initialUsers);
  }, [initialUsers]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const validateForm = () => {
    const duplicateName = users.find(
      (u) =>
        u.name.toLowerCase() === formData.name.trim().toLowerCase() &&
        u._id !== editingId
    );
    const duplicateEmail = users.find(
      (u) =>
        u.email.toLowerCase() === formData.email.trim().toLowerCase() &&
        u._id !== editingId
    );

    if (duplicateName) {
      setErrorMsg("This name already exists!");
      return false;
    }
    if (duplicateEmail) {
      setErrorMsg("This email already exists!");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (editingId) {
        await updateUser(editingId, formData);
        setUsers(users.map(u => u._id === editingId ? { ...u, ...formData } : u));
        setEditingId(null);
      } else {
        const newUserResponse = await createUser(formData);
        const newUser = { ...formData, _id: newUserResponse.userId };
        setUsers([...users, newUser]); 
      }
      setFormData({ name: "", email: "", password: "", role_id: "" });
    } catch (err) {
      console.error("Error creating/updating user:", err);
    }
  };

  const handleEdit = (user) => {
    setEditingId(user._id);
    setFormData({
      name: user.name,
      email: user.email,
      password: user.password,
      role_id: user.role_id 
    });
    setErrorMsg("");
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      console.error("Failed to delete user:", err);
    }
  };

  if (loading) return <div className="page">Users Loading...</div>;

  return (
    <div className="page">
      <h2>Users</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errorMsg && <div style={{ color: "red", marginBottom: "5px" }}>{errorMsg}</div>}
        <input
          placeholder="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <select
          name="role_id"
          value={formData.role_id}
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          {roles?.map((r) => (
            <option key={r._id} value={r._id}>
              {r.role_name}
            </option>
          ))}
        </select>
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && <tr>
            <td colSpan="4">No users found</td>
            </tr>}
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role_id || "-"}</td>
              <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                <button onClick={() => handleDelete(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
