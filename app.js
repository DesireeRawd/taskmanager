function saveTask()
{
    // 1.Get the values from the DOM
    const title = $("#txtTitle").val();
    const description = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();
}
    //2. Create an object using our class
    const taskToSave = new Task(title,description,color,date,status,budget);
function init()
{
    console.log("hello from the init!");
    hello();
}

window.onload = init; //Force that the html and css gets resolved before the js is executed
//execute the logic
