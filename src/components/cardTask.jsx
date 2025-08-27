import '../styles/cardTask.css';


export default function CardTask({id, title, date, description, status, onToggle}) {
    return(
        <div className="card-task">
            <button
                className={`status ${status ? "completed" : "pending"}`}
                onClick={() => onToggle(id)}
                type="button"
            >
                {status ? "C" : "P"}
            </button> 
            <div className='details'>
                <strong>Tarea no: {id}</strong>
                {/* <span className='id'>Tarea no: {id}</span> */}
                <strong>{title}</strong>
                <span className="date">Entregar: {date}</span>
                <span className="description">{description}</span>
            </div>
        </div>
    );
}

