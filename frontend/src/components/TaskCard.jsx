export default function TaskCard({ task, onEdit, onDelete }) {
  const priorityClass = `priority-badge priority-${task.priority.toLowerCase()}`;
  const statusClass = `status-badge status-${task.status.toLowerCase().replace(" ", "-")}`;

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"? This cannot be undone.`)) {
      onDelete(task.id);
    }
  }

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-badges">
          <span className={priorityClass}>{task.priority}</span>
          <span className={statusClass}>{task.status}</span>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <button className="btn btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
