import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: "all",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    all: (state) => {
      state.value = "all";
    },
    completed: (state) => {
      state.value = "true";
    },
    notCompleted: (state) => {
      state.value = "false";
    },
  },
});

export const { all, completed, notCompleted } = filterSlice.actions;
export default filterSlice.reducer;
