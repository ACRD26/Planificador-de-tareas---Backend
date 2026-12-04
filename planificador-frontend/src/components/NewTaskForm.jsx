import { useEffect, useState } from 'react';

const emptyTask = {
  name: '',
  description: '',
  assignedTo: '',
  dueDate: '',
  status: 'PENDIENTE'
};

function NewTaskForm({ taskToEdit, onSave, onCancel }) {
  const [task, setTask] = useState(emptyTask);

  useEffect(() => {
    if (taskToEdit) {
      setTask({
        name: taskToEdit.name,
        description: taskToEdit.description,
        assignedTo: taskToEdit.assignedTo,
        dueDate: taskToEdit.dueDate,
        status: taskToEdit.status
      });
    } else {
      setTask(emptyTask);
    }
  }, [taskToEdit]);

  function handleChange(event) {
    setTask({ ...task, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(task);
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{taskToEdit ? 'Editar tarea' : 'Nueva tarea'}</h2>

      <label>Nombre de la tarea</label>
      <input name="name" value={task.name} onChange={handleChange} required />

      <label>Descripción</label>
      <textarea name="description" value={task.description} onChange={handleChange} required />

      <label>Asignado a</label>
      <input name="assignedTo" value={task.assignedTo} onChange={handleChange} required />

      <label>Fecha de entrega</label>
      <input type="date" name="dueDate" value={task.dueDate} onChange={handleChange} required />

      <label>Estado</label>
      <select name="status" value={task.status} onChange={handleChange}>
        <option value="PENDIENTE">Pendiente</option>
        <option value="EN PROGRESO">En progreso</option>
        <option value="REVISIÓN">Revisión</option>
        <option value="HECHO">Hecho</option>
      </select>

      <div className="form-buttons">
        <button type="submit">{taskToEdit ? 'Guardar cambios' : 'Agregar tarea'}</button>
        <button type="button" className="cancel-button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

export default NewTaskForm;
