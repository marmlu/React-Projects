import { useState } from "react";
function App() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  function acceptTaskTitle(event) {
    setTaskTitle(event.target.value);
  }
  function addTask() {
    const newTask = {
      id: Date.now(),
      title: taskTitle,
      completed: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTaskTitle("");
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
      <button onClick={addTask}>Add Task</button>
      <div>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </div>
    </div>
  );
}
export default App;
