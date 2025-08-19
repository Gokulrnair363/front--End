import { configureStore } from "@reduxjs/toolkit";
import bookReducer, { setBooks } from "../Slice/bookSlice";
import authReducer from "../Slice/authSlice";

export const store = configureStore({
  reducer: {
    books: bookReducer,
    auth: authReducer,
  },
});

const savedBooks = localStorage.getItem("books");
if (savedBooks) {
  store.dispatch(setBooks(JSON.parse(savedBooks)));
}

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("books", JSON.stringify(state.books.books));
});
