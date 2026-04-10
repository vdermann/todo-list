import { Project } from "./project";
import { storage } from "../storage/storage";

export const projectManager = (() => {
  const projects = [];

  const addProject = (projectTitle) => {
    const newProject = Project(projectTitle);
    projects.push(newProject);
    storage.save(projects);
    return newProject;
  };

  const deleteProject = (projectId) => {
    const index = projects.findIndex(project => project.getProjectData().id === projectId);
    if (index !== -1) projects.splice(index, 1)
    storage.save(projects);
  };

  const getListOfProjects = () => projects;
  
  const getProject = (projectId) => projects.find(project => project.getProjectData().id === projectId);
  
  // Useful for editing or deleting a todo without knowing which project it belongs to.
  const getProjectByTodoId = (todoId) => {
    return projects.find(project => 
      project
      .getListOfTodos()
      .some(todo => todo.getTodoData().id === todoId)
    );
  };

  // Gets the plain data and rebuilds the real objects.
  const hydrate = (plainProjects) => {      // plainProjects is just the data that storage.load() returns.
    plainProjects.forEach((plainProject) => {
      const project = Project(plainProject.title, plainProject.id);

      plainProject.todos.forEach((plainTodo) => {
        project.addTodo(plainTodo, plainTodo.id, plainTodo.completed);
      });  

      projects.push(project);
    });
  }

  const save = () => storage.save(projects);

  return {
    addProject,
    deleteProject,
    getListOfProjects,
    getProject,
    getProjectByTodoId,

    // For local Storage
    hydrate,
    save
  };

})();