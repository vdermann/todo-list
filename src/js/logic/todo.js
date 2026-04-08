export const Todo = (title, description, dueDate, priority) => {
  const id = crypto.randomUUID();
  let completed = false;

  const getTodoData = () => ({
    id, 
    title, 
    description,
    dueDate,
    priority,
    completed
  });

  const updateData = (data) => {
    title = data.title ?? title;
    description = data.description ?? description;
    dueDate = data.dueDate ?? dueDate;
    priority = data.priority ?? priority;
  }

  const toggleCompleted = () => completed = !completed;

  return {
    getTodoData,
    updateData,
    toggleCompleted
  }
}