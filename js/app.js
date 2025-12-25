import { getTasks, saveTasks } from './storage.js';
import * as UI from './ui.js';
import * as Utils from './utils.js';

let tasks = getTasks();
let currentFilter = 'all';

function renderTasks() {
    UI.clearTaskList();
    const filteredTasks = Utils.filterTasks(tasks, currentFilter);
    filteredTasks.forEach(task => UI.addTaskToList(task));
    updateStats();
}

function addTask(text) {
    const newTask = {
        id: Date.now().toString(),
        text,
        completed: false,
        dueDate: null,
        priority: 'medium'
    };
    tasks.push(newTask);
    saveTasks(tasks); // This now works because storage.js is fixed
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    renderTasks();
}

function toggleCompleteTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(tasks);
    renderTasks();
}

function editTask(id, newText) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
    );
    saveTasks(tasks);
    renderTasks();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;
    UI.updateTaskStats(total, completed, active);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});

document.getElementById('task-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const taskInput = document.getElementById('task-input');
    const text = taskInput.value.trim();
    if (text) {
        addTask(text);
        taskInput.value = '';
    }
});

document.getElementById('task-list').addEventListener('click', (e) => {
    const target = e.target;
    // Look for the closest LI which holds the data-id
    const li = target.closest('li');
    if (!li) return;
    const taskId = li.dataset.id;

    if (target.classList.contains('delete-btn')) {
        deleteTask(taskId);
    } else if (target.classList.contains('complete-btn')) {
        toggleCompleteTask(taskId);
    } else if (target.classList.contains('edit-btn')) {
        const taskTextSpan = li.querySelector('.task-text');
        const newText = prompt('Edit task:', taskTextSpan.textContent);
        if (newText !== null && newText.trim() !== '') {
            editTask(taskId, newText.trim());
        }
    }
});

document.querySelectorAll('.filters button').forEach(button => {
    button.addEventListener('click', (e) => {
        document.querySelector('.filters button.active')?.classList.remove('active');
        e.target.classList.add('active');
        currentFilter = e.target.id.replace('-tasks', '');
        renderTasks();
    });
});

// Dark mode logic
const themeToggle = document.createElement('button');
themeToggle.textContent = 'Toggle Theme';
themeToggle.className = 'theme-btn';
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});
document.querySelector('.container').appendChild(themeToggle);