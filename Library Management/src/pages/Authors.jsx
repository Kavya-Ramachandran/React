import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAuthors,
  createAuthorThunk,
  updateAuthorThunk,
  deleteAuthorThunk,
} from "../features/authors/authorsSlice";
import { ROLE } from "../constants/stoargeValue";
import { AUTHOR_MESSAGES } from "../constants/authorConstants";
import EditIcons from "../components/Icons/EditIcons";
import DeleteIcons from "../components/Icons/DeleteIcons";
import { checkPermissions } from "../utilities/checkPermissions";
import { Modal } from "bootstrap";

const AuthorsPage = () => {
  const dispatch = useDispatch();
  const { authors, loading } = useSelector((state) => state.authors);

  const [formData, setFormData] = useState({ name: "", bio: "" });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    dispatch(fetchAuthors());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const validateAuthorName = () => {
    const duplicate = authors?.find(
      (a) =>
        a.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
        a._id !== editingId
    );
    if (duplicate) {
      setErrorMsg(AUTHOR_MESSAGES.DUPLICATE_NAME);
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAuthorName()) return;

    if (editingId) {
      dispatch(updateAuthorThunk({ id: editingId, data: formData }));
    } else {
      dispatch(createAuthorThunk(formData));
    }

    setFormData({ name: "", bio: "" });
    setEditingId(null);
    const modal = Modal.getInstance(document.getElementById("authorModal"));
    modal.hide();
  };

  const handleEdit = (author) => {
    setEditingId(author._id);
    setFormData({ name: author.name, bio: author.bio || "" });
    setErrorMsg("");
    const modal = new Modal(document.getElementById("authorModal"));
    modal.show();
  };

  const handleDelete = (id) => {
    if (window.confirm(AUTHOR_MESSAGES.CONFIRM_DELETE)) {
      dispatch(deleteAuthorThunk(id));
    }
  };

  if (loading) return <div className="text-center mt-5">{AUTHOR_MESSAGES.LOADING}</div>;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="m-0">Authors</h2>
        {ROLE !== "student" && (
          <button
            className="btn btn-primary d-flex align-items-center gap-2"
            data-bs-toggle="modal"
            data-bs-target="#authorModal"
            onClick={() => {
              setEditingId(null);
              setFormData({ name: "", bio: "" });
            }}
          >
            <i className="bi bi-plus-lg"></i> Add Author
          </button>
        )}
      </div>

      <table className="table table-bordered table-striped align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Bio</th>
            {ROLE !== "student" && <th className="text-center" style={{ width: "120px" }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {authors?.length > 0 ? (
            authors.map((author) => (
              <tr key={author._id}>
                <td>{author.name}</td>
                <td>{author.bio}</td>
                {ROLE !== "student" && (
                  <td className="text-center">
                    <EditIcons handleEdit={handleEdit} items={author} />
                    {checkPermissions("delete") && <DeleteIcons handleDelete={handleDelete} id={author._id} />}
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={ROLE !== "student" ? 3 : 2} className="text-center">
                No authors found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Bootstrap Modal */}
      <div
        className="modal fade"
        id="authorModal"
        tabIndex="-1"
        role="dialog"

        aria-labelledby="userModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editingId ? "Edit Author" : "Add Author"}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                  {errorMsg && <div className="text-danger mt-1">{errorMsg}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label">Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  data-bs-dismiss="modal"
                >
                  Cancel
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
  );
};

export default AuthorsPage;
