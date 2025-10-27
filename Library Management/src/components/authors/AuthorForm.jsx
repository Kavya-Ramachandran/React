import React from "react";
import { AUTHOR_FORM } from "../../constants/authorConstants";

const AuthorForm = ({
  formData,
  handleChange,
  handleSubmit,
  errorMsg,
  editingId,
}) => (
  <form onSubmit={handleSubmit}>
    <input
      type="text"
      name="name"
      placeholder={AUTHOR_FORM.NAME_PLACEHOLDER}
      value={formData.name}
      onChange={handleChange}
      required
    />
    {errorMsg && <div style={{ color: "red" }}>{errorMsg}</div>}
    <input
      type="text"
      name="bio"
      placeholder={AUTHOR_FORM.BIO_PLACEHOLDER}
      value={formData.bio}
      onChange={handleChange}
    />
    <button type="submit">
      {editingId ? AUTHOR_FORM.UPDATE_BUTTON : AUTHOR_FORM.CREATE_BUTTON}
    </button>
  </form>
);

export default AuthorForm;
