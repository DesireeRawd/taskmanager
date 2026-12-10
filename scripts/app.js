
function saveTask()
{
    // 1. Read values from the form
    const title = $("#txtTitle").val();
    const desc = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();

    // 2. Validate the form
    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    if (date === "") {
        alert("Please select a date.");
        return;
    }

    if (budget === "" || Number(budget) < 0) {
        alert("Please enter a valid budget.");
        return;
    }

    // 3. Create an object using our class
    const taskToSave = new Task(title, desc, color, date, status, budget);

    console.log(taskToSave);

    // 4. Display the task
    displayTask(taskToSave);

    // 5. Clear the form
    $("#taskForm")[0].reset();
}


// API Server
const ServerName = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";


// Load existing tasks
function loadTasks()
{
    $.ajax({
        type: "GET",
        url: ServerName,
        dataType: "json",

        success: function(data) {
            console.log(data);

            if (Array.isArray(data)) {
                data.forEach(function(task) {
                    displayTask(task);
                });
            }
        },

        error: function(fail) {
            console.log("Could not load tasks:", fail);
        }
    });
}


// Display tasks on the screen
function displayTask(task)
{
    let syntax = `
        <div class="task" style="border-left: 8px solid ${task.color}">
            <div class="info">
                <h4>${task.title}</h4>
                <p>${task.description || task.desc || ""}</p>
            </div>

            <label class="status">${task.status}</label>

            <div class="date-budget">
                <label>Due: ${task.date}</label>
                <label>Budget: $${task.budget}</label>
            </div>
        </div>
    `;

    $("#list").append(syntax);
}


// Initialize the application
function init()
{
    console.log("hello from the init!");

    $("#btnSave").click(saveTask);

    loadTasks();
}


// Start the application
window.onload = init;
