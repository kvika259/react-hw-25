import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    add: (state, action) => {
      state.value.push(action.payload);
    },
    deleteTodo: (state, action) => {
      state.value = state.value.filter((item) => item.id !== action.payload);
    },
    completed: (state, action) => {
      state.value = state.value.map((item) => {
        if (item.id == action.payload) {
          return { ...item, completed: !item.completed };
        }
        return item;
      });
    },
    clearCompleted: (state) => {
      state.value = state.value.filter((item) => item.completed !== true);
    },
  },
});

export const { add, deleteTodo, completed, clearCompleted } =
  todosSlice.actions;
export default todosSlice.reducer;
