import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getErrorMessage } from '../auth/auth-operations';

// GET @ /tasks
const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get('/tasks');
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// POST @ /tasks
const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (description, { rejectWithValue }) => {
    const todo = {
      description,
      completed: false,
    };

    try {
      const { data } = await axios.post('/tasks', todo);
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// DELETE @ /tasks/:id
const deleteTodo = createAsyncThunk(
  'todos/deleteTodo',
  async (todoId, { rejectWithValue }) => {
    try {
      await axios.delete(`/tasks/${todoId}`);
      return todoId;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// PATCH @ /tasks/:id
const toggleCompleted = createAsyncThunk(
  'todos/toggleCompleted',
  async ({ id, completed }, { rejectWithValue }) => {
    try {
      const { data } = await axios.patch(`/tasks/${id}`, { completed });
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const todosOperations = {
  fetchTodos,
  addTodo,
  deleteTodo,
  toggleCompleted,
};
export default todosOperations;