
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/tasks");
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Failed to load tasks");
      if (!Array.isArray(data)) throw new Error("Invalid server response");

      setTasks(data);
      setError("");
    } catch (err) {
      setTasks([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, subject, priority, dueDate })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Unable to add task");

      setTitle("");
      setSubject("");
      setPriority("Medium");
      setDueDate("");

      await fetchTasks();
      alert("Task added successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "Pending").length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>📚 StudyMate</h2>
        <p className="nav-active">▦ Dashboard</p>
        <p>✓ My Tasks</p>
        <p>📅 Schedule</p>
        <p>⚙ Settings</p>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Student Dashboard</h1>
            <p>Welcome! Manage your study activities.</p>
          </div>
          <span className="profile">👨‍🎓 Student</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <span>Pending Tasks</span>
            <h2>{pending}</h2>
          </div>
          <div className="stat-card">
            <span>Completed Tasks</span>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <h2>➕ Add New Task</h2>

            <form onSubmit={addTask}>
              <label>Task Title</label>
              <input
                placeholder="Enter task title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />

              <label>Subject</label>
              <input
                placeholder="Enter subject"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                required
              />

              <label>Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                required
              />

              <button type="submit">Add Task</button>
            </form>
          </div>

          <div className="panel">
            <h2>📋 My Tasks</h2>

            {loading ? (
              <p>Loading tasks...</p>
            ) : error ? (
              <div>
                <p className="error">{error}</p>
                <button onClick={fetchTasks}>Retry</button>
              </div>
            ) : tasks.length === 0 ? (
              <p>No tasks yet. Add your first task!</p>
            ) : (
              tasks.map(task => (
                <div className="task-card" key={task._id}>
                  <h3>{task.title}</h3>
                  <p>Subject: {task.subject}</p>
                  <p>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "Not set"}</p>
                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                  <span className="status">{task.status}</span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
