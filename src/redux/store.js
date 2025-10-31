import { createStore } from "redux"; // Importa la función para crear el store
import taskReducer from "./reducer"; // Importa el reducer principal que gestiona las tareas

//cargar el estado desde localStorage
const loadState = () => {
  try {
    const serializedState = localStorage.getItem("tasksState"); // Busca el estado guardado
    if (serializedState === null) {
      return undefined; // No hay estado guardado
    }
    return JSON.parse(serializedState); // Convierte el JSON a objeto
  } catch (error) {
    console.error("Error cargando estado desde localStorage:", error);
    return undefined;
  }
};

//guardar el estado en localStorage
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state); // Convierte el estado a formato JSON
    localStorage.setItem("tasksState", serializedState);  // Lo guarda en localStorage
  } catch (error) {
    console.error("Error guardando estado en localStorage:", error);
  }
};

// Crear el store con el estado guardado (si existe)
const persistedState = loadState();
const store = createStore(taskReducer, persistedState);

// Suscribirse a cambios en el store para guardar automáticamente
store.subscribe(() => {
  saveState(store.getState());
});

export default store; // Exporta el store para que pueda ser usado por toda la aplicación
