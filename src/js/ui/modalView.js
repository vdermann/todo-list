import { lazy } from "react";

const modalView = (() => {

  // Construction of the fields.
  const createField = (labelText, element) => {
    const p = document.createElement("p");
    const label = document.createElement("label");
    label.textContent = labelText;

    p.append(label, element);
    return p;
  }

  const createInput = (type, id, value = "") => {
    const input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.value = value;
    return input;
  }

  const createTextarea = (id, value = "") => {
    const textarea = document.createElement("textarea");
    textarea.id = id;
    textarea.value = value;
    textarea.rows = 4;
    return textarea;
  }

  const createSelect = (id, options, selectedValue = "") => {
    const select = document.createElement("select");
    select.id = id;
    options.forEach(({value, label}) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      if (value === selectedValue) opt.selected = true;
      select.append(opt);
    });
    return select;
  }

  const createButton = (text, id) => {
    const button = document.createElement("button");
    button.textContent = text;
    button.id = id;
    return button;
  };


  // SECTIONS.
  // Header.
  const createHeaderSection = () => {
    const header = document.createElement("div");
    header.classList.add("modal__header");
    
    const title = document.createElement("h3");
    title.textContent = "add task";
    const button = document.createElement("button");
    button.textContent = "x";                      // temporarily.

    header.append(title, button);
    return header;
  }

  const createContentSection = () => {
    const container = document.createElement("div");
    container.classList.add("modal__content");

    container.append();
    return container;
  }

  const createButtonsSection = () => {
    const container = document.createElement("div");
    container.classList.add("modal__buttons");

    container.append(
      createButton("cancel", "cancelBtn"),
      createButton("confirm", "submitBtn")
    );
    return container;
  }


  // TASK MODAL.
  const openTaskModal = (projects) => {
    const dialog = document.createElement("dialog");
    dialog.id = "taskModal";
    const form = document.createElement("form");
    form.id = "taskForm";
    form.method = "dialog";

    const header = createHeaderSection();
    const content = createContentSection();
    
    const titleInput = createInput("text", "taskTitle", "");
    const descriptionInput = createTextarea("taskDescription", "");
    const dateInput = createInput("date", "taskDueDate");

    const prioritySelect = createSelect(
      "taskPriority",
      [
        {value: "low", label: "low"},
        {value: "medium", label: "medium"},
        {value: "high", label: "high"}
      ],
      "low"
    )

    const projectOptions = projects.map(p => {
      const {id, title} = p.getProjectData();
      return {value: id, label: title};
    })

    const projectSelect = createSelect(
      "taskProject",
      projectOptions,
      ""        // temporarily.
    )

    content.append(
      createField("title", titleInput),
      createField("description", descriptionInput),
      createField("due date", dateInput),
      createField("priority", prioritySelect),
      createField("project", projectSelect)
    )
  } 


  // PROJECT MODAL.
  const openProjectModal = () => {
    const dialog = document.createElement("dialog");
    dialog.id = "projectModal"
    const form = document.createElement("form");
    form.id = "projectForm";
    form.method = "dialog";
    
  }

})();