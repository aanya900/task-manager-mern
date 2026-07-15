import { useEffect, useState } from "react";

const empty = { title: "", description: "", status: "todo", dueDate: "" };
export default function TaskForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(empty);
  useEffect(() => setForm(editing ? { ...editing, dueDate: editing.dueDate ? editing.dueDate.slice(0, 10) : "" } : empty), [editing]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  function submit(e) { e.preventDefault(); onSave(form); if (!editing) setForm(empty); }
  return <form className="task-form" onSubmit={submit}><h2>{editing ? "Edit task" : "Add a task"}</h2>
    <input name="title" value={form.title} onChange={change} placeholder="What needs to be done?" required />
    <textarea name="description" value={form.description} onChange={change} placeholder="Add details (optional)" rows="3" />
    <div className="form-row"><label>Status<select name="status" value={form.status} onChange={change}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select></label><label>Due date<input name="dueDate" type="date" value={form.dueDate} onChange={change} /></label></div>
    <div className="actions"><button>{editing ? "Save changes" : "Add task"}</button>{editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}</div>
  </form>;
}
