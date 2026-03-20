export const Todo = (title, description, dueDate, priority) => {
  const id = crypto.randomUUID();
  let completed = false;

  // getTodoData devuelve el objeto Todo creado con todas sus propiedades.
  // Es decir, no solo sirve para obtenerlo, sino que también lo crea.
  const getTodoData = () => ({
    id, 
    title, 
    description,
    dueDate,
    priority,
    completed
  });

  const toggleCompleted = () => completed = !completed;

  return {
    getTodoData, 
    toggleCompleted
  }
}