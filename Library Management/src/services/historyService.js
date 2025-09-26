import api from "../api/axiosConfig";

export const getHistory = async () =>{
     (await api.get("/history")).data;
}
export const createHistory = async (record) => {
    (await api.post("/history", record)).data;
}
export const updateHistory = async (id, record) => {
    (await api.put(`/history/${id}`, record)).data;
}
export const deleteHistory = async (id) =>{
     (await api.delete(`/history/${id}`)).data;
}
