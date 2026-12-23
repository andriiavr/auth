import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
} from "@reduxjs/toolkit";
import todosOperations from "./toDosOperations";
import authOperations from "../auth/authOperations";

const { fetchTodos, addTodo, deleteTodo, toggleCompleted } = todosOperations;

const allOperations = [fetchTodos, addTodo, deleteTodo, toggleCompleted];

const initialState = {
  items: [],
  filter: "",
  loading: false,
  error: null,
};

const toDosSlice = createSlice({
  name: "toDos",
  initialState,
  reducers: {
    changeFilter(state, { payload }) {
      state.filter = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.fulfilled, (state, { payload }) => {
        state.items = payload;
      })
      .addCase(addTodo.fulfilled, (state, { payload }) => {
        state.items.push(payload);
      })
      .addCase(deleteTodo.fulfilled, (state, { payload }) => {
        state.items.filter(({ id }) => id != payload);
      })
      .addCase(toggleCompleted.fulfilled, (state, { payload }) => {
        const toDo = state.items.find(({ id }) => id === payload);
        if (toDo) {
          Object.assign(toDo, payload);
        }
      })
      .addCase(authOperations.logout.fulfilled, () => initialState)
      .addMatcher(isPending(...allOperations), (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isFulfilled(...allOperations), (state) => {
        state.loading = false;
      })
      .addMatcher(isRejected(...allOperations), (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error.message;
      });
  },
});

export const { toDosReducer } = toDosSlice.reducer;
export const { changeFilter } = toDosSlice.actions;
