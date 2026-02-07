const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

// Load saved tasks
window.onload = function () {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToList(task));
};

// Add task
addBtn.addEventListener("click", function () {
  const text = taskInput.value.trim();
  if (text === "") return alert("Enter a task");

  const task = { text, completed: false };
  tasks.unshift(task); // add to top
  addTaskToList(task);
  taskInput.value = "";
});

// Save tasks
saveBtn.addEventListener("click", function () {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  alert("Tasks saved!");
});

// Add task to UI
function addTaskToList(task) {
  const li = document.createElement("li");

  // LEFT SIDE
  const left = document.createElement("div");
  left.className = "task-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const span = document.createElement("span");
  span.textContent = task.text;
  if (task.completed) span.classList.add("completed");

  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    span.classList.toggle("completed");
  });

  left.appendChild(checkbox);
  left.appendChild(span);

  // RIGHT SIDE (icons)
  const actions = document.createElement("div");
  actions.className = "task-actions";

  const edit = document.createElement("span");
  edit.textContent = "✏️";
  edit.onclick = () => {
    const newText = prompt("Edit task:", task.text);
    if (newText) {
      task.text = newText;
      span.textContent = newText;
    }
  };

  const del = document.createElement("span");
  del.textContent = "❌";
  del.onclick = () => {
    tasks = tasks.filter(t => t !== task);
    li.remove();
  };

  actions.appendChild(edit);
  actions.appendChild(del);

  li.appendChild(left);
  li.appendChild(actions);

  taskList.prepend(li);
}
