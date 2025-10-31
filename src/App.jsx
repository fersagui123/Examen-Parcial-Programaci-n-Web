import { Provider, useSelector } from "react-redux"; // Provider conecta Redux con React
import store from "./redux/store"; // Importa el store global de Redux
import TaskForm from "./components/TaskForm"; // Componente para agregar nuevas tareas
import TaskList from "./components/TaskList"; // Componente que muestra todas las tareas
import "./App.css"; 

function TaskCounter() {
  const tasks = useSelector((state) => state.tasks);  // Obtiene el arreglo de tareas desde el estado global
  const completed = tasks.filter((task) => task.completada).length; // Calcula cuántas tareas tienen la propiedad 'completada' en true
  return ( // Muestra un contador con el número de tareas completadas / total
    <p className="task-counter"> 
      ✅ Tareas completadas: {completed} / {tasks.length} 
    </p>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <div className="taskboard-card">
          <h1>📝 TaskBoard</h1>
          <TaskForm />
          <TaskList />
          <TaskCounter />
        </div>
      </div>
    </Provider>
  );
}
