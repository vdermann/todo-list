export const modalView = (() => {
  // Creation of the fields.
  const createField = (labelText, element) => {
    const p = document.createElement("p");
    const label = document.createElement("label");
    label.textContent = labelText;

    p.append(label, element);
    return p;
  }

  // Creation of the Elements for the Modals.
  const createInput = (type, id, value = "") => {
    const input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.value = value;
    return input;
  }

  const createParagraph = (value = "") => {
    const paragraph = document.createElement("p");
    paragraph.textContent = value;
    return paragraph;
  }

  const createTextarea = (id, value = "") => {
    const textarea = document.createElement("textarea");
    textarea.id = id;
    textarea.value = value;
    textarea.rows = 4;
    return textarea;
  }

  const createSelect = (id, options, selectedValue = "", placeholder = null) => {
    const select = document.createElement("select");
    select.id = id;

    if (placeholder) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = placeholder;
      opt.disabled = true;
      opt.hidden = true;
      opt.selected = !selectedValue; // Selected only if there is no previous value.
      select.append(opt);
    }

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
    button.type = "button";
    button.id = id;
    return button;
  };


  // SECTIONS.
  // Header.
  const createHeaderSection = (titleText) => {
    const header = document.createElement("div");
    header.classList.add("modal__header");
    
    const title = document.createElement("h3");
    title.textContent = titleText;
    const button = document.createElement("button");
    button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#f5f5f5"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>`;
    button.type = "button";

    header.append(title, button);
    return header;
  }

  // Content.
  const createContentSection = () => {
    const container = document.createElement("div");
    container.classList.add("modal__content");

    return container;
  }

  // Buttons.
  const createButtonsSection = (cancel, submit) => {
    const container = document.createElement("div");
    container.classList.add("modal__buttons");
    
    container.append(cancel, submit);
    return container;
  }



  // TASK MODAL.
  const openTaskModal = (projects, onSubmit, existingData = null) => {
    const TODAY = new Date().toISOString().split("T")[0];
    const body = document.querySelector("body");

    const dialog = document.createElement("dialog");
    dialog.id = "taskModal";
    const form = document.createElement("form");
    form.id = "taskForm";
    form.method = "dialog";

    const cancelBtn = createButton("cancel", "cancelBtn");
    const submitBtn = createButton("confirm", "submitBtn");
    cancelBtn.addEventListener("click", () => dialog.remove());
    submitBtn.type = "submit";

    // Modal Construction.
    const header = createHeaderSection(existingData ? "edit task" : "add task"); // Dynamic title depending on the mode.
    const content = createContentSection();
    const buttons = createButtonsSection(cancelBtn, submitBtn);
    
    const closeModalBtn = header.querySelector("button");
    closeModalBtn.addEventListener("click", () => dialog.remove());
    
    const titleInput = createInput("text", "taskTitle", existingData?.title ?? "");
    const descriptionInput = createTextarea("taskDescription", existingData?.description ?? "");
    const dateInput = createInput("date", "taskDueDate", existingData?.dueDate ?? "");

    const prioritySelect = createSelect(
      "taskPriority",
      [
        {value: "low", label: "low"},
        {value: "medium", label: "medium"},
        {value: "high", label: "high"}
      ],
      existingData?.priority ?? "low"
    )

    const projectOptions = projects.map(p => {
      const {id, title} = p.getProjectData();
      return {value: id, label: title};
    })

    const projectSelect = createSelect(
      "taskProject",
      projectOptions,
      existingData?.projectId ?? "",
      "Select a project",
    )

    titleInput.required = true;
    titleInput.autofocus = true;
    projectSelect.required = true;
    dateInput.min = TODAY;

    // Form content.
    content.append(
      createField("title", titleInput),
      createField("description", descriptionInput),
      createField("due date", dateInput),
      createField("priority", prioritySelect),
      createField("project", projectSelect)
    );

    form.append(
      header,
      content,
      buttons
    );

    dialog.append(form);
    body.append(dialog);

    // Form Handler.
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        title: document.querySelector("#taskTitle").value.trim(),
        description: document.querySelector("#taskDescription").value.trim(),
        dueDate: document.querySelector("#taskDueDate").value,
        priority: document.querySelector("#taskPriority").value,
        projectId: document.querySelector("#taskProject").value,
      };

      // Minimal validation.
      if (!data.title || !data.projectId) return;    
      // If no date is provided, today's date is assigned.
      if (!data.dueDate) data.dueDate = TODAY;

      onSubmit(data);
      dialog.remove();
    });
    
    dialog.addEventListener("cancel", () => dialog.remove());
    dialog.showModal();
  };



  // SEE TASK MODAL.
  const seeTaskModal = (existingData) => {
    console.log(existingData)

    const body = document.querySelector("body");
    const dialog = document.createElement("dialog");

    // Modal Construction.
    const header = createHeaderSection("task information");
    const content = createContentSection();

    const closeModalBtn = header.querySelector("button");
    closeModalBtn.addEventListener("click", () => dialog.remove());

    const { title, description, dueDate, priority, projectTitle } = existingData;

    console.log(title)

    const titleParagraph = createParagraph(title);
    const descriptionParagraph = createParagraph(description);
    const dueDateParagraph = createParagraph(dueDate);
    const priorityParagraph = createParagraph(priority);
    const projectTitleParagraph = createParagraph(projectTitle);

    content.append(
      createField("title:", titleParagraph),
      createField("description:", descriptionParagraph),
      createField("due date:", dueDateParagraph),
      createField("priority:", priorityParagraph),
      createField("project:", projectTitleParagraph)
    );

    dialog.append(header, content);
    body.append(dialog);

    dialog.addEventListener("cancel", () => dialog.remove());
    dialog.showModal();
  }


  // PROJECT MODAL.
  const openProjectModal = (onSubmit) => {
    const body = document.querySelector("body");

    const dialog = document.createElement("dialog");
    dialog.id = "projectModal"
    const form = document.createElement("form");
    form.id = "projectForm";
    form.method = "dialog";

    const cancelBtn = createButton("cancel", "cancelBtn");
    const submitBtn = createButton("confirm", "submitBtn");
    cancelBtn.addEventListener("click", () => dialog.remove());
    submitBtn.type = "submit";

    // Modal Construction.
    const header = createHeaderSection("add project");
    const content = createContentSection();
    const buttons = createButtonsSection(cancelBtn, submitBtn);

    const closeModalBtn = header.querySelector("button");
    closeModalBtn.addEventListener("click", () => dialog.remove());

    const titleInput = createInput("text", "projectTitle");
    titleInput.required = true;
    titleInput.autofocus = true;

    content.append(
      createField("title", titleInput)
    );

    form.append(
      header,
      content,
      buttons
    );

    dialog.append(form);
    body.append(dialog);

    // Form Handler.
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        title: document.querySelector("#projectTitle").value.trim(),
      };

      if (!data.title) return;

      onSubmit(data);
      dialog.remove();
    });

    dialog.addEventListener("cancel", () => dialog.remove());
    dialog.showModal();
  };

  return {
    openTaskModal,
    seeTaskModal,
    openProjectModal
  }

})();