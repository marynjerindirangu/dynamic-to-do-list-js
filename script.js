// script.js
// To-Do List with Local Storage persistence

document.addEventListener('DOMContentLoaded', function () {
  // DOM elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // In-memory tasks array (each task: { id: string, text: string })
  let tasks = [];

  // --- Helpers for Local Storage ---
  function saveTasksToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function loadTasksFromLocalStorage() {
    const stored = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks = stored;
  }

  // --- Render a single task in the DOM ---
  // taskObj = { id: '...', text: '...' }
  function renderTask(taskObj) {
    const li = document.createElement('li');
    li.dataset.id = taskObj.id; // store id for easy lookup
    li.textContent = taskObj.text;

    // Create Remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';

    // Remove handler
    removeButton.addEventListener('click', function () {
      // Remove from DOM
      taskList.removeChild(li);
      // Remove from tasks array
      tasks = tasks.filter(t => t.id !== taskObj.id);
      // Update localStorage
      saveTasksToLocalStorage();
    });

    // Append button and li
    li.appendChild(removeButton);
    taskList.appendChild(li);
  }

  // --- Add a new task ---
  // If save === true, the task is also stored to localStorage
  function addTask(taskText, save = true) {
    const trimmed = taskText.trim();
    if (trimmed === '') {
      alert('Please enter a task.');
      return;
    }

    const taskObj = {
      id: Date.now().toString(), // simple unique id
      text: trimmed
    };

    // Update in-memory list and optionally persist
    tasks.push(taskObj);
    if (save) saveTasksToLocalStorage();

    // Render the new task
    renderTask(taskObj);

    // Clear input
    taskInput.value = '';
    taskInput.focus();
  }

  // --- Load existing tasks and render them ---
  function loadAndRenderTasks() {
    loadTasksFromLocalStorage();
    // Render each task (do not save here, they are already loaded)
    tasks.forEach(task => renderTask(task));
  }

  // Attach event listeners
  addButton.addEventListener('click', function () {
    addTask(taskInput.value, true);
  });

  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask(taskInput.value, true);
    }
  });

  // Initialize app by loading stored tasks
  loadAndRenderTasks();
});
