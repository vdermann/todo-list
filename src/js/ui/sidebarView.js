export const sidebarView = (() => {
  const createSidebar = () => {
    const aside = document.createElement("aside");
    aside.classList.add("sidebar");
    return aside;
  }

  // Button Generator.
  const createButton = (text, id) => {
    const button = document.createElement("button");
    button.classList.add("sidebar__button");
    button.textContent = text;
    button.dataset.id = id;
    return button;
  };
  // List Item Generator.
  const createListItem = (text, id) => {
    const li = document.createElement("li");
    li.classList.add("sidebar__item");
    li.textContent = text;
    li.dataset.id = id;
    return li;
  };

  // SECTIONS.
  // Buttons.
  const createButtonsSection = (callbacks) => {
    const container = document.createElement("div");
    container.classList.add("sidebar__buttons");

    const taskBtn = createButton("task", "addTaskBtn");
    const projectBtn = createButton("project", "addProjectBtn");

    taskBtn.addEventListener("click", () => callbacks.onAddTask());
    projectBtn.addEventListener("click", () => callbacks.onAddProject());

    container.append(taskBtn, projectBtn);

    return container;
  };


  // Home.
  const createHomeSection = () => {
    const section = document.createElement("div");
    section.classList.add("sidebar__section");

    const title = document.createElement("p");
    title.classList.add("sidebar__title");
    title.textContent = "home";

    const list = document.createElement("ul");
    list.classList.add("sidebar__list");

    list.append(
      createListItem("all", "all"), 
      createListItem("today", "today")
    );

    section.append(title, list);

    return section
  };


  // Projects.
  const createProjectsSection = (listOfProjects) => {
    const section = document.createElement("div");
    section.classList.add("sidebar__section");

    const title = document.createElement("p");
    title.classList.add("sidebar__title");
    title.textContent = "projects";

    const list = document.createElement("ul");
    list.classList.add("sidebar__list");
    
    listOfProjects.forEach(project => {
      const data = project.getProjectData();
      list.append(createListItem(data.title, data.id));
    });

    section.append(title, list);

    return section;
  };

  
  // MAIN RENDER.
  const render = (listOfProjects, callbacks) => {
    const sidebar = createSidebar();
    sidebar.append(
      createButtonsSection(callbacks),
      createHomeSection(),
      createProjectsSection(listOfProjects)
    );

    return sidebar;
  };

  return { render }

})();