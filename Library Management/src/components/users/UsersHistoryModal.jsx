import React from "react";

const UserHistoryModal = ({ historyModalOpen, setHistoryModalOpen, historyUser, selectedUserHistory }) => {
  if (!historyModalOpen) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{historyUser?.name} - Borrow History</h5>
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
                          {book.return_date ? new Date(book.return_date).toLocaleDateString() : "-"}
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              book.status === "returned" ? "bg-success" : "bg-warning text-dark"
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
            <button className="btn btn-secondary" onClick={() => setHistoryModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHistoryModal;
