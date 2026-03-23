const { createElement } = require("react");

const todoView = (() => {
  const todosRoot = document.createElement("div");

  const createHeader = (projectName) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("todos__details");

    // Left section.
    const left = document.createElement("div");
    left.classList.add("todos__left-container");
    
    const title = document.createElement("h2");
    title.classList.add("todos__title");
    title.textContent = projectName;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("todos__button--delete");

    left.append(title, deleteBtn);

    // Right section.
    const right = document-createElement("div");
    right.classList.add("todos__right-container");

    const filters = ["all", "low", "medium", "high"];

    filters.forEach(filter => {
      const btn = document.createElement("button");
      btn.classList.add("todos__filter-button");
      btn.textContent = filter;

      if (filter !== "all") {
        btn.classList.add(`todos__filter-button--${filter}-priority`);
      }

      right.append(btn);
    });

    wrapper.append(left, right);

    return wrapper;
  };


  createTodoCard = () => {
    
  }

})();