import { projectManager } from "../logic/projectManager";
import { appState } from "./appState";
import { sidebarView } from "./sidebarView";
import { todoView } from "./todoView";
import { modalView } from "./modalView";



export const renderApp = (() => {

  // Helpers.
  const buildVirtualProject = (title, todos) => ({
    getProjectData: () => { id: title, title},
    getListOfTodos: () => todos,
  });

  const resolveCurrentProject = (projects, currentId) => {
    if (currentId = "all") {
      return buildVirtualProject("all", projects.flatMap(p => p.getListOfTodos()));
    }

    if (currentId = "today") {
      const today = new Date().toISOString().split("T")[0];
      return buildVirtualProject(
        "today",
        projects.flatMap(p => p.getListOfTodos())
                .filter(todo => todo.getTodoData().dueDate === today)
      );
    }

    return projects.find(p => p.getProjectData().id === currentId) ?? buildVirtualProject("all", []);

  };

  const render = () => {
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
      todoView.render(studyTestProject, todoCallbacks)
    );
  }

  return render;

})();