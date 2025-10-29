import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  addUser,
  editUser,
  removeUser,
  fetchUserHistory, // new action for fetching history
} from "../features/users/usersSlice";
import { checkPermissions } from "../utilities/checkPermissions";
import { ROLE } from "../constants/stoargeValue";
import { Modal } from "bootstrap";
import EditIcons from "../components/Icons/EditIcons";
import DeleteIcons from "../components/Icons/DeleteIcons";
import BookIcons from "../components/Icons/BookIcons";

const UsersPage = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    email: "",
    password: "",
    role: "",
    permissions: [],
  });
  const [editingId, setEditingId] = useState(null);

  // history modal state
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedUserHistory, setSelectedUserHistory] = useState([]);
  const [historyUser, setHistoryUser] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      dispatch(editUser({ id: editingId, data: formData }));
      setEditingId(null);
    } else {
      dispatch(addUser(formData));
    }

    setFormData({
      userId: "",
      name: "",
      email: "",
      password: "",
      role: "",
      permissions: [],
    });
    const modal = Modal.getInstance(document.getElementById("userModal"));
    modal.hide();
  };

  const handleEdit = (user) => {
    setEditingId(user._id);
    setFormData({
      name: user.name || "",
      email: user.email || "",
      password: "",
      role: user.role || "",
      permissions: user.permissions || [],
    });
    const modal = new Modal(document.getElementById("userModal"));
    modal.show();
  };

  const handleDelete = (id) => dispatch(removeUser(id));

  const handleHistory = async (userId) => {
    try {
      const user = users.find((u) => u._id === userId);
      setHistoryUser(user);
      const history = await dispatch(fetchUserHistory(userId)).unwrap();
      setSelectedUserHistory(history);
      setHistoryModalOpen(true);
    } catch (err) {
      console.error("Failed to fetch user history", err);
    }
  };

  if (loading)
    return <div className="container py-5 text-center">Loading Users...</div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary m-0">User Management</h2>
        {ROLE !== "student" && (
          <button
            type="button"
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#userModal"
            onClick={() => {
              setEditingId(null);
              setFormData({
                userId: "",
                name: "",
                email: "",
                password: "",
                role: "",
                permissions: [],
              });
            }}
          >
            + Add User
          </button>
        )}
      </div>

      {/* User Add/Edit Modal */}
      <div
        className="modal fade"
        id="userModal"
        tabIndex="-1"
        aria-labelledby="userModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <form onSubmit={handleSubmit}>
              <div className="modal-header bg-light">
                <h5 className="modal-title fw-semibold" id="userModalLabel">
                  {editingId ? "Edit User" : "Add New User"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label">User ID</label>
                    <input
                      type="text"
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                      className="form-control"
                      placeholder={
                        formData.role === "student"
                          ? "Enter Student ID"
                          : "Enter Employee ID"
                      }
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter name"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter email"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter password"
                      required={!editingId}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Role</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="">Select Role</option>
                      <option value="admin">Admin</option>
                      <option value="staff">Staff</option>
                      <option value="student">Student</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Permissions</label>
                    <select
                      name="permissions"
                      multiple
                      className="form-select"
                      value={formData.permissions || []}
                      onChange={(e) => {
                        const selected = Array.from(
                          e.target.selectedOptions,
                          (opt) => opt.value
                        );
                        setFormData({ ...formData, permissions: selected });
                      }}
                    >
                      <option value="view">View</option>
                      <option value="edit">Edit</option>
                      <option value="delete">Delete</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer border-0">
                <button
                  type="button"
                  className="btn btn-light"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? "Update User" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Borrow History Modal */}
      {historyModalOpen && (
  <div
    className="modal fade show d-block"
    tabIndex="-1"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
  >
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">
            {historyUser?.name} - Borrow History
          </h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setHistoryModalOpen(false)}
          ></button>
        </div>
        <div className="modal-body">
          {selectedUserHistory.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th>Book Title</th> 
                    <th>Borrow Date</th>
                    <th>Return Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedUserHistory.map((book, idx) => (
                    <tr key={idx}>
                      <td>{book.book.title}</td>
                      <td>{new Date(book.borrow_date).toLocaleDateString()}</td>
                      <td>
                        {book.return_date
                          ? new Date(book.return_date).toLocaleDateString()
                          : "-"}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            book.status === "returned"
                              ? "bg-success"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {book.status === "returned" ? "Returned" : "Borrowed"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>No history available.</p>
          )}
        </div>
        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={() => setHistoryModalOpen(false)}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      {/* Users Table */}
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead className="table-light">
            <tr>
              <th>UserID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Permissions</th>
              {ROLE !== "student" && <th className="text-center">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users?.length > 0 ? (
              users.map((u, idx) => (
                <tr key={u._id || idx}>
                  <td>{u.userId}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span
                      className={`badge ${
                        u.role === "admin"
                          ? "bg-danger"
                          : u.role === "staff"
                          ? "bg-info text-dark"
                          : "bg-secondary"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td>{u?.permissions?.join(",")}</td>
                  {ROLE !== "student" && (
                    <td className="text-center">
                      <EditIcons handleEdit={() => handleEdit(u)} items={u} />
                      {checkPermissions("delete") && (
                        <DeleteIcons
                          handleDelete={() => handleDelete(u._id)}
                          id={u._id}
                        />
                      )}
                      {u.role === "student" && (
                        <BookIcons handleHistory={()=>handleHistory(u._id)}/>
                      )}
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted py-4">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
