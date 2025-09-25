const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const taskList = document.getElementById('taskList');
const prioritySelect = document.getElementById('priority');
const taskCount = document.getElementById('taskCount');

// Load saved tasks from localStorage
const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
savedTasks.forEach(task => addTaskElement(task.text, task.done, task.priority));

addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;
  if (text) {
    addTaskElement(text, false, priority);
    saveTasks();
    taskInput.value = '';
    updateTaskCount();
  }
});

taskInput.addEventListener('keyup', e => {
  if (e.key === 'Enter') addBtn.click();
});

// Corrected ClearAll button
clearBtn.addEventListener('click', () => {
  // Remove all tasks from DOM safely
  while (taskList.firstChild) {
    taskList.removeChild(taskList.firstChild);
  }

  // Remove tasks from localStorage
  localStorage.removeItem('tasks');

  // Reset task count
  taskCount.textContent = '0 task(s) remaining';
});

function addTaskElement(text, done = false, priority = 'low') {
  const li = document.createElement('li');
  li.dataset.priority = priority;
  li.style.backgroundColor = priorityColor(priority);

  // Create text node separately for better saveTasks handling
  const textNode = document.createTextNode(text);
  li.appendChild(textNode);

  if (done) li.classList.add('done');

  // Toggle done when clicking task
  li.addEventListener('click', () => {
    li.classList.toggle('done');
    saveTasks();
    updateTaskCount();
  });

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = '×';
  removeBtn.className = 'remove';
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    saveTasks();
    updateTaskCount();
  });

  li.appendChild(removeBtn);
  taskList.appendChild(li);

  updateTaskCount();
}

function priorityColor(priority) {
  switch(priority) {
    case 'high': return '#f8d7da';   // red
    case 'medium': return '#fff3cd'; // yellow
    default: return '#d4edda';       // green
  }
}

// Safer saveTasks function
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll('li').forEach(li => {
    // Get only the text node content (ignore remove button)
    const text = Array.from(li.childNodes).find(node => node.nodeType === Node.TEXT_NODE)?.textContent || '';
    if (text.trim() !== '') {
      tasks.push({
        text: text.trim(),
        done: li.classList.contains('done'),
        priority: li.dataset.priority
      });
    }
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskCount() {
  const remaining = taskList.querySelectorAll('li:not(.done)').length;
  taskCount.textContent = `${remaining} task(s) remaining`;
}