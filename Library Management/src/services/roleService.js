import api from "../api/axiosConfig";

export const getRoles = async () => 
    (await api.get("/roles")).data;
export const createRole = async (role) => 
    (await api.post("/roles", role)).data;
export const updateRole = async (id, role) =>
     (await api.put(`/roles/${id}`, role)).data;
export const deleteRole = async (id) =>
     (await api.delete(`/roles/${id}`)).data;
