import React, { useEffect, useRef } from "react";
import { Modal as BsModal } from "bootstrap";

const HistoryModal = ({
    open,
  formData,
  setFormData,
  editingId,
  handleSubmit,
  closeModal,
  users,
  books
}) => {
  const modalRef = useRef(null);
  const modalInstanceRef = useRef(null);

  // Initialize the Bootstrap Modal once
  useEffect(() => {
    modalInstanceRef.current = new BsModal(modalRef.current, {
      backdrop: "static",
      keyboard: false
    });
  }, []);

  // Whenever editingId or formData (user or book) changes, show modal
  useEffect(() => {
    if (
        open||
      editingId !== null ||
      formData.user_id !== "" ||
      formData.book_id !== ""
    ) {
      modalInstanceRef.current.show();
    }
  }, [editingId, formData.user_id, formData.book_id,open]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit(e);
    modalInstanceRef.current.hide();
    closeModal();
  };

  const _close = () => {
    modalInstanceRef.current.hide();
    closeModal();
  };

  return (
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
            <h5 className="modal-title">
              {editingId ? "Update Borrow" : "New Borrow"}
            </h5>
            <button type="button" className="btn-close" onClick={_close}></button>
          </div>

          <form onSubmit={onSubmit}>
            <div className="modal-body">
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
                    <option key={u._id} value={u._id}>{u.name}</option>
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
                    <option key={b._id} value={b._id}>{b.title}</option>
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
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={_close}>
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
  );
};

export default HistoryModal;
