const taskInput = document.querySelector('#newtask input');
const taskSection = document.querySelector('.tasks');
const addButton = document.querySelector('#push');

// Add task on button click
addButton.addEventListener('click', createTask);

// Add task on Enter key
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        createTask();
    }
});

function createTask() {
    if (taskInput.value.trim() === "") {
        alert("The task field is blank. Enter a task name.");
        return;
    }

    taskSection.innerHTML += `
        <div class="task">
            <div class="task-left">
                <input type="checkbox">
                <span>${taskInput.value}</span>
            </div>
            <div class="delete">
                <i class="uil uil-trash"></i>
            </div>
        </div>
    `;

    taskInput.value = "";
}

// Handle delete + checkbox using event delegation
taskSection.addEventListener('click', function(e) {

    // Delete task
    if (e.target.closest('.delete')) {
        e.target.closest('.task').remove();
    }

    // Check/uncheck task
    if (e.target.type === 'checkbox') {
        const text = e.target.nextElementSibling;
        text.classList.toggle('checked');
    }
});