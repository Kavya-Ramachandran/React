import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers, createUser, updateUser, deleteUser ,getUserHistory} from "./userService";

export const fetchUsers = createAsyncThunk("/users/fetchUsers", async () => {
  return await getUsers();
});

export const addUser = createAsyncThunk("/users/addUser", async (data, { dispatch }) => {
  return await createUser(data, dispatch);
});

export const editUser = createAsyncThunk("/users/editUser", async ({ id, data }, { dispatch }) => {
  return await updateUser({ id, data }, dispatch);
});

export const removeUser = createAsyncThunk("/users/removeUser", async (id, { dispatch }) => {
  return await deleteUser(id, dispatch);
});


export const fetchUserHistory = createAsyncThunk(
  "users/fetchUserHistory",
  async (userId) => {
    return await getUserHistory(userId);
  }
);
const usersSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
    userHistory: {},
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(addUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(addUser.fulfilled, (state, action) => { state.loading = false; })
      .addCase(addUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(editUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(editUser.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(editUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(removeUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(removeUser.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(fetchUserHistory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      
      .addCase(fetchUserHistory.fulfilled, (state, action) => {
        state.loading=false;
        state.userHistory[action.meta.arg] = action.payload;
      })
      .addCase(fetchUserHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch user history";
      })
      .addCase(removeUser.rejected, (state, action) => { state.loading = false; state.error = action.error.message; });
  }
});

export default usersSlice.reducer;
