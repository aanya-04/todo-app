// src/store/slices/taskSlice.ts

import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { TaskState, Task, SortOption, Priority, TaskStatus } from '../../types';
import {
  fetchUserTasks,
  addNewTask,
  updateExistingTask,
  deleteExistingTask,
} from '../../services/taskService';

const initialState: TaskState = {
  tasks: [],
  isLoading: false,
  error: null,
  filter: {},
  sortBy: SortOption.SMART,
};

/**
 * Fetch tasks
 */
export const fetchTasks = createAsyncThunk(
  'tasks/fetch',
  async (userId: string, { rejectWithValue }) => {
    try {
      const tasks = await fetchUserTasks(userId);
      return tasks;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Add task
 */
export const addTask = createAsyncThunk(
  'tasks/add',
  async (
    task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>,
    { rejectWithValue }
  ) => {
    try {
      const newTask = await addNewTask(task);
      return newTask;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Update task
 */
export const updateTask = createAsyncThunk(
  'tasks/update',
  async (task: Task, { rejectWithValue }) => {
    try {
      await updateExistingTask(task);
      return task;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Delete task
 */
export const deleteTask = createAsyncThunk(
  'tasks/delete',
  async (taskId: string, { rejectWithValue }) => {
    try {
      await deleteExistingTask(taskId);
      return taskId;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
    setFilter: (
      state,
      action: PayloadAction<{
        status?: TaskStatus;
        priority?: Priority;
        category?: string;
        searchQuery?: string;
      }>
    ) => {
      state.filter = action.payload;
    },
    clearFilter: (state) => {
      state.filter = {};
    },
    clearError: (state) => {
      state.error = null;
    },
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchTasks.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.isLoading = false;
      state.tasks = action.payload;
    });
    builder.addCase(fetchTasks.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Add
    builder.addCase(addTask.fulfilled, (state, action) => {
      state.tasks.push(action.payload);
    });

    // Update
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    });

    // Delete
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    });
  },
});

export const { setSortBy, setFilter, clearFilter, clearError, setTasks } =
  taskSlice.actions;
export default taskSlice.reducer;