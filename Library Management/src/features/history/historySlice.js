import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getHistory,
  createHistoryRecord,
  updateHistoryRecord,
  deleteHistoryRecord,
} from "./historyService";

export const fetchHistory = createAsyncThunk("history/fetchHistory", async () => {
  return await getHistory();
});

export const createHistory = createAsyncThunk("history/createHistory", async (data) => {
  return await createHistoryRecord(data);
});

export const updateHistory = createAsyncThunk(
  "history/updateHistory",
  async ({ id, data }) => {
    return await updateHistoryRecord({ id, data });
  }
);

export const deleteHistory = createAsyncThunk("history/deleteHistory", async (id) => {
  return await deleteHistoryRecord(id);
});

const historySlice = createSlice({
  name: "history",
  initialState: {
    historyRecords: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.historyRecords = action.payload;
      })
      .addCase(fetchHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(createHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.historyRecords.push(action.payload);
      })
      .addCase(createHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(updateHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateHistory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.historyRecords.findIndex((h) => h._id === action.payload._id);
        if (index !== -1) state.historyRecords[index] = action.payload;
      })
      .addCase(updateHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(deleteHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.historyRecords = state.historyRecords.filter((h) => h._id !== action.payload._id);
      })
      .addCase(deleteHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default historySlice.reducer;
