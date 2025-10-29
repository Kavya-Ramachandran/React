import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchHistory,
  createHistory,
  updateHistory,
  deleteHistory,
} from "../features/history/historySlice";
import { fetchUsers } from "../features/users/usersSlice";
import { fetchBooks } from "../features/books/booksSlice";
import { Modal } from "bootstrap";
import DeleteIcons from "../components/Icons/DeleteIcons";
import EditIcons from "../components/Icons/EditIcons";
import ReturnIcons from "../components/Icons/ReturnIcons";
import { checkPermissions } from "../utilities/checkPermissions";

const HistoryPage = () => {
  const dispatch = useDispatch();
  const { historyRecords, loading } = useSelector((state) => state.history);
  const { users } = useSelector((state) => state.users);
  const { books } = useSelector((state) => state.books);
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    user_id: "",
    book_id: "",
    borrow_date: "",
    return_date: "",
    status: "borrowed",
  });

  const [editingId, setEditingId] = useState(null);
  const modalRef = useRef(null);

  useEffect(() => {
    dispatch(fetchHistory());
    dispatch(fetchUsers());
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const openModal = () => {
    const modal = new Modal(modalRef.current);
    modal.show();
  };

  const closeModal = () => {
    const modal = Modal.getInstance(modalRef.current);
    if (modal) modal.hide();
    setEditingId(null);
    setFormData({
      user_id: "",
      book_id: "",
      borrow_date: "",
      return_date: "",
      status: "borrowed",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      dispatch(updateHistory({ id: editingId, data: formData }));
    } else {
      dispatch(createHistory(formData));
    }
    closeModal();
  };

  const handleEdit = (record) => {
    setEditingId(record._id);
    setFormData({
      user_id: record.user_id || "",
      book_id: record.book_id || "",
      borrow_date: record.borrow_date?.split("T")[0] || "",
      return_date: record.return_date?.split("T")[0] || "",
      status: record.status || "borrowed",
    });
    openModal();
  };

  const handleDelete = (id) => {
    dispatch(deleteHistory(id));
  };

  const handleReturned = (record) => {
    dispatch(
      updateHistory({
        id: record._id,
        data: { status: "returned", return_date: new Date() },
      })
    );
  };

  if (loading) return <div className="page">Loading History...</div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Borrowed & Returned</h2>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setEditingId(null);
            setFormData({
              user_id: "",
              book_id: "",
              borrow_date: "",
              return_date: "",
              status: "borrowed",
            });
            openModal();
          }}
        >
          + Add Borrow
        </button>
      </div>

      {/* Bootstrap Modal */}
      <div
        className="modal fade"
        ref={modalRef}
        tabIndex="-1"
        aria-labelledby="historyModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="historyModalLabel">
                {editingId ? "Update Borrow" : "New Borrow"}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={closeModal}
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">User</label>
                  <select
                    name="user_id"
                    value={formData.user_id}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select User</option>
                    {users?.map((u) => (
                      <option key={u._id} value={u._id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Book</label>
                  <select
                    name="book_id"
                    value={formData.book_id}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select Book</option>
                    {books?.map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Borrowed Date</label>
                  <input
                    type="date"
                    name="borrow_date"
                    value={formData.borrow_date}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Return Date</label>
                  <input
                    type="date"
                    name="return_date"
                    value={formData.return_date}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* Hide status input for new record */}
                {editingId && (
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <input
                      type="text"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>
                )}

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Close
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingId ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* History Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>User</th>
            <th>Book</th>
            <th>Borrowed Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
  {historyRecords?.map((h) => (
    <tr key={h._id}>
      <td>{h.user?.name || "Unknown"}</td>
      <td>{h.book?.title || "Unknown"}</td>
      <td>{h.borrow_date?.split("T")[0]}</td>
      <td>{h.return_date?.split("T")[0] || "-"}</td>
      <td>{h.status}</td>
      <td>
        
        {(user.role === "admin" ||
          (user.role === "staff" && h.user?.role === "student")) && (
          <EditIcons handleEdit={() => handleEdit(h)} items={h} />
        )}

        {user.role === "admin" && checkPermissions("delete") && (
          <DeleteIcons handleDelete={() => handleDelete(h._id)} id={h._id} />
        )}

        {h.status === "borrowed" &&
          (user.role === "admin" ||
            (user.role === "staff" && h.user?.role === "student")) && (
            <ReturnIcons handleReturned={()=>handleReturned(h)}/>
          )}
      </td>
    </tr>
  ))}
</tbody>

    </table>
    </div >
  );
};

export default HistoryPage;
