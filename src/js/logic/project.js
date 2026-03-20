import { Todo } from "./todo";

export const Project = (projectTitle) => {
  const id = crypto.randomUUID();
  const todos = [];

  const addTodo = (data) => {
    const newTodo = Todo(
      data.title,
      data.description,
      data.dueDate,
      data.priority
    );

    todos.push(newTodo);
  }

  const deleteTodo = (todoId) => {
    const index = todos.findIndex(todo => todo.getTodoData().id === todoId);
    if (index !== -1) todos.splice(index, 1);
  }

  const getListOfTodos = () => todos;

  const getProjectData = () => ({
    id, 
    title: projectTitle
  })

  return {
    addTodo,
    deleteTodo,
    getListOfTodos,
    getProjectData
  }
}

