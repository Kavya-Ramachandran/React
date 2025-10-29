import api from "../../api/axiosConfig";
import { fetchUsers } from "./usersSlice";

export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

export const createUser = async (data, dispatch) => {
  const res = await api.post("/users", data);
  dispatch(fetchUsers());
  return res.data;
};

export const updateUser = async ({ id, data }, dispatch) => {
  const res = await api.put(`/users/${id}`, data);
  dispatch(fetchUsers());
  return res.data;
};

export const deleteUser = async (id, dispatch) => {
  const res = await api.delete(`/users/${id}`);
  dispatch(fetchUsers());
  return res.data;
};
export const getUserHistory = async (userId) => {
  const res = await api.get(`/history/user/${userId}`);
  return res.data;
};
