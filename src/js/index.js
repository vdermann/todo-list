import "../css/styles.css";
import { projectManager } from "./logic/projectManager";
import { renderApp } from "./ui/render"; 
import { storage } from "./storage/storage";

const saved = storage.load();
 
if (saved) {
  console.log(saved)
  projectManager.hydrate(saved);

} else {
  // Initial Data.
  const study = projectManager.addProject("study");

  // Todos Creation.
  study.addTodo({
    title: "Learn about Function Callbacks.",
    description: "Watch some yt video.",
    dueDate: new Date().toISOString().split("T")[0], // Today's date.
    priority: "low",
  });

  study.addTodo({
    title: "Learn OOP.",
    description: "Study very hard the principles.",
    dueDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split("T")[0], // Tomorrow's date.
    priority: "medium"
  });

  projectManager.save();
}

renderApp();