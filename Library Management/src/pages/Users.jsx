import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser, editUser, removeUser } from "../features/users/usersSlice";
import "../assets/styles/page.css";
import { checkPermissions } from "../utilities/checkPermissions";
import { ROLE } from "../constants/stoargeValue";

const UsersPage = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector(state => state.users);

  const [formData, setFormData] = useState({ name: "", role: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (editingId) {
      dispatch(editUser({ id: editingId, data: formData }));
      setEditingId(null);
    } else {
      dispatch(addUser(formData));
    }
    setFormData({ name: "", role: "" });
  };

  const handleEdit = user => {
    setEditingId(user._id);
    setFormData({ name: user.name || "", role: user.role || "" });
  };

  const handleDelete = id => dispatch(removeUser(id));

  if (loading) return <div className="page">Loading Users...</div>;

  return (
    <div className="page">
      <h2>Users</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        <input name="role" value={formData.role} onChange={handleChange} placeholder="Role" required />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr><th>Name</th><th>Role</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users?.map((u, idx) => (
            <tr key={u._id || idx}>
              <td>{u.name}</td>
              <td>{u.role.role_name}</td>
              {ROLE !== "student" && <td>
                <button onClick={() => handleEdit(u)}>Edit</button>
                {checkPermissions("delete") && <button onClick={() => handleDelete(u._id)}>Delete</button>}
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersPage;
