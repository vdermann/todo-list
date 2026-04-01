import { projectManager } from "../logic/projectManager";
import { sidebarView } from "./sidebarView";
import { todoView } from "./todoView";
import { modalView } from "./modalView";



export const renderApp = () => {
  const root = document.querySelector("#app");
  root.innerHTML = "";

  const projects = projectManager.getListOfProjects();
  const studyTestProject = projectManager.getListOfProjects()[0];


  const sidebarCallbacks = {
    onAddTask: () => {
      modalView.openTaskModal(projects, (data) => {
        const project = projectManager.getProject(data.projectId)
        if (project) {
          project.addTodo(data);
          renderApp();
        }
      });
    },

  };

  const todoCallbacks = {

  };

  root.append(
    sidebarView.render(projects, sidebarCallbacks),
    todoView.render(studyTestProject, todoCallbacks)
    // modalView.render()
  );
};