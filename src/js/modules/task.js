export const createTask = (title, description, dueDate, priority, project) => {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    dueDate, 
    priority,
    project,
    completed: false
  }  
}























// export class Task {
//     constructor(title, description, priority, dueDate) {
//         this.title = title;
//         this.description = description;
//         this.priority = priority;
//         this.dueDate = dueDate;
//         this.id = crypto.randomUUID();
//         this.completed = false;
//     }

//     getId() {
//         return this.id;
//     }
// }
