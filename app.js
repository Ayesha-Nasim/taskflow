/* ============================================
   TaskFlow — shared state module
   Backed by localStorage so state persists
   across the Dashboard, Add Task, and My Tasks pages.
   ============================================ */
const TaskStore = (function () {
  const STORAGE_KEY = 'taskflow.tasks';

  const seedTasks = [
    { id: crypto.randomUUID(), title: 'Review the wireframe blueprint', priority: 'high', done: false },
    { id: crypto.randomUUID(), title: 'Pick the 2025 color palette', priority: 'medium', done: true },
    { id: crypto.randomUUID(), title: 'Set up mobile-first breakpoints', priority: 'low', done: false }
  ];

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        save(seedTasks);
        return seedTasks;
      }
      return JSON.parse(raw);
    } catch (e) {
      console.error('TaskStore load failed, resetting to seed data.', e);
      save(seedTasks);
      return seedTasks;
    }
  }

  function save(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('TaskStore save failed.', e);
    }
  }

  function getAll() {
    return load();
  }

  function add(title, priority) {
    const tasks = load();
    tasks.unshift({ id: crypto.randomUUID(), title, priority, done: false });
    save(tasks);
    return tasks;
  }

  function toggleDone(id) {
    const tasks = load();
    const task = tasks.find(t => t.id === id);
    if (task) task.done = !task.done;
    save(tasks);
    return tasks;
  }

  function remove(id) {
    const tasks = load().filter(t => t.id !== id);
    save(tasks);
    return tasks;
  }

  function stats(tasks) {
    const list = tasks || load();
    const total = list.length;
    const done = list.filter(t => t.done).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    const byPriority = { high: 0, medium: 0, low: 0 };
    list.forEach(t => { if (byPriority[t.priority] !== undefined) byPriority[t.priority]++; });
    return { total, done, active: total - done, pct, byPriority };
  }

  return { getAll, add, toggleDone, remove, stats };
})();

/* ============================================
   Shared nav behavior (mobile toggle + active link)
   ============================================ */
function initNav() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '✕' : '☰';
  });
}

document.addEventListener('DOMContentLoaded', initNav);
