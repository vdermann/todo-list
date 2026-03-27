import { Project } from "./project";

export const projectManager = (() => {
  const projects = [];

  const addProject = (projectTitle) => {
    const newProject = Project(projectTitle);
    projects.push(newProject);
    return newProject;
  }

  const deleteProject = (projectId) => {
    const index = projects.findIndex(project => project.getProjectData().id === projectId);
    if (index !== -1) projects.splice(index, 1)
  }

  const getListOfProjects = () => projects;

  const getProject = (projectId) => projects.find(project => project.getProjectData().id === projectId);

  return {
    addProject,
    deleteProject,
    getListOfProjects,
    getProject
  }
})();