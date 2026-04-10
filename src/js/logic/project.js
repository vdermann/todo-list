import { Todo } from "./todo";

export const Project = (projectTitle, existingId = null) => {
  // FOR localStorage:
  // It accepts an external ID instead of always generating a new one, because otherwise, 
  // when reloading the page, each object would have a different ID than the one that was saved.
  const id = existingId ?? crypto.randomUUID();   
  const todos = [];

  const addTodo = (data, existingId = null, existingCompleted = false) => {
    const todo = Todo(
      data.title,
      data.description,
      data.dueDate,
      data.priority,
      existingId,
      existingCompleted
    );

    todos.push(todo);
  }

  const deleteTodo = (todoId) => {
    const index = todos.findIndex(todo => todo.getTodoData().id === todoId);
    if (index !== -1) todos.splice(index, 1);
  }

  const updateTodo = (todoId, data) => {
    const todo = todos.find(todo => todo.getTodoData().id === todoId);
    if (todo) todo.updateData(data);
  }

  const getListOfTodos = () => todos;

  const getProjectData = () => ({
    id, 
    title: projectTitle
  })

  return {
    addTodo,
    deleteTodo,
    updateTodo,
    getListOfTodos,
    getProjectData
  }
}