import axios from "../../api/axiosConfig";

export const loginUser = async (name, password) => {
  try {
    const res = await axios.post("/login", { name, password });
    const {token,role}=res.data;
console.log(token," ",role);

    sessionStorage.setItem('token',token);
    sessionStorage.setItem('role',role);
    return res.data;
  } catch (err) {
    console.error("Login failed", err);
    return {};
  }
};
