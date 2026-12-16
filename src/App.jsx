import { Provider } from "react-redux";
import NewTask from "./components/NewTask";
import store from "./rtk/store";
import List from "./components/List";

function App() {
  return (
    <>
      <Provider store={store}>
        <NewTask />
        <List />
      </Provider>
    </>
  );
}

export default App;
