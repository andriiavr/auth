import { configureStore } from "@reduxjs/toolkit";
import {authReducer} from "./auth/authSlice"
import {toDosReducer} from "./toDos/toDosSlice"
import persistReducer from "redux-persist/es/persistReducer";

export const store = configureStore({
    reducer: {
        toDos: toDosReducer,
        auth: persistReducer(authPersistConfig, authReducer)
    }
})