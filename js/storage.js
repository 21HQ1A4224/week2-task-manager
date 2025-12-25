export function getTasks() {
    console.log("Attempting to get tasks from localStorage...");
    const tasksJSON = localStorage.getItem("tasks");
    try {
        const parsedTasks = tasksJSON ? JSON.parse(tasksJSON) : [];
        console.log("Tasks retrieved:", parsedTasks);
        return parsedTasks;
    } catch (e) {
        console.error("Error parsing tasks from localStorage", e);
        return [];
    }
}

export function saveTasks(tasks) {
    console.log("Attempting to save tasks to localStorage:", tasks);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log("Tasks saved.");
}

export function clearAllTasks() {
    localStorage.removeItem("tasks");
}
