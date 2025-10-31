// Este componente representa una tarea individual dentro de la lista.
import { useDispatch } from "react-redux";  // Permite enviar acciones al store
import { toggleTask, deleteTask } from "../redux/actions"; // Acciones para modificar el estado

export default function TaskItem({ task }) {
  const dispatch = useDispatch();

  return (
    <li
      style={{
        listStyle: "none",
        margin: "10px 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#222",
        padding: "8px 12px",
        borderRadius: "8px",
      }}
    >
      <span
        style={{
          textDecoration: task.completada ? "line-through" : "none",
          color: task.completada ? "#777" : "#fff",
          cursor: "pointer",
          flexGrow: 1,
        }}
      >
        {task.titulo}
      </span>

      {/* Contenedor de botones */}
      <div style={{ display: "flex", gap: "8px" }}>
        {/* Botón de completar */}
        <button
          onClick={() => dispatch(toggleTask(task.id))}
          style={{
            backgroundColor: task.completada ? "green" : "gray",
            border: "none",
            color: "white",
            padding: "6px 8px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          title={task.completada ? "Marcar como pendiente" : "Marcar como completada"}
        >
          ✅
        </button>

        {/* Botón de eliminar */}
        <button
          onClick={() => dispatch(deleteTask(task.id))}
          style={{
            backgroundColor: "#e74c3c",
            border: "none",
            color: "white",
            padding: "6px 8px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          title="Eliminar tarea"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
