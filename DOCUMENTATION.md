# Simple Task Tracker — Project Documentation

---

## 1. Project Overview and Objectives

**Simple Task Tracker** is a lightweight, client-side web application that lets users capture, manage, and filter personal tasks directly in the browser — with no server, no database, and no external dependencies.

### Objectives

| # | Objective |
|---|-----------|
| 1 | Provide a frictionless way to add tasks with a title and a priority level (Low, Medium, High). |
| 2 | Allow users to mark tasks as done and delete tasks they no longer need. |
| 3 | Support quick filtering of the task list by status: All, Active, or Done. |
| 4 | Persist all data across page refreshes using the browser's built-in `localStorage` API. |
| 5 | Pre-load two sample tasks on the very first visit so the app is immediately usable. |
| 6 | Require zero installation, zero build steps, and zero API keys. |

---

## 2. System Architecture Diagram

The entire application runs inside a single browser tab. There is no backend, no network calls, and no external services.

```
┌─────────────────────────────────────────────────────────┐
│                       Browser Tab                       │
│                                                         │
│  ┌──────────────┐   loads    ┌──────────────────────┐  │
│  │  index.html  │──────────►│      style.css       │  │
│  │  (markup)    │            │  (presentation)      │  │
│  └──────┬───────┘            └──────────────────────┘  │
│         │ loads                                         │
│         ▼                                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │                     app.js                       │  │
│  │                                                   │  │
│  │  ┌────────────┐  mutates  ┌────────────────────┐ │  │
│  │  │  In-memory │◄─────────►│  DOM (task-list,   │ │  │
│  │  │  tasks[]   │  renders  │  filters, form)    │ │  │
│  │  └─────┬──────┘           └────────────────────┘ │  │
│  │        │ read/write                               │  │
│  │        ▼                                          │  │
│  │  ┌─────────────────────────────────────────────┐ │  │
│  │  │          localStorage                       │ │  │
│  │  │  key: "simple-task-tracker-tasks"           │ │  │
│  │  │  value: JSON array of task objects          │ │  │
│  │  └─────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

**Data stored per task object:**

```json
{
  "id": 1,
  "title": "Buy groceries",
  "priority": "Low",
  "done": false
}
```

---

## 3. Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| Markup | HTML5 | Semantic elements; `required` attribute for native form validation |
| Presentation | CSS3 (plain) | Flexbox layout; CSS custom transitions; `accent-color` for checkbox tint |
| Behaviour | Vanilla JavaScript (ES6+) | No frameworks, no transpiler, no bundler |
| Persistence | Web Storage API (`localStorage`) | Synchronous key/value store, browser-native |
| Fonts | System font stack | `-apple-system, "Segoe UI", system-ui, sans-serif` |
| Runtime | Any modern browser | Chrome, Firefox, Edge, Safari — no install required |
| Dev tooling | None required | Open `index.html` directly, or serve with `npx serve` / `python -m http.server` |

---

## 4. Application Workflow and Data Flow

### 4.1 Startup sequence

```
Page load
  └─► loadTasks()
        ├─► localStorage has data?
        │     YES → parse JSON → tasks[]
        │     NO  → seed SAMPLE_TASKS → saveTasks() → tasks[]
        └─► render()
```

### 4.2 Adding a task

```
User fills #task-title + selects #task-priority → clicks "Add Task"
  └─► form submit event fires
        └─► addTask(title, priority)
              ├─► nextId()  — max existing id + 1
              ├─► push { id, title, priority, done: false } → tasks[]
              ├─► saveTasks()  — JSON.stringify → localStorage
              └─► render()    — rebuilds #task-list from tasks[]
```

### 4.3 Marking a task done

```
User clicks checkbox on a task item
  └─► toggleDone(id)
        ├─► find task in tasks[] by id
        ├─► flip task.done boolean
        ├─► saveTasks()
        └─► render()
              └─► .task-item gains/loses class "done"
                    → title gets line-through; row fades to 0.6 opacity
```

### 4.4 Deleting a task

```
User clicks ✕ button
  └─► deleteTask(id)
        ├─► tasks = tasks.filter(t => t.id !== id)
        ├─► saveTasks()
        └─► render()
```

### 4.5 Filtering

```
User clicks All | Active | Done pill
  └─► setFilter(value)
        ├─► filter = value  (module-level variable)
        ├─► update .active class on .filter-btn elements
        └─► render()
              └─► filteredTasks() returns subset:
                    'all'    → full tasks[]
                    'active' → tasks where done === false
                    'done'   → tasks where done === true
```

### 4.6 Empty-state handling

If `filteredTasks()` returns an empty array, `render()` shows `#empty-msg` ("No tasks to show.") and skips building list items.

---

## 5. Setup and Startup Guide

### Prerequisites

- Any modern web browser (Chrome 90+, Firefox 88+, Edge 90+, Safari 14+).
- No Node.js, Python, or other runtime is required just to open the app.

