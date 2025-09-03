const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

const modeToggle = document.getElementById('mode-toggle');
modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    modeToggle.textContent = '😎';
  } else {
    modeToggle.textContent = '🌚';
  }
});

// Add Task
addBtn.addEventListener('click', function() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Task cannot be empty!");
    return;
  }
  addTask(taskText);
  taskInput.value = "";
});

// Add task on Enter key
taskInput.addEventListener('keyup', function(e) {
  if (e.key === "Enter") addBtn.click();
});

function addTask(text) {
  const li = document.createElement('li');

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', function() {
    if (checkbox.checked) {
      span.classList.add('completed');
    } else {
      span.classList.remove('completed');
    }
  });

  // Task text
  const span = document.createElement('span');
  span.innerText = text;
  span.style.flex = "1";
  span.style.marginLeft = "8px";

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.innerText = "Delete";
  delBtn.className = "delete-btn";
  delBtn.addEventListener('click', function() {
    taskList.removeChild(li);
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}