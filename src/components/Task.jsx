export default function Task({ task, onDelete, onToggle }) {
  return (
    <div className={`task completed-${task.completed}`} key={task.id}>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <button onClick={() => onToggle(task.id)}>Completed</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}
