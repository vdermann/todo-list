const STORAGE_KEY = "todoapp";

// It stores the plain state. Without methods, only data.
const save = (projects) => {
  const plain = projects.map((project) => {
    const { id, title } = project.getProjectData();
    const todos = project.getListOfTodos().map((todo) => todo.getTodoData());
    return { id, title, todos}
  })

  localStorage.setItem(STORAGE_KEY, JSON.stringify(plain))
}

// Loads and rebuilds the objects with its methods.
const load = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
}

export const storage = { save, load };