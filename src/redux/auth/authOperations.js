import { createAsyncThunk, rejectWithValue } from "@reduxjs/toolkit";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_API_URL ?? "/api";

export const getErrorMessage = (error) => {
  error.response?.data?.message ?? error.message;
  const tokenSettings = {
    set(token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    },
    unSet() {
      axios.defaults.headers.common.Authorization = ``;
    },
  };
};

// post @/users/signup
// body: {name, email, password}
const register = createAsyncThunk(
  "auth/register",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = axios.post("/users/sighnup", credentials);
      tokenSettings.set(data.token);

      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

// post @/users/login
// body: {email, password}
const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = axios.post("/users/login", credentials);
      tokenSettings.set(data.token);

      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

// post @/users/login
// body: {email, password}
const logout = createAsyncThunk("auth/logout", async () => {
  try {
    await axios.post("/users/logout");
  } catch (err) {
    console.error(getErrorMessage(err));
  } finally {
    tokenSettings.unSet();
  }
});

// get @/users/current
// headers: Authorization: Bearer token
const fetchCurrentUser = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue, getState }) => {
    const persistedToken = getState().auth.token;
    tokenSettings.set(persistedToken);
    try {
      const data = await axios.get("/users/current");
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
  { condition: (_, { getState }) => getState().auth.token !== null },
);

const operations = {register, login, logout, fetchCurrentUser}

export default operations
