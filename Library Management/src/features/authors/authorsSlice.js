import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAuthors, createAuthor, updateAuthor, deleteAuthor } from "./authorService";

export const fetchAuthors = createAsyncThunk("authors/fetchAuthors", async () => {
  return await getAuthors();
});

export const createAuthorThunk = createAsyncThunk(
  "authors/createAuthor",
  async (authorData) => {
    return await createAuthor(authorData);
  }
);

export const updateAuthorThunk = createAsyncThunk(
  "authors/updateAuthor",
  async ({ id, data }) => {
    return await updateAuthor(id, data);
  }
);

export const deleteAuthorThunk = createAsyncThunk(
  "authors/deleteAuthor",
  async (id) => {
    await deleteAuthor(id);
    return id;
  }
);

const authorsSlice = createSlice({
  name: "authors",
  initialState: {
    authors: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthors.pending, (state) => { state.loading = true; })
      .addCase(fetchAuthors.fulfilled, (state, action) => {
        state.loading = false;
        state.authors = action.payload;
      })
      .addCase(fetchAuthors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(createAuthorThunk.fulfilled, (state, action) => {
        state.authors.push(action.payload);
      })

      .addCase(updateAuthorThunk.fulfilled, (state, action) => {
        state.authors = state.authors.map((a) =>
          a._id === action.payload._id ? action.payload : a
        );
      })

      .addCase(deleteAuthorThunk.fulfilled, (state, action) => {
        state.authors = state.authors.filter((a) => a._id !== action.payload);
      });
  },
});

export default authorsSlice.reducer;
