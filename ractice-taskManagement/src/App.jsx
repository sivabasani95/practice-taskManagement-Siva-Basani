import { Routes, Route } from "react-router-dom";
import TaskList from "./components/TaskList";
import TaskDetail from "./components/TaskDetail";

function App() {
  return(
    <div>
      <h1>Task Management App</h1>
      <Routes>
        <Route path="/" element={<TaskList/>} />
        <Route path="/task/:id" element={<TaskDetail/>} />
      </Routes>
    </div>
  );
}
export default App;