// ===== Select all required elements =====
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

// ===== Function to Add Task =====
function addTask() {
  const taskText = taskInput.value.trim();

  // Ignore empty tasks
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.className = 'list-group-item';

  // Create span for task text
  const span = document.createElement('span');
  span.textContent = taskText;

  // Create delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.innerHTML = '🗑️';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => li.remove(); // Delete task on click

  // Append text & delete button to list item
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Add item to task list
  taskList.appendChild(li);

  // Clear input field
  taskInput.value = '';
}

// ===== Add Task when Button Clicked =====
addTaskBtn.addEventListener('click', addTask);

// ===== Add Task on Enter Key Press =====
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// ===== Theme Toggle Functionality =====
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');

  // Switch icon
  if (document.body.classList.contains('light-mode')) {
    themeIcon.textContent = '🌙'; // light mode icon
  } else {
    themeIcon.textContent = '☀️'; // dark mode icon
  }
});
