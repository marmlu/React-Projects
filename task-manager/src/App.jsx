import { useState } from "react";
function App() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  function acceptTaskTitle(event) {
    setTaskTitle(event.target.value);
  }
  return (
    <div>
      <h1>Task Manager</h1>
      <p>Manage your tasks efficiently.</p>
      <input
        value={taskTitle}
        onChange={acceptTaskTitle}
        type="text"
        placeholder="Enter a task"
      />
    </div>
  );
}
export default App;
