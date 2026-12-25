import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import toDosReducer from "./toDos/toDosSlice"
import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/es/storage";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import persistStore from "redux-persist/es/persistStore";

const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["token"],
};

export const store = configureStore({
  reducer: {
    toDos: toDosReducer,
    auth: persistReducer(authPersistConfig, authReducer),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    }),
  devTools: import.meta.env.DEV,
});

export const persistor = persistStore(store)