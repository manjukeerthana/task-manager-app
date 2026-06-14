import { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import FilterBar from "./components/FilterBar";
import { fetchTasks, createTask, updateTask, deleteTask } from "./services/api";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const loadTasks = useCallback(async (filter) => {
    try {
      setApiError("");
      const data = await fetchTasks(filter);
      setTasks(data);
    } catch {
      setApiError("Could not load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks(activeFilter);
  }, [activeFilter, loadTasks]);

  async function handleCreate(formData) {
    try {
      await createTask(formData);
      loadTasks(activeFilter);
    } catch (err) {
      setApiError(err.message);
    }
  }

  async function handleUpdate(formData) {
    try {
      await updateTask(editingTask.id, formData);
      setEditingTask(null);
      loadTasks(activeFilter);
    } catch (err) {
      setApiError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      loadTasks(activeFilter);
    } catch (err) {
      setApiError(err.message);
    }
  }

  function handleFilterChange(filter) {
    setActiveFilter(filter);
    setLoading(true);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">TaskFlow</h1>
        <p className="app-subtitle">Stay organised. Ship faster.</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <TaskForm
            onSubmit={editingTask ? handleUpdate : handleCreate}
            initialData={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </section>

        <section className="tasks-section">
          <div className="tasks-header">
            <h2 className="tasks-heading">Tasks</h2>
            <FilterBar activeFilter={activeFilter} onChange={handleFilterChange} />
          </div>

          {apiError && (
            <div className="api-error">
              ⚠️ {apiError}
            </div>
          )}

          {loading ? (
            <div className="loading">Loading tasks…</div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks here yet.</p>
              <p className="empty-hint">Add one using the form on the left.</p>
            </div>
          ) : (
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={setEditingTask}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
