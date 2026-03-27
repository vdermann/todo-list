
// import { project } from "../logic/project";
// import { projectManager } from "../logic/projectManager";


// export const domRenderer = (() => {
//   const todosContainer = document.querySelector(".todos-container");
//   const todoCard = document.querySelector(".todo-card");
//   const todoInfo = document.querySelector(".todo-info");

//   const leftWrapper = document.querySelector(".left-wrapper");
//   const rightWrapper = document.querySelector(".right-wrapper");

//   // Default Project.
//   const all = projectManager.addProject("all");


//   const form = document.querySelector("#taskForm");
//   form.addEventListener("submit", (e) => {
//     e.preventDefault();

//     const title = document.querySelector("#title").value;
//     const description = document.querySelector("#description").value;
//     const dueDate = document.querySelector("#dueDate").value;
//     const priority = document.querySelector("#priority").value;
    
//     // const projectId = document.querySelector("#project").value;
    
//     const data = {
//       title: title,
//       description: description,
//       dueDate: dueDate,
//       priority: priority,
//     }

//     all.addTodo(data);
//     renderTodos(data);

//     form.reset();
//   })
  
// })();
