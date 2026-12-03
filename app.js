const STORAGE_KEY = 'simple-task-tracker-tasks';

const SAMPLE_TASKS = [
  { id: 1, title: 'Buy groceries', priority: 'Low',    done: false },
  { id: 2, title: 'Review project proposal', priority: 'High', done: false },
];

// ── State ──────────────────────────────────────────────────────────────────
let tasks  = [];
let filter = 'all'; // 'all' | 'active' | 'done'

// ── Persistence ────────────────────────────────────────────────────────────
function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    tasks = JSON.parse(raw);
  } else {
    tasks = SAMPLE_TASKS;
    saveTasks();
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ── Helpers ─────────────────────────────────────────────────────────────────
function nextId() {
  return tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
}

function filteredTasks() {
  if (filter === 'active') return tasks.filter(t => !t.done);
  if (filter === 'done')   return tasks.filter(t =>  t.done);
  return tasks;
}

// ── Render ──────────────────────────────────────────────────────────────────
const taskList = document.getElementById('task-list');
const emptyMsg = document.getElementById('empty-msg');

function render() {
  const visible = filteredTasks();
  taskList.innerHTML = '';

  if (visible.length === 0) {
    emptyMsg.classList.remove('hidden');
    return;
  }
  emptyMsg.classList.add('hidden');

  visible.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type    = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', 'Mark task done');
    checkbox.addEventListener('change', () => toggleDone(task.id));

    const titleSpan = document.createElement('span');
    titleSpan.className   = 'task-title';
    titleSpan.textContent = task.title;

    const badge = document.createElement('span');
    badge.className   = `priority-badge priority-${task.priority.toLowerCase()}`;
    badge.textContent = task.priority;

    const delBtn = document.createElement('button');
    delBtn.className   = 'delete-btn';
    delBtn.textContent = '✕';
    delBtn.setAttribute('aria-label', 'Delete task');
    delBtn.addEventListener('click', () => deleteTask(task.id));

    li.append(checkbox, titleSpan, badge, delBtn);
    taskList.appendChild(li);
  });
}

// ── Actions ──────────────────────────────────────────────────────────────────
function addTask(title, priority) {
  tasks.push({ id: nextId(), title, priority, done: false });
  saveTasks();
  render();
}

function toggleDone(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function setFilter(value) {
  filter = value;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === value);
  });
  render();
}

// ── Event listeners ───────────────────────────────────────────────────────────
document.getElementById('task-form').addEventListener('submit', e => {
  e.preventDefault();
  const titleInput    = document.getElementById('task-title');
  const priorityInput = document.getElementById('task-priority');
  const title = titleInput.value.trim();
  if (!title) return;
  addTask(title, priorityInput.value);
  titleInput.value = '';
  titleInput.focus();
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

// ── Init ──────────────────────────────────────────────────────────────────────
loadTasks();
render();
