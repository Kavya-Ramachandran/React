import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchHistory,
  createHistory,
  updateHistory,
  deleteHistory
} from "../features/history/historySlice";
import { fetchUsers } from "../features/users/usersSlice";
import { fetchBooks } from "../features/books/booksSlice";
import HistoryModal from "../components/history/HIstoryModal";
import HistoryTable from "../components/history/HIstoryTable";

const HistoryPage = () => {
  const dispatch = useDispatch();
  const { historyRecords, loading } = useSelector(state => state.history);
  const { users } = useSelector(state => state.users);
  const { books } = useSelector(state => state.books);
  const { user } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    user_id: "",
    book_id: "",
    borrow_date: "",
    return_date: "",
    status: "borrowed"
  });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchHistory());
    dispatch(fetchUsers());
    dispatch(fetchBooks());
  }, [dispatch]);

  const openAdd = () => {
    setEditingId(null);
    setFormData({
      user_id: "",
      book_id: "",
      borrow_date: "",
      return_date: "",
      status: "borrowed"
    });
    setShowModal(true);
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setFormData({
      user_id: record.user_id || record.user?._id || "",
      book_id: record.book_id || record.book?._id || "",
      borrow_date: record.borrow_date?.split("T")[0] || "",
      return_date: record.return_date?.split("T")[0] || "",
      status: record.status || "borrowed"
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    dispatch(deleteHistory(id));
  };

  const handleReturned = (record) => {
    dispatch(updateHistory({
      id: record._id,
      data: { status: "returned", return_date: new Date().toISOString() }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      dispatch(updateHistory({ id: editingId, data: formData }));
    } else {
      dispatch(createHistory(formData));
    }
    setShowModal(false);
    setEditingId(null);
    setFormData({
      user_id: "",
      book_id: "",
      borrow_date: "",
      return_date: "",
      status: "borrowed"
    });
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({
      user_id: "",
      book_id: "",
      borrow_date: "",
      return_date: "",
      status: "borrowed"
    });
  };

  if (loading) return <div className="page">Loading History...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Borrowed & Returned</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Borrow</button>
      </div>

      <HistoryModal
        show={showModal}
        formData={formData}
        setFormData={setFormData}
        editingId={editingId}
        handleSubmit={handleSubmit}
        closeModal={closeModal}
        users={users}
        books={books}
      />

      <HistoryTable
        historyRecords={historyRecords}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        handleReturned={handleReturned}
        user={user}
      />
    </div>
  );
};

export default HistoryPage;
