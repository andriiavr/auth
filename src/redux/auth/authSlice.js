import { createSlice, isPending, isRejected } from "@reduxjs/toolkit";
import authOperations from "./authOperations";

const { register, login, logout, fetchCurrentUser } = authOperations;

const initialState = {
  user: {
    name: null,
    email: null,
  },
  token: null,
  isLoggenIn: false,
  isRefreshing: false,
  error: null,
};

const handleAuthSuccess = (state, { payload }) => {
  state.user = payload.user;
  state.token = payload.token;
  state.isLoggenIn = true;
  state.error = null;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(register.fulfilled, handleAuthSuccess)
      .addCase(login.fulfilled, handleAuthSuccess)
      .addCase(logout.fulfilled, () => initialState)
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isRefreshing = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.isLoggenIn = true;
        state.isRefreshing = false;
      })
      .addCase(fetchCurrentUser.rejected, () => initialState)
      .addMatcher(isPending(register, login), (state) => {
        state.error = null;
      })
      .addMatcher(isRejected(register, login), (state, action) => {
        state.error = action.payload ?? action.error.message
      });
  },
});

export const {authReducer} = authSlice.reducer
