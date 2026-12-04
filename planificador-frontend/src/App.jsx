import { useEffect, useState } from 'react';
import NewTaskForm from './components/NewTaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const API_URL = 'http://localhost:8080/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  async function loadTasks() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('No se pudieron cargar las tareas');
      setTasks(await response.json());
      setError('');
    } catch (err) {
      setError('No se pudo conectar con el servidor. Revisa que Spring Boot esté iniciado.');
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function saveTask(task) {
    try {
      const url = taskToEdit ? `${API_URL}/${taskToEdit.id}` : API_URL;
      const method = taskToEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      });

      if (!response.ok) {
        throw new Error('Revisa que todos los campos estén completos.');
      }

      setTaskToEdit(null);
      setShowForm(false);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('No se pudo eliminar la tarea');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  function editTask(task) {
    setTaskToEdit(task);
    setShowForm(true);
  }

  return (
    <main className="container">
      <header className="welcome">
        <p className="eyebrow">TU ESPACIO DE ORGANIZACIÓN</p>
        <h1>¡Hola! Bienvenida a tu agenda 💜</h1>
        <p>Organiza tus actividades y avanza paso a paso hacia tus objetivos.</p>
        <button onClick={() => { setTaskToEdit(null); setShowForm(!showForm); }}>
          {showForm ? 'Cerrar formulario' : '+ Nueva tarea'}
        </button>
      </header>

      {showForm && (
        <NewTaskForm
          taskToEdit={taskToEdit}
          onSave={saveTask}
          onCancel={() => { setShowForm(false); setTaskToEdit(null); }}
        />
      )}

      <section className="summary">
        <div className="summary-card">
          <p>Total de tareas</p>
          <h2>{tasks.length}</h2>
        </div>
        <div className="summary-card done">
          <p>Tareas completadas</p>
          <h2>{tasks.filter(task => task.status === 'HECHO').length}</h2>
        </div>
        <div className="summary-card pending">
          <p>Tareas pendientes</p>
          <h2>{tasks.filter(task => task.status === 'PENDIENTE').length}</h2>
        </div>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="agenda">
        <h2>Mis tareas</h2>
        <TaskList tasks={tasks} onEdit={editTask} onDelete={deleteTask} />
      </section>
    </main>
  );
}

export default App;
