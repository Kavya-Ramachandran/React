import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRole, clearError, editRole, fetchRoles, removeRole } from "../features/roles/rolesSlice";
import "../assets/styles/page.css";

const RolesPage = () => {
  const dispatch = useDispatch();
  const { roles, loading,errorMsgback } = useSelector((state) => state.roles);

  const [formData, setFormData] = useState({ role_name: "", role_permissions: [] });
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    dispatch(fetchRoles());
  }, [dispatch]);

  useEffect(()=>{
    if(errorMsgback)
    {
      setTimeout(()=>{
        dispatch(clearError());
      },[1500])
    }

  },[errorMsgback])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const validate = () => {
   if(formData.role_name.length <3)
   {
    setErrorMsg("Role name atleast more that 3 character");
      return true;
   }
   if(formData.role_permissions.length ==0){
    setErrorMsg("Atleast give one persmission for given role");

    return true;
   }
   return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) return;


    if (editingId) {
      dispatch(editRole({ id: editingId, data: formData }));
      setEditingId(null);
    } else {
      dispatch(addRole(formData));
    }
    setFormData({ role_name: "",role_permissions:[] });
    setErrorMsg("")
  };

  const handleEdit = (role) => {
    setEditingId(role._id);
    setFormData({ role_name: role.role_name,role_permissions:role.role_permissions });
    setErrorMsg("");
  };

  const handleDelete = (id) => {
    dispatch(removeRole(id));
  };

  if (loading) return <div className="page">Loading Roles...</div>;

  

  return (
    <div className="page">
      <h2>Roles</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Role Name" name="role_name" value={formData.role_name} onChange={handleChange} required />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
        <select
          name="role_permissions"
          id="permission"
          multiple
          value={formData.role_permissions || []}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
            setFormData({ ...formData, role_permissions: selected });
          }}
        >
          <option value="view">View</option>
          <option value="edit">Edit</option>
          <option value="delete">Delete</option>
        </select>
        {errorMsg && <div style={{ color: "red", marginTop: "5px" }}>{errorMsg}</div>}
        {errorMsgback && <div style={{ color: "red", marginTop: "5px" }}>{errorMsgback}</div>}

      </form>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Role Name</th>
            <th>Role Permission</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.length === 0 ? (
            <tr><td colSpan="2">No roles found</td></tr>
          ) : (
            roles.map((r) => (
              <tr key={r._id}>
                <td>{r.role_name}</td>
                <td>
                  {
                    r?.role_permissions?.join(',')
                  }
                </td>
                <td>
                  <button onClick={() => handleEdit(r)}>Edit</button>
                  <button onClick={() => handleDelete(r._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RolesPage;
