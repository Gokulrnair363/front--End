import { createSlice, nanoid, createAsyncThunk } from "@reduxjs/toolkit";
import { searchGoogleBooks } from "../Services/api";
const initialState = {
  books: [],
  searchResults: [], 
};


export const searchBooksAPI = createAsyncThunk(
  "books/search",
  async (query) => {
    return await searchGoogleBooks(query);
  }
);

const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setBooks: (state, action) => {
      state.books = action.payload;
    },

    addBook: {
      reducer: (state, action) => {
        state.books.push(action.payload);
      },
      prepare: (book) => ({
        payload: {
          id: nanoid(),
          title: book.title,
          author: book.author,
          year: book.year,
        },
      }),
    },

    updateBook: (state, action) => {
      const { id, title, author, year } = action.payload;
      const existingBook = state.books.find((b) => b.id === id);
      if (existingBook) {
        existingBook.title = title;
        existingBook.author = author;
        existingBook.year = year;
      }
    },

    deleteBook: (state, action) => {
      state.books = state.books.filter((b) => b.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(searchBooksAPI.fulfilled, (state, action) => {
      state.searchResults = action.payload;
    });
  },
});

export const { setBooks, addBook, updateBook, deleteBook } = bookSlice.actions;
export default bookSlice.reducer;
