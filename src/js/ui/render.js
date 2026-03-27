import { sidebarView } from "./sidebarView";
import { todoView } from "./todoView";
import { projectManager } from "../logic/projectManager";


export const renderApp = () => {
  const root = document.querySelector("#app");
  root.innerHTML = "";

  const projects = projectManager.getListOfProjects();

  root.append(
    sidebarView.render(projects),
    // todoView.render()
  );
};