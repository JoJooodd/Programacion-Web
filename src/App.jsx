import { useState } from "react";
import "./App.css";
import TaskForm from "./components/formAddTask.jsx";
import SideBar from "./components/sideBar.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const handleAddTask = (task) => {
    setTasks((prev) => {
      const newId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;
      return [...prev, { id: newId, ...task }];
    });
  };

  return (
    <>
      <div>
        <div className="title">
          <h1>Registro de Tareas</h1>
          <p>Administra tus tareas fácilmente</p>
        </div>
        <button onClick={() => setShowForm((prev) => !prev)}>
          {showForm ? "Ocultar Formulario" : "Ingresar Estudiante"}
        </button>
        <TaskForm onAdd={handleAddTask} show={showForm} />
          {tasks.map((t) => (
            <p>
              <strong>
              Tarea no: {t.id} <br />
              {t.title}</strong><br />
              Entregar: {t.date || "sin fecha"}<br />
              {t.description}
            </p>
          ))}
      </div>
    </>
  );
}

export default App;
