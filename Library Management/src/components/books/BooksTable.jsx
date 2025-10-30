import React from "react";
import EditIcons from "../Icons/EditIcons";
import DeleteIcons from "../Icons/DeleteIcons";
import { checkPermissions } from "../../utilities/checkPermissions";
import { ROLE } from "../../constants/stoargeValue";

const BooksTable = ({ books, handleEdit, handleDelete, handleAuthorClick }) => {
  return (
    <table className="table table-bordered table-striped align-middle">
      <thead className="table-light">
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Category</th>
          <th>Total Copies</th>
          <th>Year</th>
          {ROLE !== "student" && <th className="text-center" style={{ width: "120px" }}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {books?.length > 0 ? (
          books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>
                {b.author ? (
                  <button className="btn btn-link p-0 text-primary text-decoration-none" onClick={() => handleAuthorClick(b.author._id)}>
                    {b.author.name}
                  </button>
                ) : "-"}
              </td>
              <td>{b.category?.name || "-"}</td>
              <td>{b.total_copies}</td>
              <td>{b.published_year}</td>
              {ROLE !== "student" && (
                <td className="text-center">
                  <EditIcons handleEdit={() => handleEdit(b)} />
                  {checkPermissions("delete") && <DeleteIcons handleDelete={() => handleDelete(b._id)} />}
                </td>
              )}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={ROLE !== "student" ? 6 : 5} className="text-center">No books found</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default BooksTable;
