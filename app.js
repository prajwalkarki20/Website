"use strict";

/* ===== State ===== */
let todos = [];
let currentFilter = "all"; // "all" | "active" | "completed"

const STORAGE_KEY = "todo-app-todos";

/* ===== DOM references ===== */
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

/* ===== Persistence ===== */
function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    todos = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(todos)) todos = [];
  } catch (err) {
    console.warn("Could not load todos from storage:", err);
    todos = [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (err) {
    console.warn("Could not save todos to storage:", err);
  }
}

/* ===== Actions ===== */
function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  todos.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    text: trimmed,
    completed: false,
    createdAt: Date.now(),
  });
  saveTodos();
  render();
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  render();
}

/* ===== Rendering ===== */
function getVisibleTodos() {
  if (currentFilter === "active") return todos.filter((t) => !t.completed);
  if (currentFilter === "completed") return todos.filter((t) => t.completed);
  return todos;
}

function render() {
  const visible = getVisibleTodos();

  // Rebuild list
  list.innerHTML = "";

  for (const todo of visible) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", "Mark \"" + todo.text + "\" as " + (todo.completed ? "active" : "completed"));
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;
    text.title = "Click to toggle";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "×";
    deleteBtn.setAttribute("aria-label", "Delete \"" + todo.text + "\"");
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    li.append(checkbox, text, deleteBtn);
    list.appendChild(li);
  }

  // Empty state
  const isEmpty = visible.length === 0;
  emptyMessage.classList.toggle("hidden", !isEmpty);
  if (isEmpty && currentFilter !== "all" && todos.length > 0) {
    emptyMessage.textContent = "No " + currentFilter + " tasks right now.";
  } else {
    emptyMessage.textContent = "Nothing here yet — add a task above!";
  }

  // Footer stats
  const remaining = todos.filter((t) => !t.completed).length;
  itemsLeft.textContent = remaining === 1 ? "1 item left" : remaining + " items left";
  clearCompletedBtn.style.visibility = todos.some((t) => t.completed) ? "visible" : "hidden";
}

/* ===== Events ===== */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = "";
  input.focus();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

/* ===== Init ===== */
loadTodos();
render();
