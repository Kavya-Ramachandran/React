import api from "../../api/axiosConfig";

export const getBooks = async () => {
  const res = await api.get("/books");
  return res.data;
};

export const createBook = async (data) => {
  const res = await api.post("/books", data);
  return res.data;
};

export const updateBook = async ({ id, data }) => {
  const res = await api.put(`/books/${id}`, data);
  return res.data;
};

export const deleteBook = async (id) => {
  const res = await api.delete(`/books/${id}`);
  return res.data;
};
