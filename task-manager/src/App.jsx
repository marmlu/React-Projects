import { useState } from "react";
import "./App.css";
function App() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  function acceptTaskTitle(event) {
    setTaskTitle(event.target.value);
  }
  function addTask() {
    const newTask = {
      id: Date.now(),
      title: taskTitle.trim(),
      completed: false,
    };
    if (taskTitle.trim() === "") {
      alert("Please enter a task!");
      setTaskTitle("");
      return;
    } else if (
      tasks.some(
        (task) =>
          task.title.trim().toLowerCase() === taskTitle.trim().toLowerCase(),
      )
    ) {
      alert("This task already exists!");
      setTaskTitle("");
      return;
    } else {
      setTasks((prevTasks) => [...prevTasks, newTask]);
      setTaskTitle("");
    }
  }
  function deleteTask(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }
  function startEditing(task) {
    setEditingTaskId(task.id);
    setEditingTitle(task.title);
  }
  function saveTask() {
    if (editingTitle.trim() === "") {
      alert("Empty title can not be saved!");
      return;
    }
    if (
      tasks.some(
        (task) =>
          task.id !== editingTaskId &&
          task.title.trim().toLowerCase() === editingTitle.trim().toLowerCase(),
      )
    ) {
      alert("Duplicate title can not be saved!");
      return;
    }
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (editingTaskId === task.id) {
          return { ...task, title: editingTitle.trim() };
        } else {
          return task;
        }
      }),
    );
    setEditingTaskId(null);
    setEditingTitle("");
  }
  function toggleTaskCompletion(taskId) {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, completed: !task.completed };
        } else {
          return task;
        }
      }),
    );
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
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {editingTaskId === task.id ? (
                <>
                  {" "}
                  <input
                    value={editingTitle}
                    onChange={(event) => setEditingTitle(event.target.value)}
                    type="text"
                    placeholder="Edit a task"
                  />
                  <button onClick={saveTask}>Save</button>
                </>
              ) : (
                <>
                  {task.title}
                  {<button onClick={() => deleteTask(task.id)}>Delete</button>}
                  {<button onClick={() => startEditing(task)}>Edit</button>}
                  {
                    <button onClick={() => toggleTaskCompletion(task.id)}>
                      {task.completed ? "Undo" : "Complete"}
                    </button>
                  }
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default App;
