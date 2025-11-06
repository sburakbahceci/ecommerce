import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

export const loginUser = createAsyncThunk("user/loginUser", async (credentials) => {
  const response = await axiosInstance.post("/auth/login", credentials);
  localStorage.setItem("token", response.data);
  return response.data;
});

const userSlice = createSlice({
  name: "user",
  initialState: { token: localStorage.getItem("token") || null },
  reducers: {
    logout: (state) => {
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.token = action.payload;
    });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
