import api from "../api/axiosConfig";

export const getCategories = async () => {
    (await api.get("/categories")).data;
}
export const createCategory = async (category) => {
    (await api.post("/categories", category)).data;
}
export const updateCategory = async (id, category) =>{

 (await api.put(`/categories/${id}`, category)).data;
}
export const deleteCategory = async (id) => {
    (await api.delete(`/categories/${id}`)).data;
}
