import { createTask } from "./task";

const tasks = [];

export const addTask = (data) => {
  
  const task = createTask(
    data.title,
    data.description,
    data.dueDate,
    data.priority,
    data.project
  )

  tasks.push(task)

  getTasks()
};

export const getTasks = () => console.log(tasks)

export const deleteTasks = (id) => {
  const index = tasks.findIndex(task => task.id === id);
  tasks.splice(index, 1);
}