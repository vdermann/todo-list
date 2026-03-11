import { addTask } from "../modules/taskManager";

export const initForm = () => {
  const form = document.querySelector("#taskForm");
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.querySelector("#title").value;
    const description = document.querySelector("#description").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#priority").value;
    const project = document.querySelector("#project").value;
    
    const data = {
      title: title,
      description: description,
      dueDate: dueDate,
      priority: priority,
      project: project
    }

    addTask(data);

    form.reset();
  });
};