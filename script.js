let taskList = document.getElementById("taskList");

window.onload = function(){

    loadTasks();
}

function addTask(){

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value;

    if(task === ""){

        alert("Please enter a task");

        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `

        <span onclick="toggleTask(this)">
            ${task}
        </span>

        <div>

            <button onclick="editTask(this)">
                Edit
            </button>

            <button onclick="deleteTask(this)">
                Delete
            </button>

        </div>
    `;

    taskList.appendChild(li);

    saveTasks();

    taskInput.value = "";
}

function deleteTask(button){

    button.parentElement.parentElement.remove();

    saveTasks();
}

function toggleTask(task){

    task.classList.toggle("completed");

    saveTasks();
}

function editTask(button){

    let taskText =
    button.parentElement.previousElementSibling;

    let newTask =
    prompt("Edit Task", taskText.innerText);

    if(newTask !== null){

        taskText.innerText = newTask;

        saveTasks();
    }
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        taskList.innerHTML
    );
}

function loadTasks(){

    let savedTasks =
    localStorage.getItem("tasks");

    if(savedTasks){

        taskList.innerHTML = savedTasks;
    }
}