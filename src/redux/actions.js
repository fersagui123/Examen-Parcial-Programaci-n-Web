export const addTask = (titulo) => ({
  type: "ADD_TASK",
  payload: { id: Date.now(), titulo, completada: false }, // Genera un ID único usando la fecha actual, 
}); // texto de la tarea que el usuario ingreso. La tarea comienza con un No completada.

export const toggleTask = (id) => ({ // Recibe el id de la tarea a modificar
  type: "TOGGLE_TASK",
  payload: id,
});

export const deleteTask = (id) => ({ // Recibe el id de la tarea que se desea eliminar y devuelve la accion.
  type: "DELETE_TASK",
  payload: id,
});
