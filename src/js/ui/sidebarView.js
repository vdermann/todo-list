export const sidebarView = (() => {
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
  const createHomeSection = (callbacks) => {
    const defaultViews = ["all", "today"];

    const section = document.createElement("div");  
    section.classList.add("sidebar__section");

    const title = document.createElement("p");
    title.classList.add("sidebar__title");
    title.textContent = "home";

    const list = document.createElement("ul");
    list.classList.add("sidebar__list");

    defaultViews.forEach(view => {
      const li = createListItem(view, view);
      li.addEventListener("click", () => callbacks.onSelectView(view)); // With the default views, the id is just the value of the string ("all", "today").
      list.append(li);
    });

    section.append(title, list);

    return section
  };


  // Projects.
  const createProjectsSection = (listOfProjects, callbacks) => {
    const section = document.createElement("div");
    section.classList.add("sidebar__section");

    const title = document.createElement("p");
    title.classList.add("sidebar__title");
    title.textContent = "projects";

    const list = document.createElement("ul");
    list.classList.add("sidebar__list");
    
    listOfProjects.forEach(project => {
      const { id, title } = project.getProjectData();
      const li = createListItem(title, id)
      li.addEventListener("click", () => callbacks.onSelectView(id));
      list.append(li);
    });

    section.append(title, list);

    return section;
  };

  
  // MAIN RENDER.
  const render = (listOfProjects, callbacks) => {
    const root = document.createElement("aside");
    root.classList.add("sidebar");

    root.append(
      createButtonsSection(callbacks),
      createHomeSection(callbacks),
      createProjectsSection(listOfProjects, callbacks)
    );

    return root;
  };

  return { render }

})();