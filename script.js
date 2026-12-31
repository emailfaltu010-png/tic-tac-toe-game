
// Get HTML elements

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Load saved tasks from local storage

let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];


// ADD TASK FUNCTION

function addTask() {

    let taskName = taskInput.value.trim();
    let taskDate = dueDate.value;

    // Check empty input

    if (taskName === "") {
        message.innerText = "Please enter a task first!";
        return;
    }

    // Create new task

    let task = {
        id: Date.now(),
        name: taskName,
        date: taskDate,
        completed: false
    };

    tasks.push(task);

    // Save tasks

    saveTasks();

    // Clear input

    taskInput.value = "";
    dueDate.value = "";
    message.innerText = "Task added successfully!";

    displayTasks();
}


// SAVE TASKS IN LOCAL STORAGE

function saveTasks() {

    localStorage.setItem(
        "studentTasks",
        JSON.stringify(tasks)
    );

}


// DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        let taskDiv = document.createElement("div");

        taskDiv.className = task.completed
            ? "task completed"
            : "task";

        // Create task information safely

        let info = document.createElement("div");
        info.className = "task-info";

        let heading = document.createElement("h3");
        heading.innerText = task.name;

        let dateText = document.createElement("p");

        if (task.date) {
            dateText.innerText = "Due: " + task.date;
        } else {
            dateText.innerText = "No due date";
        }

        info.appendChild(heading);
        info.appendChild(dateText);

        // Complete Button

        let completeButton = document.createElement("button");

        completeButton.innerText = task.completed
            ? "Completed ✓"
            : "Complete";

        completeButton.className = "complete-btn";

        completeButton.onclick = function() {

            task.completed = !task.completed;

            saveTasks();
            displayTasks();

        };

        // Delete Button

        let deleteButton = document.createElement("button");

        deleteButton.innerText = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();

        };

        // Add everything to task card

        taskDiv.appendChild(info);
        taskDiv.appendChild(completeButton);
        taskDiv.appendChild(deleteButton);

        taskList.appendChild(taskDiv);

    });

    updateCounter();

}


// UPDATE TASK COUNTER

function updateCounter() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let remaining = total - completed;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

    document.getElementById("remainingTasks").innerText = remaining;

}


// SHOW SAVED TASKS WHEN WEBSITE OPENS

displayTasks();
