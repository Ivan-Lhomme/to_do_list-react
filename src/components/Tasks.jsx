import { useState } from "react";
import Task from "./Task.jsx";

export default function Tasks({ tasks, setTasks, tasksManager }) {
  const deleteTask = (taskId) => {
    tasksManager.deleteTask(taskId);
    tasksManager.storeToLocal();

    setTasks(tasksManager.getAllToJSON());
  };
  const toggleTask = (taskId) => {
    tasksManager.toggleTask(taskId);
    tasksManager.storeToLocal();

    setTasks(tasksManager.getAllToJSON());
  };

  return (
    <div id="tasks">
      {tasks.map((task) => {
        return <Task task={task} onDelete={deleteTask} onToggle={toggleTask} />;
      })}
    </div>
  );
}
