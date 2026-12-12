let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");
let clearBtn = document.getElementById("clearBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let completedTasks = JSON.parse(localStorage.getItem("completedTasks")) || [];
function updateTaskCount() {
    taskCount.textContent = tasks.length;
}
window.addEventListener("load", function () {
    tasks.forEach(function (task) {
        const listItem = document.createElement("li");
        listItem.textContent = task;
        list.appendChild(listItem);
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        listItem.appendChild(deleteBtn);
        if (completedTasks.includes(task)) {
            listItem.classList.add("completed");
        }
        deleteBtn.addEventListener("click", function () {
            let idx = tasks.indexOf(task);

            tasks.splice(idx, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            list.removeChild(listItem);
            updateTaskCount();
        })
        updateTaskCount();
    });
});

button.addEventListener("click", function () {
    const taskText = input.value.trim();
    if (taskText) {
        const listItem = document.createElement("li");
        listItem.textContent = taskText;
        tasks.push(taskText);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        list.appendChild(listItem);
        updateTaskCount();
        input.value = "";
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        listItem.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", function () {
            let idx = tasks.indexOf(taskText);

            tasks.splice(idx, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            list.removeChild(listItem);
            updateTaskCount();
        })
    }
})

input.addEventListener("input", function () {
    if (input.value.trim() === "") {
        button.disabled = true;
    } else {
        button.disabled = false;
    }
});


// console.log(tasks);
console.log(JSON.parse(localStorage.getItem("tasks")));


list.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("completed");

        if (event.target.classList.contains("completed")) {
            completedTasks.push(event.target.firstChild.textContent);
        } else {
            completedTasks.splice(completedTasks.indexOf(event.target.firstChild.textContent), 1);
        }

        localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
    }
});



clearBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to clear all tasks?")) {
        while (list.firstChild) {
            list.removeChild(list.firstChild);
        }

        tasks = [];
        completedTasks = [];

        localStorage.removeItem("tasks");
        localStorage.removeItem("completedTasks");

        updateTaskCount();
    }
});





