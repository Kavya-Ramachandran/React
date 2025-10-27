import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers, createUser, updateUser, deleteUser } from "./userService";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  return await getUsers();
});

export const addUser = createAsyncThunk("users/addUser", async (data) => {
  return await createUser(data);
});

export const editUser = createAsyncThunk("users/editUser", async ({ id, data }) => {
  return await updateUser({ id, data });
});

export const removeUser = createAsyncThunk("users/removeUser", async (id) => {
  return await deleteUser(id);
});

const usersSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(addUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(addUser.fulfilled, (state, action) => { state.loading = false; state.users.push(action.payload); })
      .addCase(addUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(editUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(editUser.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex(u => u._id === action.payload._id);
        if (index !== -1) state.users[index] = action.payload;
      })
      .addCase(editUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(removeUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(removeUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter(u => u._id !== action.payload._id);
      })
      .addCase(removeUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message; });
  }
});

export default usersSlice.reducer;
