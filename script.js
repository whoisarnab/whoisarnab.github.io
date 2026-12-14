const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const storageKey = "little-lists-tasks";

let tasks = [];

try {
  const savedTasks = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(savedTasks)) {
    tasks = savedTasks.filter(
      (task) =>
        task &&
        typeof task.text === "string" &&
        typeof task.done === "boolean" &&
        typeof task.id === "string",
    );
  }
} catch (error) {
  console.warn("Could not load saved demo tasks.", error);
}

function saveTasks() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Could not save demo tasks in this browser.", error);
  }
}

function renderTasks() {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";
    emptyState.textContent = "Your next small win starts here.";
    taskList.append(emptyState);
  }

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.classList.toggle("task-done", task.done);

    const check = document.createElement("button");
    check.className = "task-check";
    check.type = "button";
    check.setAttribute("aria-label", `${task.done ? "Mark incomplete" : "Complete"}: ${task.text}`);
    check.setAttribute("aria-pressed", String(task.done));
    check.textContent = "✓";
    check.addEventListener("click", () => {
      task.done = !task.done;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "task-delete";
    remove.type = "button";
    remove.setAttribute("aria-label", `Remove: ${task.text}`);
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      tasks = tasks.filter((itemTask) => itemTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(check, text, remove);
    taskList.append(item);
  });

  const completed = tasks.filter((task) => task.done).length;
  taskCount.textContent = `${completed} / ${tasks.length}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  tasks.push({ id: crypto.randomUUID(), text, done: false });
  input.value = "";
  saveTasks();
  renderTasks();
  input.focus();
});

document.querySelector("#focus-demo").addEventListener("click", () => {
  document.querySelector("#task-input").focus();
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderTasks();
