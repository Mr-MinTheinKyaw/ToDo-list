//Form Submit Event
// အလုပ်လုပ်ပုံအဆင့်ဆင့်
// User က task text ရိုက်ထည့်ပြီး ADD ကိုနှိပ်

// Form submit event က task text ကိုယူပြီး addTask() function ကိုခေါ်

// addTask() function က task အသစ်အတွက် HTML element များဖန်တီး

// Task ကို list ထဲထည့်ပြီး local storage ကို update လုပ်

// User က task ကို click လုပ်ပါက completed အဖြစ်မှတ် (သို့) ပြန်ဖြုတ်

// User က delete button ကိုနှိပ်ပါက task ကိုဖျက်ပြီး local storage ကို update လုပ်

// Page ပြန်ဖွင့်တိုင်း local storage မှ task များကိုပြန်ဖွင့်

// ရည်ရွယ်ချက်
// ဤ To Do List application ၏ အဓိကရည်ရွယ်ချက်မှာ:

// User များအား daily tasks များကိုစီမံခန့်ခွဲနိုင်ရန်

// Simple ဖြစ်ပြီး အသုံးပြုရလွယ်ကူသော interface

// Browser ပိတ်လိုက်ဖွင့်လိုက်လုပ်သည့်တိုင် tasks များမပျောက်စေရန် local storage အသုံးပြုထား

// Task များကို completed အဖြစ်မှတ်နိုင်ခြင်း၊ ဖျက်နိုင်ခြင်းစသော basic functionality များပါဝင်
//////////////////////////////////////////////

document.getElementById('todo-form').addEventListener('submit',function(e){
    e.preventDefault();
    const input = document.getElementById('todo-input');
    const taskText = input.value.trim();

    if(taskText){
        addTask(taskText);
        input.value = '';
    }
});

//Task ထည့်သွင်းခြင်း

function addTask(text){
    const li = document.createElement('li');
    li.className = 'todo-item';

    const taskSpan = document.createElement('span');
    taskSpan.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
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

//Task များသိမ်းဆည်းခြင်း

function saveTask(){
    const tasks = [];
    document.querySelectorAll('#todo-list .todo-item span').forEach(task => {
        tasks.push({
            text : task.textContent,
            completed: task.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}


//Task များပြန်လည်ဖွင့်ခြင်း

function loadTasks(){
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    savedTasks.forEach(task =>{
        addTask(task.text);
        if (task.completed){
            const lastItem = document.querySelector('#todo-list li:last-child span');
            lastItem.classList.add('completed');
        }
    });
}

window.addEventListener('DOMContentLoaded', loadTasks);
