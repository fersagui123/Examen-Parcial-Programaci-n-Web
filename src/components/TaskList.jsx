// Este componente se encarga de mostrar la lista completa de tareas.
import { useSelector } from "react-redux"; // Permite acceder al estado global de Redux
import TaskItem from "./TaskItem"; // Importa el componente que representa una tarea individual

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks); // Obtiene el arreglo de tareas desde el estado global del store

  const pendingTasks = tasks.filter((t) => !t.completada); // Filtra las tareas según su estado (pendiente o completada)
  const completedTasks = tasks.filter((t) => t.completada);

  return (
    <div>
      {pendingTasks.length === 0 && completedTasks.length === 0 ? (
        <p>No hay tareas aún 😴</p>
      ) : (
        <>
          <ul style={{ padding: 0 }}>
            {pendingTasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </ul>

          {completedTasks.length > 0 && (
            <>
              <hr
                style={{
                  margin: "1.5rem 0",
                  borderColor: "#444",
                  opacity: 0.5,
                }}
              />
              <h4 style={{ color: "#bbb", marginBottom: "0.5rem" }}>
                Tareas completadas ✅
              </h4>
              <ul style={{ padding: 0 }}>
                {completedTasks.map((task) => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </div>
  );
}
