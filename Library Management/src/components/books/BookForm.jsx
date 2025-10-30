import React from "react";

const BookForm = ({ formData, handleChange, authors, categories, handleSubmit, closeModal, editingId }) => {
  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">{editingId ? "Edit Book" : "Add Book"}</h5>
              <button type="button" className="btn-close" onClick={closeModal}></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" required />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Author</label>
                  <select name="author_id" value={formData.author_id} onChange={handleChange} className="form-select" required>
                    <option value="">Select Author</option>
                    {authors.map((a) => (
                      <option key={a._id} value={a._id}>{a.name}</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Category</label>
                  <select name="category_id" value={formData.category_id} onChange={handleChange} className="form-select" required>
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Total Copies</label>
                  <input type="number" name="total_copies" value={formData.total_copies} onChange={handleChange} className="form-control" min="1" required />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Published Year</label>
                  <input type="number" name="published_year" value={formData.published_year} onChange={handleChange} className="form-control" required />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn-primary">{editingId ? "Update" : "Create"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookForm;
