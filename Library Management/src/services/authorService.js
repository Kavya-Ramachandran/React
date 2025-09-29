import axios from "../api/axiosConfig";


export const getAuthors = async () => {
  try {
    const res = await api.get("/authors");
    return res.data;
  } catch (err) {
    console.error("Get authors error:", err);
    return []; 
  }
};

export const createAuthor = async (author) => {
  try {
    const res = await api.post("/authors", author);
    return res.data;
  } catch (err) {
    console.error("Create author error:", err);
    throw err;
  }
};

export const updateAuthor = async (id, author) => {
  try {
    const res = await api.put(`/authors/${id}`, author);
    return res.data;
  } catch (err) {
    console.error("Update author error:", err);
    throw err;
  }
};

export const deleteAuthor = async (id) => {
  try {
    const res = await api.delete(`/authors/${id}`);
    return res.data;
  } catch (err) {
    console.error("Delete author error:", err);
    throw err;
  }
};
