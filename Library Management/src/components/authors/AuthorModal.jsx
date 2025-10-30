import React from "react";

const AuthorModal = ({ selectedAuthor, authorLoading, closeAuthorModal }) => {
  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Author Details</h5>
            <button type="button" className="btn-close" onClick={closeAuthorModal}></button>
          </div>
          <div className="modal-body">
            {authorLoading ? (
              <p>Loading...</p>
            ) : selectedAuthor ? (
              <>
                <h5>{selectedAuthor.name}</h5>
                <p><strong>Bio:</strong> {selectedAuthor.bio || "No bio available."}</p>
              </>
            ) : (
              <p>No author data available.</p>
            )}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={closeAuthorModal}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorModal;
