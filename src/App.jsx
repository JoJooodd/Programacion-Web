import { useState } from "react";
import "./App.css";
import TaskForm from "./components/formAddTask.jsx";
import SideBar from "./components/sideBar.jsx";
import CardTask from "./components/cardTask.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const handleAddTask = (task) => {
    setTasks((prev) => {
      const newId = prev.length > 0 ? prev[prev.length - 1].id + 1 : 1;
      return [...prev, { id: newId, ...task }];
    });
  };

  const handleToggleStatus = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, status: !t.status } : t)
    );
  };

  return (
    <>
      <div>
        <SideBar />

        <div className="task-list">
          {tasks.map((t) => (
            <CardTask
              key={t.id}
              id={t.id}
              title={t.title}
              date={t.date}
              description={t.description}
              status={t.status}
              onToggle={handleToggleStatus}
            />
          ))}
        </div>

        <button onClick={() => setShowForm((prev) => !prev)}>
          {showForm ? "Ocultar Formulario" : "Ingresar Estudiante"}
        </button>

        <TaskForm onAdd={handleAddTask} show={showForm} />
      </div>
    </>
  );
}

export default App;
