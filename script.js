const tasks = document.querySelectorAll(".task");
const columns = document.querySelectorAll(".column");

tasks.forEach(task => {
  task.addEventListener("dragstart", dragStart);
});

columns.forEach(column => {
  column.addEventListener("dragover", dragOver);
  column.addEventListener("drop", drop);
});

let draggedTask = null;

function dragStart() {
  draggedTask = this;
}

function dragOver(e) {
  e.preventDefault();
}

function drop() {
  this.appendChild(draggedTask);
}
