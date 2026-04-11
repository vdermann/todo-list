export const todoView = (() => {
  // SVG Icons for the action buttons.
  const ICONS = {
    see: `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M423.5-703.5Q400-727 400-760t23.5-56.5Q447-840 480-840t56.5 23.5Q560-793 560-760t-23.5 56.5Q513-680 480-680t-56.5-23.5ZM420-120v-480h120v480H420Z"/></svg>`,
    edit: `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>`,
    delete: `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`,
  };
  

  // HEADER.
  const createHeader = (projectTitle, callbacks) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("todos__details");

    // Left section.
    const left = document.createElement("div");
    left.classList.add("todos__left-container");
    
    const title = document.createElement("h2");
    title.classList.add("todos__title");
    title.textContent = projectTitle;

    const deleteProjectBtn = document.createElement("button");
    deleteProjectBtn.classList.add("todos__button--delete");
    deleteProjectBtn.innerHTML = ICONS.delete;
    deleteProjectBtn.addEventListener("click", () => callbacks.onDeleteProject());

    if (projectTitle !== "all" && projectTitle !== "today") {
      left.append(title, deleteProjectBtn);
    } else {
      left.append(title);
    }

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

      btn.addEventListener("click", () => callbacks.onFilter(filter));
      right.append(btn);
    });

    wrapper.append(left, right);

    return wrapper;
  };


  // TODO CARD.
  const createTodoCard = (todo, callbacks) => {
    const data = todo.getTodoData();

    const card = document.createElement("div");
    card.classList.add("todos__todo", `todos__todo--${data.priority}-priority`);
    card.dataset.id = data.id;
    if (data.completed) card.classList.add("todos__todo--completed")

    // Left section.
    const left = document.createElement("div");
    left.classList.add("todos__left-container");

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox";
    checkbox.classList.add("todos__checkbox");
    checkbox.checked = data.completed;
    checkbox.addEventListener("change", () => {
      callbacks.onToggle(data.id);
      (checkbox.checked) ? card.classList.add("todos__todo--completed") : card.classList.remove("todos__todo--completed");
    });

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
      (checkbox.checked) ? btn.classList.add("todos__todo-button--not-allowed") : card.classList.remove("todos__todo-button--not-allowed");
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

    if (!todos.length) {
      const text = document.createElement("p");
      text.textContent = "You are free here!";
      text.classList.add("todos__message");
      container.append(text);
    }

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