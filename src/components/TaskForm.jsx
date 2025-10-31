import { useDispatch } from "react-redux"; // Permite enviar acciones al store
import { addTask } from "../redux/actions"; // Importa la acción que crea una nueva tarea

export default function TaskForm() { // Renderiza un formulario con un campo de texto y un botón para agregar tareas.
  const dispatch = useDispatch();

  function handleSubmit(e) { // Función que se ejecuta cuando el usuario envía el formulario
    e.preventDefault();
    const titulo = e.target.titulo.value.trim();
    if (!titulo) return;  // Si el campo está vacío, no se agrega nada
    dispatch(addTask(titulo)); // Envía la acción "addTask" al store con el título de la nueva tarea
    e.target.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="titulo"
        placeholder="Nueva tarea"
        style={{ padding: "8px", marginRight: "5px" }}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}
