import React from "react";
import { AUTHOR_MESSAGES } from "../../constants/authorConstants";
import { checkPermissions } from "../../utilities/checkPermissions";

const AuthorsTable = ({ authors, handleEdit, handleDelete, role }) => (
  <table border="1" cellPadding="8">
    <thead>
      <tr>
        <th>Name</th>
        <th>Bio</th>
        {role !== "student" && <th>Actions</th>}
      </tr>
    </thead>
    <tbody>
      {authors?.length === 0 ? (
        <tr>
          <td colSpan="3">{AUTHOR_MESSAGES.NO_AUTHORS}</td>
        </tr>
      ) : (
        authors.map((a, index) => (
          <tr key={a._id || index}>
            <td>{a.name}</td>
            <td>{a.bio || "-"}</td>
            {role !== "student" && (
              <td>
                <button onClick={() => handleEdit(a)}>Edit</button>
                {checkPermissions("delete") && <button onClick={() => handleDelete(a._id)}>Delete</button>}
              </td>
            )}
          </tr>
        ))
      )}
    </tbody>
  </table>
);

export default AuthorsTable;
