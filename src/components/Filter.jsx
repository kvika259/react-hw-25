import { useDispatch } from "react-redux";
import { all, completed, notCompleted } from "../rtk/filterSlice";

const Filter = () => {
  const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => dispatch(all())}>Все</button>
      <button onClick={() => dispatch(notCompleted())}>Активные</button>
      <button onClick={() => dispatch(completed())}>Выполненные</button>
    </div>
  );
};

export default Filter;
