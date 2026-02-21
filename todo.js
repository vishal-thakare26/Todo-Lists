const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const itemsLeft = document.getElementById('itemsLeft');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');

// 1. SAVE TO LOCALSTORAGE
const saveTodos = () => {
    const todos = [];
    document.querySelectorAll('.todo-item').forEach(li => {
        todos.push({
            text: li.querySelector('.todo-text').innerText,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('myTodoList', JSON.stringify(todos));
};

const updateCounter = () => {
    const count = todoList.querySelectorAll('.todo-item:not(.completed)').length;
    itemsLeft.innerText = `${count} item${count !== 1 ? 's' : ''} left`;
};

// 2. CREATE ELEMENT FUNCTION
const createTodoElement = (text, isCompleted = false) => {
    const li = document.createElement('li');
    li.className = `todo-item ${isCompleted ? 'completed' : ''}`;
    
    li.innerHTML = `
        <input type="checkbox" class="todo-checkbox" ${isCompleted ? 'checked' : ''}>
        <span class="todo-text">${text}</span>
        <button class="delete-btn">×</button>
    `;

    li.querySelector('.todo-checkbox').addEventListener('change', (e) => {
        li.classList.toggle('completed');
        updateCounter();
        saveTodos(); // Save change
    });

    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        updateCounter();
        saveTodos(); // Save change
    });

    todoList.appendChild(li);
};

// 3. LOAD FROM LOCALSTORAGE
const loadTodos = () => {
    const savedData = localStorage.getItem('myTodoList');
    if (savedData) {
        const todos = JSON.parse(savedData);
        todos.forEach(todo => createTodoElement(todo.text, todo.completed));
        updateCounter();
    }
};

// Event Listeners
addTodoBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text !== "") {
        createTodoElement(text);
        todoInput.value = "";
        updateCounter();
        saveTodos();
    }
});

clearCompletedBtn.addEventListener('click', () => {
    document.querySelectorAll('.todo-item.completed').forEach(item => item.remove());
    updateCounter();
    saveTodos();
});

// Run on startup
loadTodos();