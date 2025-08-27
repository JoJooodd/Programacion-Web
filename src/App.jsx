import { useState, useRef, useMemo } from "react";
import "./App.css";
import TaskForm from "./components/formAddTask.jsx";
import SideBar from "./components/sideBar.jsx";
import CardTask from "./components/cardTask.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useLocalStorage("app:tasks", []);
  const [filter, setFilter] = useLocalStorage("app:filter", "all"); // 'all' | 'pending' | 'completed'
  const [nextId, setNextId] = useLocalStorage("app:nextId", 1);

  const handleAddTask = (task) => {
    setTasks(prev => [...prev, { id: nextId, status: false, ...task }]);
    setNextId(n => n + 1);
    setShowForm(false);
  };

  const handleToggleStatus = (id) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, status: !t.status } : t)));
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
