import { useState, useRef } from "react";
import "./App.css";
import TaskForm from "./components/formAddTask.jsx";
import SideBar from "./components/sideBar.jsx";
import CardTask from "./components/cardTask.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const nextIdRef = useRef(1);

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

  return (
    <>
      <div>
        <SideBar onToggleForm={() => setShowForm(s => !s)} />

        <div className="task-list">
          {tasks.map((t) => (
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
          ))}
        </div>

        <TaskForm onAdd={handleAddTask} show={showForm} />
      </div>
    </>
  );
}

export default App;
