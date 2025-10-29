import api from "../../api/axiosConfig";

export const getAuthors = async () => {
  const res = await api.get("/authors");
  return res.data;
};


export const getAuthorsById = async (id) => {
  const res = await api.get(`/authors/${id}`);
  console.log("fetch author:",res.data);
  
  return res.data;
};

export const createAuthor = async (author, dispatch) => {
  const res = await api.post("/authors", author);
  dispatch(getAuthors())
  return res.data;
};

export const updateAuthor = async (id, author, dispatch) => {
  const res = await api.put(`/authors/${id}`, author);
  dispatch(getAuthors())

  return res.data;
};

export const deleteAuthor = async (id, dispatch) => {
  const res = await api.delete(`/authors/${id}`);
  dispatch(getAuthors())

  return res.data;
};
