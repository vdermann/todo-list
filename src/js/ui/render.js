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
      const TODAY = new Date().toISOString().split("T")[0];
      const todayTodos = projects
      .flatMap((p) => p.getListOfTodos())
      .filter((todo) => todo.getTodoData().dueDate === TODAY);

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
        modalView.openTaskModal(
          projects,
          // onSubmit callback.
          (data) => {
            const project = projectManager.getProject(data.projectId);
            if (project) {
              project.addTodo(data);
              projectManager.save();
              render();
            }
          },
        );
      },
      
      onAddProject: () => {
        modalView.openProjectModal((data) => {
          projectManager.addProject(data.title);
          projectManager.save();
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
        projectManager.save();
        render();
      },

      onFilter: (filter) => {
        const filtered = filterProject(currentProject, filter);
        const todosContainer = root.querySelector(".todos");
        root.replaceChild(todoView.render(filtered, todoCallbacks), todosContainer);
      },

      onToggle: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        const todo = project?.getListOfTodos().find(t => t.getTodoData().id === todoId);
        if (todo) todo.toggleCompleted();
        projectManager.save();
        render();
      },

      onSee: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        const todo = project?.getListOfTodos().find(t => t.getTodoData().id === todoId);
        if (!todo) return;

        const existingData = {
          ...todo.getTodoData(),
          projectTitle: project.getProjectData().title,
        };

        modalView.seeTaskModal(existingData);
      },

      onEdit: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        const todo = project?.getListOfTodos().find(t => t.getTodoData().id === todoId);
        if (!todo) return;

        // Brings the existing data that belongs to 
        // the todo with the provided id.
        const existingData = {
          ...todo.getTodoData(),
          projectId: project.getProjectData().id
        };

        modalView.openTaskModal(
          projects,
          // onSubmit callback.
          (data) => {
            if (data.projectId !== existingData.projectId) {              // If the project has been changed.
              project.deleteTodo(todoId);
              projectManager.getProject(data.projectId)?.addTodo(data);   // It moves the entire todo to the new specified project.
            } else {
              project.updateTodo(todoId, data);
            }
            projectManager.save();
            render();
          },
          // In case you want to edit.
          existingData
        )
      },

      onDelete: (todoId) => {
        const project = projectManager.getProjectByTodoId(todoId);
        project.deleteTodo(todoId);
        projectManager.save();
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