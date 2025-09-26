import api from "../api/axiosConfig";

export const loginUser = async (credentials) => {
  const res = await api.post("/login/login", credentials);
  return res.data;
};
