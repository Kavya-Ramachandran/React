import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCategories, createCategory, updateCategory, deleteCategory } from "./categoryService";

export const fetchCategories = createAsyncThunk("categories/fetchCategories", async () => {
  return await getCategories();
});

export const addCategory = createAsyncThunk("categories/addCategory", async (category) => {
  return await createCategory(category);
});

export const editCategory = createAsyncThunk(
  "categories/editCategory",
  async ({ id, category }) => {
    const data = await updateCategory(id, category);
    return { id, category: data };
  }
);

export const removeCategory = createAsyncThunk("categories/removeCategory", async (id) => {
  await deleteCategory(id);
  return id;
});

const categoriesSlice = createSlice({
  name: "categories",
  initialState: { categories: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.loading = false; state.categories = action.payload; })
      .addCase(fetchCategories.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(addCategory.fulfilled, (state, action) => { state.categories.push(action.payload); })

      .addCase(editCategory.fulfilled, (state, action) => {
        const index = state.categories.findIndex(c => c._id === action.payload.id);
        if (index !== -1) state.categories[index] = action.payload.category;
      })

      
      .addCase(removeCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(c => c._id !== action.payload);
      });
  },
});

export default categoriesSlice.reducer;
