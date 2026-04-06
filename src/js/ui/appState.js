export const appState = (() => {
  let currentProjectId = "all";

  const setCurrentProject = (id) => currentProjectId = id;
  const getCurrentProjectId = () => currentProjectId;

  return {
    setCurrentProject,
    getCurrentProjectId
  }

})();