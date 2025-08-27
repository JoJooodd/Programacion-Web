import { useState } from "react";
import "../styles/formTask.css";

export default function TaskForm({ onAdd, show = false }) {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd?.({ title: title.trim(), date, description: description.trim() });
        setTitle("");
        setDate("");
        setDescription("");
    };

    return (
        <form
            className={`form-task${show ? " visible" : ""}`}
            onSubmit={handleSubmit}
            >
            <div className="form-section">
                <label htmlFor="title"> <strong>Título</strong></label>
                <input
                id="title"
                type="text"
                placeholder="Ej: HW-04 - Hooks"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className="form-section">
                <label htmlFor="date"> <strong>Fecha</strong></label>
                <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                />
            </div>

            <div className="form-section">
                <label htmlFor="description"><strong>Descripción</strong></label>
                <textarea
                id="description"
                placeholder="Agrega una descripción..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <button className="btn-add-task" type="submit">Agregar Tarea</button>
        </form>
    );
}
