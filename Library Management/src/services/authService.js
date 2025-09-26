import axios from "../api/axiosConfig";

export const loginUser = async (name, password) => {
  try {
    const res = await axios.post("/login", { name, password });
    return res.data;
  } catch (err) {
    console.error("Login failed", err);
    return {};
  }
};
