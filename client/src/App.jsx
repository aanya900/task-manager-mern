import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { api, serverUrl } from "./api";
import AuthForm from "./components/AuthForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    api("/auth/me").then((data) => setUser(data.user)).catch(() => localStorage.removeItem("token"));
  }, []);

  useEffect(() => {
    if (!user) return;
    api("/tasks").then(setTasks).catch((err) => setMessage(err.message));
    const socket = io(serverUrl);
    socket.emit("join-user-room", user.id);
    socket.on("task-change", ({ type, task }) => {
      setTasks((current) => {
        if (type === "created") return current.some((item) => item._id === task._id) ? current : [task, ...current];
        if (type === "updated") return current.map((item) => item._id === task._id ? task : item);
        return current.filter((item) => item._id !== task._id);
      });
    });
    return () => socket.disconnect();
  }, [user]);

  const visibleTasks = useMemo(() => tasks.filter((task) => (filter === "all" || task.status === filter) && task.title.toLowerCase().includes(search.toLowerCase())), [tasks, filter, search]);
  async function saveTask(form) {
    try {
      if (editing) { const task = await api(`/tasks/${editing._id}`, { method: "PUT", body: JSON.stringify(form) }); setTasks((all) => all.map((item) => item._id === task._id ? task : item)); setEditing(null); }
      else { const task = await api("/tasks", { method: "POST", body: JSON.stringify(form) }); setTasks((all) =>
  all.some((item) => item._id === task._id) ? all : [task, ...all]
); }
    } catch (err) { setMessage(err.message); }
  }
  
  async function changeStatus(task, status) {
  try {
    const updatedTask = await api(`/tasks/${task._id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: task.title,
        description: task.description,
        status,
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
      })
    });

    setTasks((all) =>
      all.map((item) =>
        item._id === updatedTask._id ? updatedTask : item
      )
    );
  } catch (err) {
    setMessage(err.message);
  }
}
  async function deleteTask(id) { if (!window.confirm("Delete this task?")) return; try { await api(`/tasks/${id}`, { method: "DELETE" }); setTasks((all) => all.filter((task) => task._id !== id)); } catch (err) { setMessage(err.message); } }
  function logout() { localStorage.removeItem("token"); setUser(null); setTasks([]); }

  if (!user) return <AuthForm onAuthenticated={setUser} />;
  return <main className="app"><header><div><p className="eyebrow">TASKFLOW</p><h1>Hello, {user.name.split(" ")[0]}!</h1><p className="muted">Keep your work clear and moving.</p></div><button className="secondary logout" onClick={logout}>Log out</button></header>
    {message && <p className="error notice">{message}<button onClick={() => setMessage("")}>×</button></p>}
    <TaskForm editing={editing} onSave={saveTask} onCancel={() => setEditing(null)} />
    <section className="toolbar"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." /><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All tasks</option><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Completed</option></select><span>{visibleTasks.length} task{visibleTasks.length === 1 ? "" : "s"}</span></section>
    <TaskList tasks={visibleTasks} onEdit={setEditing} onDelete={deleteTask} onStatus={changeStatus} />
  </main>;
}
