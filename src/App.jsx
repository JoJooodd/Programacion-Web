import { useState, useRef, useMemo } from "react";
import "./App.css";
import TaskForm from "./components/formAddTask.jsx";
import SideBar from "./components/sideBar.jsx";
import CardTask from "./components/cardTask.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const nextIdRef = useRef(1);
  const [filter, setFilter] = useState("all");   // 'all' | 'pending' | 'completed'

  const handleAddTask = (task) => {
    const id = nextIdRef.current++;
    setTasks(prev => [...prev, { id, status: false, ...task }]);
    setShowForm(false);
  };

  const handleToggleStatus = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, status: !t.status } : t)
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const filteredTasks = useMemo(() => {
    if (filter === "pending") return tasks.filter(t => !t.status);
    if (filter === "completed") return tasks.filter(t => t.status);
    return tasks; // all
  }, [tasks, filter]);

  const total = tasks.length;
  const pendingCount = tasks.filter(t => !t.status).length;
  const completedCount = total - pendingCount;

  return (
    <>
      <div>
        <SideBar onToggleForm={() => setShowForm(s => !s)} />

        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            Todas ({total})
          </button>
          <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}
          >
            Pendientes ({pendingCount})
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completadas ({completedCount})
          </button>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty">No hay tareas para este filtro.</p>
          ) : (
            filteredTasks.map((t) => (
              <CardTask
                key={t.id}
                id={t.id}
                title={t.title}
                date={t.date}
                description={t.description}
                status={t.status}
                onToggle={() => handleToggleStatus(t.id)}
                onDelete={() => handleDeleteTask(t.id)}
              />
            ))
          )}
        </div>

        <TaskForm onAdd={handleAddTask} show={showForm} />
      </div>
    </>
  );
}

export default App;
