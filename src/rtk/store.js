import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./todosSlice";
import filterReducer from "./filterSlice";

const store = configureStore({
  reducer: {
    todos: todosReducer,
    filter: filterReducer,
    // ...другие редьюсеры, если есть
  },
});

export default store;
