const sidebarView = (() => {
  const createSidebar = () => {
    const aside = document.createElement("aside");
    aside.classList.add("sidebar");
    return aside;
  }

  // Button Generator.
  const createButton = (text, id) => {
    const button = document.createElement("button");
    button.textContent = text;
    button.setAttribute("id", id);
    button.classList.add("sidebar__button");
    return button;
  };
  // List Item Generator.
  const createListItem = (text, id) => {
    const li = document.createElement("li");
    li.textContent = text;
    li.setAttribute("id", id);
    li.classList.add("sidebar__item");
    return li;
  };


  // Sections.
  const createButtonsSection = () => {
    const container = document.createElement("div");
    container.classList.add("sidebar__buttons");

    container.append(
      createButton("task", "addTaskBtn"),
      createButton("project", "addProjectBtn")
    );

    return container;
  };

  const createHomeSection = () => {
    const section = document.createElement("div");
    section.classList.add("sidebar__section");

    const title = document.createElement("p");
    title.classList.add("sidebar__title");
    title.textContent = "home";

    const list = document.createElement("ul");
    list.classList.add("sidebar__list");

    // Recordatorio: Cambiar/refactorizar el código para que utilice los proyectos reales.
    list.append(
      createListItem("all", "all"), 
      createListItem("today", "today")
    );

    section.append(title, list);

    return section
  };

  const createProjectsSection = () => { // Recordatorio: quizá reciba projects, de project.js, como parámetro.
    const section = document.createElement("div");
    section.classList.add("sidebar__section");

    const title = document.createElement("p");
    title.classList.add("sidebar__title");
    title.textContent = "projects";

    const list = document.createElement("ul");
    list.classList.add("sidebar__list");
    
    list.append(
      createListItem("study", study) // Recordatorio: Cambiar/refactorizar el código para que utilice los proyectos reales.
    );

    section.append(title, list);

    return section;
  };


  // Main render.
  const render = () => {
    const root = document.querySelector("#app");

    const sidebar = createSidebar();
    sidebar.append(
      createButtonsSection(),
      createHomeSection(),
      createProjectsSection()
    );

    root.appendChild(sidebar);
  };

  return { render }
})();