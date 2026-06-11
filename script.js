/* --- Destivor OS: Command Center Logic --- */

// 1. Target the elements in the DOM (Document Object Model)
const protocolForm = document.getElementById('protocol-form');
const emailInput = document.getElementById('agent-email');
const taskInput = document.getElementById('task-name');
const emailError = document.getElementById('email-error');
const taskError = document.getElementById('task-error');
const taskList = document.getElementById('task-list');

// 2. Listen for the form submission
protocolForm.addEventListener('submit', function(event) {
    // Stop the page from reloading when the form is submitted
    event.preventDefault();

    // Reset error messages on every new attempt
    emailError.textContent = "";
    taskError.textContent = "";

    // Grab the values the user typed in, and remove any extra spaces
    const emailValue = emailInput.value.trim();
    const taskValue = taskInput.value.trim();

    let isValid = true;

    // 3. VALIDATION: Check Email Format
    // This is a standard Regular Expression (Regex) to verify email structure
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailValue === "") {
        emailError.textContent = "[!] Subject ID is required.";
        isValid = false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = "[!] Invalid ID format. Use agent@domain.com";
        isValid = false;
    }

    // 4. VALIDATION: Check Task Input
    if (taskValue === "") {
        taskError.textContent = "[!] Protocol Directive cannot be empty.";
        isValid = false;
    }

    // 5. DOM MANIPULATION: If valid, create the new task
    if (isValid) {
        // Create a new list item (<li>)
        const newTaskItem = document.createElement('li');
        newTaskItem.className = 'task-item'; // Apply our CSS class

        // Create the text span
        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        // We add the email and the task together for a detailed log
        taskText.textContent = `[${emailValue}] : ${taskValue}`;

        // Create the delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'TERMINATE';

        // Add event listener to the delete button to remove this specific task
        deleteBtn.addEventListener('click', function() {
            newTaskItem.remove(); // Removes the element from the DOM
        });

        // Assemble the pieces: put the text and button inside the list item
        newTaskItem.appendChild(taskText);
        newTaskItem.appendChild(deleteBtn);

        // Inject the completed list item into the main task list (<ul>)
        taskList.appendChild(newTaskItem);

        // Clear the form fields for the next entry
        emailInput.value = "";
        taskInput.value = "";
    }
});

// 6. Make the hardcoded dummy task in our HTML deletable too
const initialDeleteBtn = document.querySelector('.delete-btn');
if (initialDeleteBtn) {
    initialDeleteBtn.addEventListener('click', function() {
        this.parentElement.remove();
    });
}