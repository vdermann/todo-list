export const todoView = (() => {
  // SVG Icons for the action buttons.
  const ICONS = {
    see: `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m62-460-42-42 117-118H40v-60h200v200h-60v-97L62-460Zm218-260v-200h60v98l117-118 43 43-118 117h98v60H280ZM593-40q-24 0-46-9t-39-26L304-280l30-31q16-16 37.5-21.5t42.5.5l66 19v-327q0-17 11.5-28.5T520-680q17 0 28.5 11.5T560-640v433l-97-27 102 102q5 5 12.5 8.5T593-120h167q33 0 56.5-23.5T840-200v-160q0-17 11.5-28.5T880-400q17 0 28.5 11.5T920-360v160q0 66-47 113T760-40H593Zm7-280v-160q0-17 11.5-28.5T640-520q17 0 28.5 11.5T680-480v160h-80Zm120 0v-120q0-17 11.5-28.5T760-480q17 0 28.5 11.5T800-440v120h-80Zm-20 80Z"/></svg>`,
    edit: `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>`,
    delete: `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`,
  };

  // HEADER.
  const createHeader = (projectTitle) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("todos__details");

    // Left section.
    const left = document.createElement("div");
    left.classList.add("todos__left-container");
    
    const title = document.createElement("h2");
    title.classList.add("todos__title");
    title.textContent = projectTitle;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("todos__button--delete");

    left.append(title, deleteBtn);

    // Right section.
    const right = document.createElement("div");
    right.classList.add("todos__right-container");

    const filters = ["all", "low", "medium", "high"];

    filters.forEach(filter => {
      const btn = document.createElement("button");
      btn.classList.add("todos__filter-button");
      btn.dataset.filter = filter;
      btn.textContent = filter;

      if (filter !== "all") {
        btn.classList.add(`todos__filter-button--${filter}-priority`);
      }

      right.append(btn);
    });

    wrapper.append(left, right);

    return wrapper;
  };


  // TODO CARD.
  const createTodoCard = (todo) => {
    const data = todo.getTodoData();

    const card = document.createElement("div");
    card.classList.add("todos__todo", `todos__todo--${data.priority}-priority`);
    card.dataset.id = data.id;

    // Left section.
    const left = document.createElement("div");
    left.classList.add("todos__left-container");

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox";
    checkbox.classList.add("todos__checkbox");
    checkbox.checked = data.completed;

    const info = document.createElement("div");
    info.classList.add("todos__todo-information");
    
    const date = document.createElement("p");
    date.classList.add("todos__todo-due-date");
    date.textContent = data.dueDate;

    const title = document.createElement("p");
    title.classList.add("todos__todo-title");
    title.textContent = data.title;

    info.append(date, title);
    left.append(checkbox, info);

    // Right section;
    const right = document.createElement("div");
    right.classList.add("todos__right-container");

    const createButton = (type, handler) => {
      const btn = document.createElement("button");
      btn.classList.add("todos__todo-button", `todos__todo-button--${type}`)
      btn.innerHTML = ICONS[type];
      btn.addEventListener("click", handler);
      return btn;
    }

    right.append(
      createButton("see", () => callbacks.onSee(data.id)),
      createButton("edit", () => callbacks.onEdit(data.id)),
      createButton("delete", () => callbacks.onDelete(data.id))
    )

    card.append(left, right);

    return card;
  };


  // TODO CONTAINER.
  const createTodosContainer = (todos, callbacks) => {
    const container = document.createElement("div");
    container.classList.add("todos__container");

    todos.forEach(todo => {
      container.append(createTodoCard(todo, callbacks));
    })

    return container;
  }


  // MAIN RENDER.
  const render = (project, callbacks) => {
    const root = document.createElement("div");
    root.classList.add("todos");

    const { title } = project.getProjectData();
    const todos = project.getListOfTodos();

    root.append(
      createHeader(title, callbacks),
      createTodosContainer(todos, callbacks)
    );

    return root;
  };

  return { render };

})();