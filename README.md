# Simple Task Tracker

A minimal single-page task tracker built with plain HTML, CSS, and Vanilla JavaScript. No frameworks, no build step, no API keys required. All data is stored in the browser's `localStorage`.

## Features

- Add tasks with a **title** and **priority** (Low / Medium / High)
- Mark tasks as done with a checkbox
- Delete tasks with the ✕ button
- Filter tasks by **All**, **Active**, or **Done**
- Two sample tasks pre-loaded on first visit
- Data persists across page refreshes via `localStorage`

## Project structure

```
simple-task-tracker/
├── index.html   # Markup and page shell
├── style.css    # All styles
├── app.js       # State, storage, and DOM logic
└── README.md    # This file
```

## How to run

No install or build step needed.

**Option 1 — open directly in a browser**

Double-click `index.html`, or drag it into any modern browser (Chrome, Firefox, Edge, Safari).

**Option 2 — serve with a local HTTP server** (recommended to avoid any browser file-protocol quirks)

If you have Node.js installed:

```bash
npx serve .
```

Or with Python 3:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Resetting data

To start fresh and see the sample tasks again, open the browser console and run:

```js
localStorage.removeItem('simple-task-tracker-tasks');
location.reload();
```
