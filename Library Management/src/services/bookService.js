import api from "../api/axiosConfig";

export const getBooks = async () => {
    (await api.get("/books")).data;
}
export const createBook = async (book) => {
    (await api.post("/books", book)).data;
}
export const updateBook = async (id, book) => {
    (await api.put(`/books/${id}`, book)).data;
}
export const deleteBook = async (id) => {
    (await api.delete(`/books/${id}`)).data;
}
