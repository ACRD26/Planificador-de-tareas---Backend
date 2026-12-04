function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="task-card">
      <div>
        <h3>{task.name}</h3>
        <p>{task.description}</p>
        <p><strong>Asignado a:</strong> {task.assignedTo}</p>
        <p><strong>Fecha:</strong> {task.dueDate}</p>
        <span className={`status ${task.status === 'HECHO' ? 'status-done' : ''}`}>
          {task.status}
        </span>
      </div>

      <div className="card-buttons">
        <button onClick={() => onEdit(task)}>Editar</button>
        <button className="delete-button" onClick={() => onDelete(task.id)}>Eliminar</button>
      </div>
    </article>
  );
}

export default TaskCard;
