import { useDispatch, useSelector } from "react-redux";
import Filter from "./Filter";
import { useState } from "react";
import { clearCompleted, completed, deleteTodo } from "../rtk/todosSlice";

const List = () => {
  const tasks = useSelector((store) => store.todos.value);
  const filterTasks = useSelector((store) => store.filter.value);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((item) => {
    if (filterTasks == "false") {
      return !item.completed;
    }
    if (filterTasks == "true") {
      return item.completed;
    }
    return item;
  });
  console.log(filteredTasks);
  console.log(filterTasks);

  return (
    <div>
      <Filter />
      {filteredTasks.length == 0 ? (
        "Нет задач"
      ) : (
        <ul>
          {filteredTasks.map((item) => (
            <li key={item.id}>
              {item.title} - {item.completed ? "выполнена" : "не выполнена"}
              <button onClick={() => dispatch(deleteTodo(item.id))}>
                Удалить
              </button>
              <button onClick={() => dispatch(completed(item.id))}>
                Переключить статус
              </button>
            </li>
          ))}
        </ul>
      )}
      <button onClick={() => dispatch(clearCompleted())}>
        Удалить все выполненные
      </button>
    </div>
  );
};

export default List;
