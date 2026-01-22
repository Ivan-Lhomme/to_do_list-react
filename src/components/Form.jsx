import { useState } from "react";

export default function Form({ addTask }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const newTask = { title: taskTitle, description: taskDescription };
    addTask(newTask);

    setTaskTitle("");
    setTaskDescription("");
  };

  const onChange = (value, setter) => {
    setter(value);
  };

  return (
    <form action="submit" onSubmit={handleSubmit} id="addTask">
      <input
        value={taskTitle}
        type="text"
        placeholder="Task title"
        onChange={(event) => onChange(event.target.value, setTaskTitle)}
        required
      />
      <input
        value={taskDescription}
        type="text"
        placeholder="Task description"
        onChange={(event) => onChange(event.target.value, setTaskDescription)}
      />
      <button>Add</button>
    </form>
  );
}
