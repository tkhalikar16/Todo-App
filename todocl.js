// ── State ──
let todo = [];

// ── DOM Refs ──
const taskInput   = document.getElementById('taskInput');
const todoList    = document.getElementById('todoList');
const emptyState  = document.getElementById('emptyState');
const totalCount  = document.getElementById('totalCount');
const doneCount   = document.getElementById('doneCount');

// ── Add Task ──
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.classList.add('shake');
    setTimeout(() => taskInput.classList.remove('shake'), 400);
    return;
  }
  todo.push({ text, done: false });
  taskInput.value = '';
  taskInput.focus();
  renderList();
}

// ── Delete Task ──
function deleteTask(index) {
  const item = todoList.children[index];
  if (item) {
    item.style.animation = 'itemOut 0.3s ease forwards';
    setTimeout(() => {
      todo.splice(index, 1);
      renderList();
    }, 280);
  }
}

// ── Toggle Done ──
function toggleDone(index) {
  todo[index].done = !todo[index].done;
  renderList();
}

// ── Render ──
function renderList() {
  todoList.innerHTML = '';

  if (todo.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
  }

  todo.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (task.done ? ' done' : '');

    li.innerHTML = `
      <button class="check-btn" onclick="toggleDone(${i})" title="Mark done">✓</button>
      <span class="task-text">${escapeHTML(task.text)}</span>
      <span class="index-badge">#${String(i).padStart(2,'0')}</span>
      <button class="delete-btn" onclick="deleteTask(${i})" title="Delete">×</button>
    `;

    todoList.appendChild(li);
  });

  updateStats();
}

// ── Stats ──
function updateStats() {
  const total = todo.length;
  const done  = todo.filter(t => t.done).length;
  totalCount.textContent = `${total} task${total !== 1 ? 's' : ''}`;
  doneCount.textContent  = `${done} done`;
}

// ── Escape HTML ──
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Enter key ──
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// ── Init ──
renderList();
