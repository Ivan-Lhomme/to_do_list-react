import { useState } from "react";
import Form from "./components/Form.jsx";
import Tasks from "./components/Tasks.jsx";
import TaskManager from "./backend/managers/TaskManager.js";

const tasksManager = TaskManager.loadFromLocal();

export default function App() {
  const [tasks, setTasks] = useState(tasksManager.getAllToJSON());

  const addTask = (newTask) => {
    const tasksClone = [...tasks];
    tasksManager.createTask(newTask);
    tasksManager.storeToLocal();

    tasksClone.push(tasksManager.getLastTask());
    setTasks(tasksClone);
  };

  return (
    <>
      <Form addTask={addTask} />
      <Tasks tasks={tasks} setTasks={setTasks} tasksManager={tasksManager} />
    </>
  );
}
