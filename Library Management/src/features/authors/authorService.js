import api from "../../api/axiosConfig";

export const getAuthors = async () => {
  const res = await api.get("/authors");
  return res.data;
};

export const createAuthor = async (author) => {
  const res = await api.post("/authors", author);
  return res.data;
};

export const updateAuthor = async (id, author) => {
  const res = await api.put(`/authors/${id}`, author);
  return res.data;
};

export const deleteAuthor = async (id) => {
  const res = await api.delete(`/authors/${id}`);
  return res.data;
};
