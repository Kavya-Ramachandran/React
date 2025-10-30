import React from "react";
import EditIcons from "../Icons/EditIcons";
import DeleteIcons from "../Icons/DeleteIcons";
import { checkPermissions } from "../../utilities/checkPermissions";

const CategoriesTable = ({ categories, onEdit, onDelete }) => {
  if (!categories || categories.length === 0) {
    return <div className="alert alert-info">No categories available.</div>;
  }

  return (
    <table className="table table-striped table-bordered">
      <thead className="table-light">
        <tr>
          <th>S.no</th>
          <th>Name</th>
          <th>Description</th>
          <th className="text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((category, index) => (
          <tr key={category._id}>
            <td>{index + 1}</td>
            <td>{category.name}</td>
            <td>{category.description || "-"}</td>
            
                <td className="text-center d-flex">
                  <EditIcons handleEdit={() => handleEdit(category)} />
                  {checkPermissions("delete") && <DeleteIcons handleDelete={() => handleDelete(category._id)} />}
                </td>
              
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CategoriesTable;
