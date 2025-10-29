import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAuthors, createAuthor, updateAuthor, deleteAuthor, getAuthorsById } from "./authorService";

export const fetchAuthors = createAsyncThunk("authors/fetchAuthors", async () => {
  return await getAuthors();
});

export const fetchAuthorById = createAsyncThunk("authors/fetchById", async (id) => {
  return await getAuthorsById(id);
  
});

export const createAuthorThunk = createAsyncThunk(
  "authors/createAuthor",
  async (authorData, { dispatch }) => {
    return await createAuthor(authorData, dispatch);
  }
);

export const updateAuthorThunk = createAsyncThunk(
  "authors/updateAuthor",
  async ({ id, data }, { dispatch }) => {
    return await updateAuthor(id, data, dispatch);
  }
);

export const deleteAuthorThunk = createAsyncThunk(
  "authors/deleteAuthor",
  async (id, { dispatch }) => {
    await deleteAuthor(id, dispatch);
    return id;
  }
);

const authorsSlice = createSlice({
  name: "authors",
  initialState: {
    authors: [],
    author: null, // ✅ for the selected author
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
      .addCase(fetchAuthorById.pending, (state) => {
        state.loading = true;
        state.author = null; 
      })

        .addCase(fetchAuthorById.fulfilled, (state, action) => {
        state.loading = false;
        state.author = action.payload; 
      })
      .addCase(fetchAuthorById.rejected, (state, action) => {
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
