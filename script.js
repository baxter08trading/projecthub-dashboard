
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    document.getElementById("total").textContent = tasks.length;

    const completed = tasks.filter(task => task.done).length;

    document.getElementById("completed").textContent = completed;
    document.getElementById("remaining").textContent =
        tasks.length - completed;
}

function renderTasks() {
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        const span = document.createElement("span");

        span.textContent = task.name;

        if (task.done) span.classList.add("done");

        span.addEventListener("click", () => {
            task.done = !task.done;
            saveTasks();
            renderTasks();
        });

        const remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        li.append(span, remove);
        list.appendChild(li);
    });

    updateStats();
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const name = input.value.trim();
    if (!name) return;

    tasks.push({
        id: Date.now(),
        name,
        done: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
});

renderTasks();
