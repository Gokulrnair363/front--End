import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      // hardcoded credentials
      if (email === "gokul@gmail.com" && password === "123") {
        state.user = { email };
        state.error = null;
        localStorage.setItem("user", JSON.stringify({ email }));
      } else {
        state.error = "Invalid credentials!";
      }
    },
    logout: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem("user");
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
