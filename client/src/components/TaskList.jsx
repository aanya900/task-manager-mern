const names = { todo: "To do", "in-progress": "In progress", done: "Completed" };
export default function TaskList({ tasks, onEdit, onDelete, onStatus }) {
  if (!tasks.length) return <div className="empty"><h2>No tasks found</h2><p>Add a task above, or change your filter.</p></div>;
  return <section className="task-list">{tasks.map((task) => <article className="task-card" key={task._id}>
    <div className="task-card-head"><span className={`badge ${task.status}`}>{names[task.status]}</span><div><button className="icon-button" onClick={() => onEdit(task)} aria-label="Edit task">✎</button><button className="icon-button danger" onClick={() => onDelete(task._id)} aria-label="Delete task">×</button></div></div>
    <h3>{task.title}</h3>{task.description && <p>{task.description}</p>}{task.dueDate && <small>Due {new Date(task.dueDate).toLocaleDateString()}</small>}
    <select className="quick-status" value={task.status} onChange={(e) => onStatus(task, e.target.value)} aria-label="Change task status"><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Completed</option></select>
  </article>)}</section>;
}
