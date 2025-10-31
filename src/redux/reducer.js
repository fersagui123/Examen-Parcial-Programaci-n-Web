const initialState = { // Estado inicial del store, no tiene tareas 
  tasks: [],
};

function taskReducer(state = initialState, action) { // Función principal la cual recibe el estado actual y una acción
  console.log("Estado actual:", state);
  console.log("Acción recibida:", action);

  switch (action.type) {
    case "ADD_TASK": // Agregar una nueva tarea
      return {
        ...state,         // Se agrega la nueva tarea recibida en el payload al arreglo de tareas
        tasks: [...state.tasks, action.payload],
      };

    case "TOGGLE_TASK":
      return {
        ...state, // Se recorre la lista de tareas y se invierte el valor de 'completada'
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completada: !task.completada }
            : task
        ),
      };

    case "DELETE_TASK": // Eliminar una tarea
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload), // Se filtra el arreglo eliminando la tarea
      };

    default:
      return state;
  }
}

export default taskReducer; // Se exporta el reducer para ser utilizado por el store global
