const taskInput  = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList   = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('#filters button');
 

let tasks         = [];
let currentFilter = 'all';
 
// ── LocalStorage ───────────────────────────────────────────
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
 
function loadTasks() {
    const stored = localStorage.getItem('tasks');
    tasks = stored ? JSON.parse(stored) : [];
}
 
// ── Add Task ───────────────────────────────────────────────
function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;
 
    const newTask = {
        id:        Date.now(),
        text:      text,
        completed: false
    };
 
    tasks.push(newTask);
    saveTasks();
    taskInput.value = '';
    render();
}
 
// ── Delete ────────────────────────────────────────────
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    render();
}
 
// ── Complete ────────────────────────────────────────
function toggleComplete(id) {
    const task = tasks.find(task => task.id === id);
    if (task) task.completed = !task.completed;
    saveTasks();
    render();
}
 
// ── Filter ─────────────────────────────────────────────────
function getFilteredTasks() {
    if (currentFilter === 'active')    return tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') return tasks.filter(t => t.completed);
    return tasks;
}
 
// ── Render ─────────────────────────────────────────────────
function render() {
    const filtered = getFilteredTasks();
    taskList.innerHTML = '';
 
    filtered.forEach(task => {
        const li = document.createElement('li');
 
        const checkbox = document.createElement('input');
        checkbox.type    = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleComplete(task.id));
 
        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) span.style.textDecoration = 'line-through';
 
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));
 
        li.append(checkbox, span, deleteBtn);
        taskList.appendChild(li);
    });
 
// ── Highlight active filter button ──────────────────────────────────────────────
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });
}
 
// ── Event Listeners ────────────────────────────────────────
addTaskBtn.addEventListener('click', addTask);
 
taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
});
 
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        render();
    });
});
 
loadTasks();
render();

