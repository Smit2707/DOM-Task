const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const statusInput = document.getElementById("statusInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const filterSelect = document.getElementById("filterSelect");
const taskList = document.getElementById("taskList");

const tasks = [];

renderTasks(tasks);

addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();
    const date = dateInput.value;
    const status = statusInput.value;

    if (task === "" || date === "") {
        alert("Please fill all fields.");
        return;
    }

    tasks.push({
        task,
        date,
        status
    });

    taskInput.value = "";
    dateInput.value = "";
    statusInput.value = "Pending";

    applyFilter();

});

filterSelect.addEventListener("change", applyFilter);

function applyFilter() {

    const filter = filterSelect.value;

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const filteredTasks = tasks.filter(function (item) {

        const taskDate = new Date(item.date);

        if (filter === "upcoming") {
            return taskDate >= today;
        }

        if (filter === "past") {
            return taskDate < today;
        }

        return true;

    });

    renderTasks(filteredTasks);

}

function renderTasks(taskArray) {

    taskList.innerHTML = "";

    if (taskArray.length === 0) {

        taskList.innerHTML = `
            <p class="text-red-500 text-xl font-mono font-semibold">
                No Tasks Found
            </p>
        `;

        return;
    }

    taskArray.forEach(function (item) {

        const card = document.createElement("div");

        card.className = "border rounded p-4";

        card.innerHTML = `
            <h2 class="text-xl font-semibold">${item.task}</h2>
            <p>Due Date: ${item.date}</p>
            <p>Status: ${item.status}</p>
        `;

        taskList.appendChild(card);

    });

}