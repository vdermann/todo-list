export const Todo = (title, description, dueDate, priority, existingId, existingCompleted = false) => {
  // FOR localStorage:
  // It accepts an external ID instead of always generating a new one, because otherwise, 
  // when reloading the page, each object would have a different ID than the one that was saved.
  const id = existingId ?? crypto.randomUUID();
  let completed = existingCompleted;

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