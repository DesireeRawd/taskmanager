
// Server address
const ServerName = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";

// 1. SAVE A NEW TASK
function saveTask() {

    // Check that the required title is entered
    if (!$("#taskForm")[0].reportValidity()) {
        return;
    }

    // Get values from the HTML form
    const title = $("#txtTitle").val();
    const desc = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();

    // Create a Task object using our class
    const taskToSave = new Task(
        title,
        desc,
        color,
        date,
        status,
        budget
    );

    console.log("Task Object:", taskToSave);

    // Prepare the information for the server
    const taskData = {
        title: taskToSave.title,
        desc: taskToSave.description,
        color: taskToSave.color,
        date: taskToSave.date,
        status: taskToSave.status,
        budget: Number(taskToSave.budget) || 0
    };

    // Send the task to the server using POST
    $.ajax({
        type: "POST",
        url: ServerName,
        data: JSON.stringify(taskData),
        contentType: "application/json",

        success: function(created) {
            console.log("Task saved successfully:", created);

            // Clear the form
            $("#taskForm")[0].reset();

            // Reload the task list
            loadTask();
        },

        error: function(error) {
            console.log("Error saving task:", error);
            alert("Unable to save your task. Please try again.");
        }
    });
}


// 2. LOAD ALL TASKS FROM THE SERVER
function loadTask() {

    $.ajax({
        type: "GET",
        url: ServerName,
        dataType: "json",

        success: function(data) {

            console.log("Tasks received:", data);

            // Clear the old task list first
            $(".list").empty();

            // Display every task received from the server
            for (let i = 0; i < data.length; i++) {
                displayTask(data[i]);
            }
        },

        error: function(error) {
            console.log("Error loading tasks:", error);
        }
    });
}


// 3. DISPLAY A TASK ON THE SCREEN
function displayTask(task) {

    // Support either property name returned by the server
    const description = task.desc || task.description || "";

    // Create the task card
    const card = $("<div>")
        .addClass("task")
        .css("border-left", "6px solid " + (task.color || "#78b8d0"));

    // Task title
    $("<h4>")
        .text(task.title)
        .appendTo(card);

    // Task description
    $("<p>")
        .text(description)
        .appendTo(card);

    // Task status
    $("<label>")
        .addClass("status")
        .text(task.status)
        .appendTo(card);

    // Date and budget section
    const details = $("<div>")
        .addClass("date-budget");

    $("<label>")
        .text("Due: " + (task.date || "No date selected"))
        .appendTo(details);

    $("<label>")
        .text("Budget: $" + (task.budget ?? 0))
        .appendTo(details);

    details.appendTo(card);

    // Add the completed card to the task list
    $(".list").append(card);
}


// 4. INITIALIZE THE APPLICATION
function init() {

    console.log("Task Manager is ready!");

    // Connect the Save Task button
    $("#btnSave").click(saveTask);

    // Load saved tasks when the page opens
    loadTask();
}


// Wait until the page is ready
$(document).ready(init);
