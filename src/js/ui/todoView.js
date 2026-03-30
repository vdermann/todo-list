export const todoView = (() => {
  const createTodosRoot = () => {
    const todosRoot = document.createElement("div");
    todosRoot.classList.add("todos");
    return todosRoot;
  }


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

    const createButton = (type) => {
      const btn = document.createElement("button");
      btn.classList.add("todos__todo-button", `todos__todo-button--${type}`)
      btn.dataset.action = type;
      return btn;
    }

    right.append(
      createButton("see"),
      createButton("edit"),
      createButton("delete")
    )

    card.append(left, right);

    return card;
  };


  // TODO CONTAINER.
  const createTodosContainer = (todos) => {
    const container = document.createElement("div");
    container.classList.add("todos__container");

    todos.forEach(todo => {
      container.append(createTodoCard(todo));
    })

    return container;
  }


  // MAIN RENDER.
  const render = (project) => {
    const todosRoot = createTodosRoot()

    const { title } = project.getProjectData();
    const todos = project.getListOfTodos();

    todosRoot.append(
      createHeader(title),
      createTodosContainer(todos)
    );

    return todosRoot;
  };

  return { render };

})();