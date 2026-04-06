import { projectManager } from "../logic/projectManager";
import { appState } from "./appState";
import { sidebarView } from "./sidebarView";
import { todoView } from "./todoView";
import { modalView } from "./modalView";



export const renderApp = (() => {

  // Helpers.
  // Creates an object with the same interface that Project(),
  // but without afecting the projectManager. It is built in memory.
  const buildVirtualProject = (title, todos) => ({
    getProjectData: () => ({ id: title, title}),
    getListOfTodos: () => todos,
  });

  // Returns a virtual object for "all" or "today", 
  // or returns the object that corresponds to the provided id.
  const resolveCurrentProject = (projects, currentId) => {
    if (currentId === "all") {
      return buildVirtualProject("all", projects.flatMap(p => p.getListOfTodos()));
    }

    if (currentId === "today") {
      const today = new Date().toISOString().split("T")[0];
      const todayTodos = projects
      .flatMap((p) => p.getListOfTodos())
      .filter((todo) => todo.getTodoData().dueDate === today);

      return buildVirtualProject("today", todayTodos);
    }

    return projects.find(p => p.getProjectData().id === currentId) ?? buildVirtualProject("all", []);
  };



  const render = () => {
    const root = document.querySelector("#app");  
    root.innerHTML = "";
  
    const projects = projectManager.getListOfProjects();
    const currentId = appState.getCurrentProjectId();
    const currentProject = resolveCurrentProject(projects, currentId);
  
    const sidebarCallbacks = {
      onAddTask: () => {
        modalView.openTaskModal(projects, (data) => {
          const project = projectManager.getProject(data.projectId)
          if (project) {
            project.addTodo(data);
            render();
          }
        });
      },
      
      onAddProject: () => {
        modalView.openProjectModal((data) => {
          projectManager.addProject(data.title);
          render();
        });
      },
  
      onSelectView: (id) => {
        appState.setCurrentProject(id);
        render();
      },
    };
  
    const todoCallbacks = {
  
    };
  
    root.append(
      sidebarView.render(projects, sidebarCallbacks),
      todoView.render(currentProject, todoCallbacks)
    );
  }

  return render;

})();