import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getRoles, createRole, updateRole, deleteRole } from "./roleService";

export const fetchRoles = createAsyncThunk("roles/fetchRoles", async () => await getRoles());
export const addRole = createAsyncThunk("roles/addRole", async (role,{dispatch,rejectWithValue}) => {

  try {
    
    const res = await createRole(role);
    
    dispatch(fetchRoles());
    return res;
  } catch (error) {
    console.log(error);
    
   return rejectWithValue(error.response.data.error)
  }
});
export const editRole = createAsyncThunk("roles/editRole", async ({ id, data },{dispatch}) => {
  const res = await updateRole(id, data);
  dispatch(fetchRoles())
  
  return { id, role: res };
});
export const removeRole = createAsyncThunk("roles/removeRole", async (id) => { await deleteRole(id); return id; });

const rolesSlice = createSlice({
  name: "roles",
  initialState: { roles: [], loading: false,errorMsgback:"" },
  reducers: {
    clearError:((state,_action)=>{
      state.errorMsgback=""
    })
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoles.pending, (state) => { state.loading = true; })
      .addCase(fetchRoles.fulfilled, (state, action) => { state.loading = false; state.roles = action.payload; })
      .addCase(fetchRoles.rejected, (state) => { state.loading = false; state.roles = []; })

      .addCase(addRole.fulfilled, (state, action) => { state.loading=false })
      .addCase(addRole.rejected, (state, action) => { console.log(action.payload,"res");
       state.errorMsgback=action.payload })
      .addCase(editRole.fulfilled, (state, action) => {state.loading=false})
      .addCase(removeRole.fulfilled, (state, action) => {
        state.roles = state.roles.filter(r => r._id !== action.payload);
      });
  },
});

export const {clearError}= rolesSlice.actions

export default rolesSlice.reducer;
