const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const errorMsg = document.getElementById('error-msg');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');
const pendingEmpty = document.getElementById('pending-empty');
const completedEmpty = document.getElementById('completed-empty');

// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem('oibsip_tasks')) || [];

function saveTasks() {
    localStorage.setItem('oibsip_tasks', JSON.stringify(tasks));
}

function getFormattedTime() {
    const now = new Date();
    return now.toLocaleDateString([], { month: 'short', day: 'numeric' }) + 
           ' at ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderTasks() {
    pendingList.innerHTML = '';
    completedList.innerHTML = '';

    let pendingTotal = 0;
    let completedTotal = 0;

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Task Text or Inline Edit Input
        const textContainer = document.createElement('div');
        if (task.isEditing) {
            const editInput = document.createElement('input');
            editInput.type = 'text';
            editInput.className = 'edit-input';
            editInput.value = task.text;
            editInput.id = `edit-${task.id}`;
            textContainer.appendChild(editInput);
        } else {
            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = task.text;
            textContainer.appendChild(span);
        }

        // Bottom Metadata & Buttons
        const metaDiv = document.createElement('div');
        metaDiv.className = 'task-meta';

        const timeSpan = document.createElement('span');
        timeSpan.className = 'timestamp';
        timeSpan.textContent = task.completed 
            ? `Completed: ${task.completedAt}` 
            : `Added: ${task.createdAt}`;

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'actions';

        // Complete / Undo Button
        const toggleBtn = document.createElement('button');
        toggleBtn.className = `btn ${task.completed ? 'undo-btn' : 'complete-btn'}`;
        toggleBtn.textContent = task.completed ? 'Undo' : 'Mark Complete';
        toggleBtn.onclick = () => toggleComplete(task.id);

        // Edit / Save Button
        const editBtn = document.createElement('button');
        if (task.isEditing) {
            editBtn.className = 'btn save-btn';
            editBtn.textContent = 'Save';
            editBtn.onclick = () => saveEdit(task.id);
        } else {
            editBtn.className = 'btn edit-btn';
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => startEdit(task.id);
        }

        // Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteTask(task.id);

        actionsDiv.appendChild(toggleBtn);
        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        metaDiv.appendChild(timeSpan);
        metaDiv.appendChild(actionsDiv);

        li.appendChild(textContainer);
        li.appendChild(metaDiv);

        if (task.completed) {
            completedList.appendChild(li);
            completedTotal++;
        } else {
            pendingList.appendChild(li);
            pendingTotal++;
        }
    });

    // Update Counters & Empty State Messages
    pendingCount.textContent = `${pendingTotal} pending`;
    completedCount.textContent = `${completedTotal} completed`;
    pendingEmpty.style.display = pendingTotal === 0 ? 'block' : 'none';
    completedEmpty.style.display = completedTotal === 0 ? 'block' : 'none';
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        errorMsg.textContent = 'Please enter a task before adding!';
        return;
    }
    errorMsg.textContent = '';

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: getFormattedTime(),
        completedAt: null,
        isEditing: false
    };

    tasks.unshift(newTask);
    taskInput.value = '';
    saveTasks();
    renderTasks();
}

function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            const isNowCompleted = !task.completed;
            return {
                ...task,
                completed: isNowCompleted,
                completedAt: isNowCompleted ? getFormattedTime() : null,
                isEditing: false
            };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

function startEdit(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, isEditing: true } : { ...task, isEditing: false }
    );
    renderTasks();
}

function saveEdit(id) {
    const editInput = document.getElementById(`edit-${id}`);
    const updatedText = editInput.value.trim();
    if (!updatedText) return;

    tasks = tasks.map(task => 
        task.id === id ? { ...task, text: updatedText, isEditing: false } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Event Listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// Initial Render
renderTasks();
