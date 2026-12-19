
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Plus, Search, LayoutDashboard, CheckCircle2, Clock3,
  ListTodo, Trash2, Pencil, X, CalendarDays, Flag,
  CircleAlert, RefreshCw
} from "lucide-react";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5001/api/tasks";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: ""
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setError("");
      const response = await axios.get(API);
      setTasks(response.data.data || []);
    } catch {
      setError("Unable to connect to the server. Please check that your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "Completed").length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    progress: tasks.filter((task) => task.status === "In Progress").length
  }), [tasks]);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  const openNewForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : ""
    });
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");
      const payload = {
        ...form,
        title: form.title.trim(),
        dueDate: form.dueDate || null
      };

      if (editingId) {
        await axios.put(`${API}/${editingId}`, payload);
      } else {
        await axios.post(API, payload);
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task. Please try again.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      await fetchTasks();
    } catch {
      setError("Unable to delete task. Please try again.");
    }
  };

  const updateStatus = async (task, status) => {
    try {
      await axios.put(`${API}/${task._id}`, { status });
      await fetchTasks();
    } catch {
      setError("Unable to update task status.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "No due date";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><CheckCircle2 size={23} /></div>
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>
        <a href="#dashboard" className="nav-item active">
  <LayoutDashboard size={19} />
  <span>Dashboard</span>
</a>
<button
  className="nav-item"
  onClick={() => {
    document.getElementById("tasks")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }}
>
  <ListTodo size={19} />
  <span>My Tasks</span>
  <span className="nav-count">{stats.total}</span>
</button>

        <div className="sidebar-bottom">
          <div className="profile-avatar">T</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar" id="dashboard">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>
          <button className="primary-button" onClick={openNewForm}>
            <Plus size={18} /> Add New Task
          </button>
        </header>

        <section className="welcome-section">
          <div>
            <p className="welcome-kicker">YOUR PRODUCTIVITY SPACE</p>
            <h2>Stay focused. Get things done.</h2>
            <p>Organize your work and make progress, one task at a time.</p>
          </div>
          <div className="welcome-decoration"><CheckCircle2 size={65} /></div>
        </section>

        {error && (
          <div className="error-banner">
            <CircleAlert size={18} />
            <span>{error}</span>
            <button onClick={() => setError("")} aria-label="Dismiss error"><X size={17} /></button>
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><ListTodo size={21} /></div>
            <p>Total tasks</p>
            <h3>{stats.total}</h3>
            <small>All your tasks</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon green"><CheckCircle2 size={21} /></div>
            <p>Completed</p>
            <h3>{stats.completed}</h3>
            <small>Tasks finished</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange"><Clock3 size={21} /></div>
            <p>In progress</p>
            <h3>{stats.progress}</h3>
            <small>Currently working on</small>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><CalendarDays size={21} /></div>
            <p>Pending</p>
            <h3>{stats.pending}</h3>
            <small>Waiting to start</small>
          </div>
        </section>

        <section className="tasks-section" id="tasks">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and track your daily activities.</p>
            </div>
            <button className="refresh-button" onClick={fetchTasks} title="Refresh tasks">
              <RefreshCw size={17} />
            </button>
          </div>

          <div className="task-toolbar">
            <div className="search-box">
              <Search size={18} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tasks..."
              />
            </div>
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">
              <RefreshCw className="loading-icon" size={30} />
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><ListTodo size={30} /></div>
              <h3>{tasks.length === 0 ? "No tasks yet" : "No matching tasks"}</h3>
              <p>{tasks.length === 0
                ? "Create your first task and start organizing your day."
                : "Try changing your search or filter."}</p>
              {tasks.length === 0 && (
                <button className="primary-button" onClick={openNewForm}>
                  <Plus size={17} /> Create your first task
                </button>
              )}
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-main">
                    <div className={`task-check ${task.status === "Completed" ? "checked" : ""}`}>
                      {task.status === "Completed" && <CheckCircle2 size={17} />}
                    </div>
                    <div className="task-details">
                      <h3 className={task.status === "Completed" ? "completed-title" : ""}>
                        {task.title}
                      </h3>
                      {task.description && <p>{task.description}</p>}
                      <div className="task-meta">
                        <span><CalendarDays size={14} /> {formatDate(task.dueDate)}</span>
                        <span className={`priority ${task.priority.toLowerCase()}`}>
                          <Flag size={13} /> {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="task-actions">
                    <select
                      className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`}
                      value={task.status}
                      onChange={(event) => updateStatus(task, event.target.value)}
                      aria-label={`Status for ${task.title}`}
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <button onClick={() => openEditForm(task)} title="Edit task" aria-label="Edit task">
                      <Pencil size={17} />
                    </button>
                    <button className="delete-button" onClick={() => deleteTask(task._id)} title="Delete task" aria-label="Delete task">
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="footer">
          <span>© 2026 TaskFlow</span>
          <span>Built to help you stay organized.</span>
        </footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="task-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <p className="eyebrow">{editingId ? "UPDATE YOUR WORK" : "PLAN YOUR WORK"}</p>
                <h2>{editingId ? "Edit Task" : "Create a Task"}</h2>
              </div>
              <button className="close-button" onClick={() => setShowForm(false)} aria-label="Close">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Task title *</label>
              <input
                required
                maxLength={100}
                placeholder="What needs to get done?"
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
              />

              <label>Description</label>
              <textarea
                rows={3}
                placeholder="Add some details..."
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
              />

              <div className="form-row">
                <div>
                  <label>Priority</label>
                  <select
                    value={form.priority}
                    onChange={(event) => setForm({ ...form, priority: event.target.value })}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div>
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(event) => setForm({ ...form, status: event.target.value })}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              <label>Due date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
              />

              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  <Plus size={17} /> {editingId ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