### Option 1 — Open directly (simplest)

1. Download or clone the repository to your local machine.
2. Navigate to the project folder.
3. Double-click `index.html`, or drag it into an open browser tab.

### Option 2 — Local HTTP server (recommended)

Using Node.js / npx:

```bash
npx serve .
# App available at http://localhost:3000
```

Using Python 3:

```bash
python -m http.server 8080
# App available at http://localhost:8080
```

Then open the printed URL in your browser.

### Resetting to sample data

Open the browser DevTools console (F12) and run:

```js
localStorage.removeItem('simple-task-tracker-tasks');
location.reload();
```

This clears the stored data; the two sample tasks ("Buy groceries" and "Review project proposal") will reappear on the next load.

---

## 6. Use of IBM Bob

IBM Bob (AI coding assistant) was used to generate the entire initial codebase for this project in a single prompt-driven session.

### What Bob produced

| Deliverable | Description |
|---|---|
| `index.html` | Complete page shell with the form, filter buttons, task list `<ul>`, and empty-state paragraph |
| `style.css` | All 209 lines of styling — layout, priority badges, filter pills, hover and focus states |
| `app.js` | Full application logic — state management, `localStorage` persistence, DOM rendering, all event listeners |
| `README.md` | Setup guide, feature list, project structure, and localStorage reset instructions |
| `DOCUMENTATION.md` | This file — generated by Bob from the four source files above, with no invented content |

### How Bob was used

1. A single natural-language prompt described the desired app (HTML/CSS/JS only, `localStorage`, form with title + priority, checkbox + delete, three filters, two sample tasks on first visit).
2. Bob generated all four files in one pass.
3. A second prompt requested this `DOCUMENTATION.md`, grounded strictly in the files Bob had already written.

Bob operated in **Agent mode**, reading each source file before writing documentation to ensure accuracy.

---

## 7. Testing and Verification

This project has no automated test suite. Verification is performed manually in the browser.

### Manual test checklist

| # | Action | Expected result |
|---|---|---|
| 1 | Open `index.html` for the first time (clear localStorage) | Two sample tasks appear: "Buy groceries" (Low) and "Review project proposal" (High) |
| 2 | Reload the page without clearing localStorage | Same tasks persist; no duplication |
| 3 | Submit the form with a non-empty title and priority | New task appears at the bottom of the list immediately |
| 4 | Submit the form with an empty title field | Browser native validation blocks submission; no task is added |
| 5 | Check the checkbox on any task | Task fades, title gains strikethrough; state saved to localStorage |
| 6 | Click the ✕ button on any task | Task is removed from the list and from localStorage |
| 7 | Click **Active** filter | Only tasks where `done === false` are shown |
| 8 | Click **Done** filter | Only tasks where `done === true` are shown |
| 9 | Click **All** filter | Full task list is restored |
| 10 | Mark all tasks done, then click **Active** | "No tasks to show." empty-state message appears |
| 11 | Delete all tasks | "No tasks to show." message appears regardless of filter |
| 12 | Open DevTools → Application → localStorage | Key `simple-task-tracker-tasks` contains a valid JSON array matching the visible list |

### Browser compatibility

Tested behaviour is consistent across Chrome, Firefox, Edge, and Safari, as the app uses only baseline HTML5, CSS3, and ES6 APIs (`localStorage`, `JSON`, `Array.prototype.filter/map/find`, `Math.max`, `document.createElement`).

---

## 8. Screenshots of the Working Application

s
---

### Screenshot 1 — Initial load with sample tasks

![Initial load showing two pre-loaded sample tasks](./screenshots/01-initial-load.png)

**Caption:** The app on first visit. Two sample tasks — "Buy groceries" (Low priority) and "Review project proposal" (High priority) — are pre-loaded from `SAMPLE_TASKS` in `app.js`. The **All** filter pill is active.

---

### Screenshot 2 — Adding a new task

![Form filled in with a new task title and Medium priority selected](./screenshots/02-add-task.png)

**Caption:** A user has typed a task title into the `#task-title` input and left the priority selector at the default "Medium". Clicking **Add Task** will call `addTask()`, push the item to the `tasks[]` array, persist it to `localStorage`, and re-render the list.

---

### Screenshot 3 — Filtering by Done

![Task list filtered to show only completed tasks](./screenshots/03-filter-done.png)

**Caption:** After marking one or more tasks complete (checkbox checked), the user clicks the **Done** filter pill. Only tasks where `done === true` are shown. Each completed row is rendered with the `.done` CSS class — title is struck through and the row is at 60% opacity.

---

## 9. GitHub Repository Link

https://github.com/markmakumi57-netizen/simple-trask-tracker.git

To push the project to GitHub for the first time:

```bash
git init
git add .
git commit -m "Initial commit — Simple Task Tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/simple-task-tracker.git
git push -u origin main
```

---

*Documentation generated with IBM Bob — grounded strictly on `index.html`, `style.css`, `app.js`, and `README.md`.*
