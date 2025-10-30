import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser, editUser, removeUser, fetchUserHistory } from "../features/users/usersSlice";
import { ROLE } from "../constants/stoargeValue";
import UserFormModal from "../components/users/UserFormModal";
import UserHistoryModal from "../components/users/UsersHistoryModal";
import UsersTable from "../components/users/UsersTable";
import { Modal } from "bootstrap";

const UsersPage = () => {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  const [formData, setFormData] = useState({ userId: "", name: "", email: "", password: "", role: "", permissions: [] });
  const [editingId, setEditingId] = useState(null);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedUserHistory, setSelectedUserHistory] = useState([]);
  const [historyUser, setHistoryUser] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) dispatch(editUser({ id: editingId, data: formData }));
    else dispatch(addUser(formData));

    setEditingId(null);
    setFormData({ userId: "", name: "", email: "", password: "", role: "", permissions: [] });

    const modal = Modal.getInstance(document.getElementById("userModal"));
    modal.hide();
  };

  const handleEdit = (user) => {
    setEditingId(user._id);
    setFormData({ name: user.name, email: user.email, password: "", role: user.role, permissions: user.permissions });
    new Modal(document.getElementById("userModal")).show();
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

  if (loading) return <div className="container py-5 text-center">Loading Users...</div>;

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
              setFormData({ userId: "", name: "", email: "", password: "", role: "", permissions: [] });
            }}
          >
            + Add User
          </button>
        )}
      </div>

      <UserFormModal
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        editingId={editingId}
        setEditingId={setEditingId}
      />

      <UserHistoryModal
        historyModalOpen={historyModalOpen}
        setHistoryModalOpen={setHistoryModalOpen}
        historyUser={historyUser}
        selectedUserHistory={selectedUserHistory}
      />

      <UsersTable
        users={users}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        handleHistory={handleHistory}
      />
    </div>
  );
};

export default UsersPage;
