// Select elements
const input = document.querySelector("input");
const addBtn = document.querySelector("button");
const box = document.querySelector(".box");

// Create a list container
const taskList = document.createElement("ul");
taskList.style.listStyle = "none";
taskList.style.padding = "0";
taskList.style.marginTop = "15px";
box.appendChild(taskList);

// Function to add a new task
function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create task item
    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.background = "#f4f4f4";
    li.style.marginBottom = "8px";
    li.style.padding = "10px 15px";
    li.style.borderRadius = "8px";

    // Add task text
    const span = document.createElement("span");
    span.textContent = taskText;
    span.style.cursor = "pointer";

    // Toggle completed (strike-through)
    span.addEventListener("click", () => {
        if (span.style.textDecoration === "line-through") {
            span.style.textDecoration = "none";
            span.style.color = "#333";
        } else {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        }
    });

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.className = "delete-btn";
    delBtn.style.border = "none";
    delBtn.style.background = "transparent";
    delBtn.style.cursor = "pointer";
    delBtn.style.fontSize = "16px";

    delBtn.addEventListener("click", () => {
        li.remove();
    });

    // Append elements
    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);

    // Clear input
    input.value = "";
}

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});
