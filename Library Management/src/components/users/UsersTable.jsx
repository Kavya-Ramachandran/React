import React from "react";
import EditIcons from "../Icons/EditIcons";
import DeleteIcons from "../Icons/DeleteIcons";
import BookIcons from "../Icons/BookIcons";
import { ROLE } from "../../constants/stoargeValue";
import { checkPermissions } from "../../utilities/checkPermissions";

const UsersTable = ({ users, handleEdit, handleDelete, handleHistory }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped align-middle">
        <thead className="table-light">
          <tr>
            <th>UserID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Permissions</th>
            {ROLE !== "student" && <th className="text-center">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {users?.length > 0 ? (
            users.map((u, idx) => (
              <tr key={u._id || idx}>
                <td>{u.userId}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span
                    className={`badge ${
                      u.role === "admin"
                        ? "bg-danger"
                        : u.role === "staff"
                        ? "bg-info text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td>{u?.permissions?.join(",")}</td>
                {ROLE !== "student" && (
                  <td className="text-center">
                    <EditIcons handleEdit={() => handleEdit(u)} items={u} />
                    {checkPermissions("delete") && (
                      <DeleteIcons handleDelete={() => handleDelete(u._id)} id={u._id} />
                    )}
                    {(u.role === "student" || u.role === "staff") && (
                      <BookIcons handleHistory={() => handleHistory(u._id)} />
                    )}
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center text-muted py-4">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
