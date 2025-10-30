import React from "react";
import EditIcons from "../Icons/EditIcons";
import DeleteIcons from "../Icons/DeleteIcons";
import ReturnIcons from "../Icons/ReturnIcons";
import { checkPermissions } from "../../utilities/checkPermissions";

const HistoryTable = ({
  historyRecords,
  handleEdit,
  handleDelete,
  handleReturned,
  user
}) => {
  return (
    <table className="table table-bordered table-striped">
      <thead className="table-light">
        <tr>
          <th>User</th>
          <th>Book</th>
          <th>Borrowed Date</th>
          <th>Return Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {historyRecords?.map((h) => (
          <tr key={h._id}>
            <td>{h.user?.name || "Unknown"}</td>
            <td>{h.book?.title || "Unknown"}</td>
            <td>{h.borrow_date?.split("T")[0] || "-"}</td>
            <td>{h.return_date?.split("T")[0] || "-"}</td>
            <td>{h.status}</td>
            <td>
              {(user.role === "admin" || (user.role === "staff" && h.user?.role === "student")) && (
                <EditIcons handleEdit={() => handleEdit(h)} items={h} />
              )}
              {user.role === "admin" && checkPermissions("delete") && (
                <DeleteIcons handleDelete={() => handleDelete(h._id)} id={h._id} />
              )}
              {h.status === "borrowed" && (user.role === "admin" || (user.role === "staff" && h.user?.role === "student")) && (
                <ReturnIcons handleReturned={() => handleReturned(h)} />
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default HistoryTable;
