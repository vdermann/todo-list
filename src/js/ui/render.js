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

  const filterProject = (project, filter) => {
    if (filter === "all") return project;
    return buildVirtualProject(
      project.getProjectData().title,
      project.getListOfTodos().filter(t => t.getTodoData().priority === filter)
    );
  }

  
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
      onDeleteProject: () => {
        if (currentId === "all" || currentId === "today") return;
        projectManager.deleteProject(currentId);
        appState.setCurrentProject("all");
        render();
      },

      onFilter: (filter) => {
        const filtered = filterProject(currentProject, filter);
        const todosContainer = root.querySelector(".todos");
        root.replaceChild(todoView.render(filtered, todoCallbacks), todosContainer);
      },

      onToggle: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        if (project) {
          const todo = project
          .getListOfTodos()
          .find(t => t.getTodoData().id === todoId);
          if (todo) todo.toggleCompleted()
        }

        render();
      },

      onSee: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        if (project) {
          const todo = project
          .getListOfTodos()
          .find(t => t.getTodoData().id === todoId);
          if (todo) console.log(todo.getTodoData());
        }
        // Showing the details in the console for the time being,
        // since I haven't created a modal yet.
      },

      onEdit: () => {

      },

      onDelete: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        project.deleteTodo(todoId);
        render();
      },

    };
  
    root.append(
      sidebarView.render(projects, sidebarCallbacks),
      todoView.render(currentProject, todoCallbacks)
    );
  }

  return render;

})();