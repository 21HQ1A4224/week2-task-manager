const taskList = document.getElementById("task-list");
const totalTasksSpan = document.getElementById("total-tasks");
const completedTasksSpan = document.getElementById("completed-tasks-count");
const activeTasksSpan = document.getElementById("active-tasks-count");

export function clearTaskList() {
    taskList.innerHTML = "";
}

export function addTaskToList(task) {
    const listItem = document.createElement("li");
    listItem.dataset.id = task.id;
    if (task.completed) {
        listItem.classList.add("completed");
    }

    listItem.innerHTML = `
        <span>${task.text}</span>
        <div>
            <button class="complete-btn">Complete</button>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;
    taskList.appendChild(listItem);
}

export function updateTaskStats(total, completed, active) {
    totalTasksSpan.textContent = total;
    completedTasksSpan.textContent = completed;
    activeTasksSpan.textContent = active;
}
