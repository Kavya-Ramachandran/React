import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAuthors,
  createAuthorThunk,
  updateAuthorThunk,
  deleteAuthorThunk,
} from "../features/authors/authorsSlice";
import "../assets/styles/page.css";
import { ROLE } from "../constants/stoargeValue";
import { AUTHOR_MESSAGES } from "../constants/authorConstants";
import AuthorForm from "../components/authors/AuthorForm";
import AuthorsTable from "../components/authors/AuthorTable";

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
      setEditingId(null);
    } else {
      dispatch(createAuthorThunk(formData));
    }
    setFormData({ name: "", bio: "" });
  };

  const handleEdit = (author) => {
    setEditingId(author._id);
    setFormData({ name: author.name, bio: author.bio || "" });
    setErrorMsg("");
  };

  const handleDelete = (id) => {
    if (window.confirm(AUTHOR_MESSAGES.CONFIRM_DELETE)) {
      dispatch(deleteAuthorThunk(id));
    }
  };

  if (loading) return <div className="page">{AUTHOR_MESSAGES.LOADING}</div>;

  return (
    <div className="page">
      <h2>Authors</h2>
      {ROLE !== "student" && (
        <AuthorForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          errorMsg={errorMsg}
          editingId={editingId}
        />
      )}
      <AuthorsTable
        authors={authors}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        role={ROLE}
      />
    </div>
  );
};

export default AuthorsPage;
