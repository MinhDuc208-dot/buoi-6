let tasks = [
  { task: "Code projects", done: false },
  { task: "Do homework", done: false },
];
function addTask() {
  let taskInput = document.querySelector("#taskInput").value;
  if (taskInput) {
    tasks.push({ task: taskInput, done: false });
    document.querySelector("#taskInput").value = "";
    renderTasks();
  }
}
function renderTasks() {
  let taskList = document.querySelector("#taskList");
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${task.task} <button onclick="toggleTask(${index})">Edit</button> <button onclick="deleteTask(${index})">Delete</button>
    `;
    taskList.appendChild(li);
  });
}
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}
