export const appState = (() => {
  let currentProjectId = "all";

  const setCurrentProject = (id) => currentProjectId = id;
  const getCurrentProject = () => currentProjectId;

  return {
    setCurrentProject,
    getCurrentProject
  }

})();