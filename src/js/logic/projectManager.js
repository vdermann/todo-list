import { Project } from "./project";

export const projectManager = (() => {
  const projects = [];

  const addProject = (projectTitle) => {
    const newProject = Project(projectTitle);
    projects.push(newProject);
    return newProject;
  };

  const deleteProject = (projectId) => {
    const index = projects.findIndex(project => project.getProjectData().id === projectId);
    if (index !== -1) projects.splice(index, 1)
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

  return {
    addProject,
    deleteProject,
    getListOfProjects,
    getProject,
    getProjectByTodoId
  };

})();