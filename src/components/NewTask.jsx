import { useState } from "react";
import { useDispatch } from "react-redux";
import { add } from "../rtk/todosSlice";

const NewTask = () => {
  const [title, setTitle] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(add({ title: title, id: crypto.randomUUID(), completed: false }));
  };
  return (
    <>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={handleAdd}> Добавить</button>
    </>
  );
};

export default NewTask;
