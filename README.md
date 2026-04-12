# Todo List
 
A vanilla JavaScript todo app built as part of [The Odin Project](https://www.theodinproject.com/) curriculum. The focus of the project is applying module patterns, factory functions, and separation of concerns without relying on any frontend framework.
 
## Features
 
- Create, edit, and delete todos with title, description, due date, and priority
- Organize todos into projects
- Filter todos by priority (low, medium, high)
- Views for all todos and today's todos
- Persistent state via localStorage
 
## Architecture
 
The project is structured around three layers that don't cross-communicate directly.
 
```
src/
├── index.js            # Entry point, seeds initial data and boots the app
├── appState.js         # Shared UI state (active view/project)
│
├── todo.js             # Todo factory
├── project.js          # Project factory
├── projectManager.js   # Singleton that manages the project collection
├── storage.js          # localStorage read/write, isolated from the rest
│
├── render.js           # Orchestrator: wires views, logic, and callbacks
├── sidebarView.js      # Renders the sidebar
├── todoView.js         # Renders the todo list and cards
└── modalView.js        # Renders and manages the task/project modals
```
 
**Logic layer** (`todo.js`, `project.js`, `projectManager.js`) holds the data and business rules with no knowledge of the DOM.
 
**View layer** (`sidebarView.js`, `todoView.js`, `modalView.js`) builds DOM elements and receives callbacks for user interactions. Views don't call each other and don't mutate state directly.
 
**Orchestrator** (`render.js`) is the only place that connects the two layers. It defines what happens on each user interaction, then calls itself to redraw the app.
 
## Key Patterns
 
**Factory functions** are used instead of classes for `Todo`, `Project`, and `projectManager`. Each factory returns only the methods that should be public, keeping internal state private via closure.
 
**IIFE (Module Pattern)** is used for singletons like `projectManager`, `appState`, and `render`. This guarantees a single shared instance across the app.
 
**Callbacks as props** keep views decoupled from logic. Views receive a `callbacks` object and call the appropriate function when something happens, without knowing what that function does.
 
**Virtual projects** are plain objects with the same interface as a real `Project`, used for the "all" and "today" views so `todoView` always receives the same shape of data regardless of the active view.
 
## Setup
 
The project uses a module bundler (Webpack or Vite). To run it locally:
 
```bash
npm install
npm run dev
```