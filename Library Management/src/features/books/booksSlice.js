import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getBooks, createBook, updateBook, deleteBook } from "./bookService";

export const fetchBooks = createAsyncThunk("books/fetchBooks", async () => {
  return await getBooks();
});

export const addBook = createAsyncThunk("books/addBook", async (data) => {
  return await createBook(data);
});

export const editBook = createAsyncThunk("books/editBook", async ({ id, data }) => {
  return await updateBook({ id, data });
});

export const removeBook = createAsyncThunk("books/removeBook", async (id) => {
  return await deleteBook(id);
});

const booksSlice = createSlice({
  name: "books",
  initialState: {
    books: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.book) {
          state.books.push(action.payload.book);
        }
      })
      .addCase(addBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(editBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editBook.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.books.findIndex((b) => b._id === action.payload._id);
        if (index !== -1) state.books[index] = action.payload;
      })
      .addCase(editBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(removeBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.filter((b) => b._id !== action.payload._id);
      })
      .addCase(removeBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default booksSlice.reducer;
