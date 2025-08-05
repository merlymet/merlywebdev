// Select elements
const input = document.querySelector(".text1");
const button = document.querySelector(".task-btn");

// Create a container for the task list
const taskList = document.createElement("ul");
document.body.appendChild(taskList);

// Add event listener to button
button.addEventListener("click", () => {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const listItem = document.createElement("li");
    listItem.textContent = taskText;

    // Create a delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.cursor = "pointer";

    // Delete task when button is clicked
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(listItem);
    });

    // Append delete button to the list item
    listItem.appendChild(deleteBtn);
    taskList.appendChild(listItem);

    // Clear input field
    input.value = "";
});
    