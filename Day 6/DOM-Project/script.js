const taskInput =
document.querySelector("#taskInput");

const addBtn =
document.querySelector("#addBtn");

const taskList =
document.querySelector("#taskList");


// ======================================
// Add New Task
// ======================================

function addTask(){

    const taskValue =
    taskInput.value.trim();

    if(taskValue === ""){

        alert("Please enter a task");

        return;
    }

    const li =
    document.createElement("li");

    li.innerHTML = `
        <span class="task-text">
            ${taskValue}
        </span>

        <button class="delete">
            Delete
        </button>
    `;

    taskList.appendChild(li);

    taskInput.value = "";

}


// ======================================
// Add Button Event
// ======================================

addBtn.addEventListener(

    "click",

    addTask

);


// ======================================
// Enter Key Support
// ======================================

taskInput.addEventListener(

    "keypress",

    (event) => {

        if(event.key === "Enter"){

            addTask();

        }

    }

);


// ======================================
// Event Delegation
// ======================================

taskList.addEventListener(

    "click",

    (event) => {

        // Delete Task

        if(

            event.target.classList.contains(

                "delete"

            )

        ){

            event.target
                .closest("li")
                .remove();

        }

        // Complete Task

        if(

            event.target.classList.contains(

                "task-text"

            )

        ){

            event.target.classList.toggle(

                "completed"

            );

        }

    }

);