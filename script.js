document.getElementById('todo-form').addEventListener('submit',function(e){
    e.preventDefault();
    const input = document.getElementById('todo-input');
    const taskText = input.value.trim();

    if (taskText){
        addTask(taskText);
        input.value ='';
    }
});

function addTask(text){
    const li = document.createElement('li');
    li.className = 'todo-item';

    const taskSpan = document.createElement('span');
    taskSpan.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener('click',()=>{
        li.remove();
        saveTask();
    });

    taskSpan.addEventListener('click',()=>{
        taskSpan.classList.toggle('completed');
        saveTask();
    });

    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);
    document.getElementById('todo-list').appendChild(li);

    saveTask();
}

function saveTask(){
    const tasks = [];
    document.querySelectorAll('#todo-list .todo-item span').forEach(task=>{
        tasks.push({
            text: task.textContent,
            completed: task.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks(){
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(task =>{
        addTask(task.text);
        if (task.completed){
            const lastItem = document.querySelector('#todo-list li:list-child span');

            lastItem.classList.add('completed');
        }
    });
}

window.addEventListener('DOMContentLoaded', loadtasks)