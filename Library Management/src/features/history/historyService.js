import api from "../../api/axiosConfig";

export const getHistory = async () => {
  const res = await api.get("/history");
  return res.data;
};

export const createHistoryRecord = async (data) => {
  const res = await api.post("/history", data);
  return res.data;
};

export const updateHistoryRecord = async ({ id, data }) => {
  const res = await api.put(`/history/${id}`, data);
  return res.data;
};

export const deleteHistoryRecord = async (id) => {
  const res = await api.delete(`/history/${id}`);
  return res.data;
};
