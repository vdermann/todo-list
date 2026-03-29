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
  }


  // Button Generator.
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
  const openTaskModal = () => {
    const dialog = document.createElement("dialog");
    dialog.id = "addTaskModal";
    const form = document.createElement("form");
    form.id = "taskForm";
    form.method = "dialog";
  } 


  // PROJECT MODAL.
  const openProjectModal = () => {
    const dialog = document.createElement("dialog");
    const form = document.createElement("form");
    
  }

})();