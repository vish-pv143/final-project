import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  completed: []
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask(state, action) {
      state.items.push({ id: Date.now(), text: action.payload, done: false });
    },
    deleteTask(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    markComplete(state, action) {
      const id = action.payload;
      const idx = state.items.findIndex(t => t.id === id);
      if (idx !== -1) {
        const task = { ...state.items[idx], done: true };
        state.completed.push(task);
        state.items = state.items.filter(t => t.id !== id);
      }
    },
    resetAll(state) {
      state.items = [];
      state.completed = [];
    }
  }
});

export const { addTask, deleteTask, markComplete, resetAll } = todoSlice.actions;
export default todoSlice.reducer;
