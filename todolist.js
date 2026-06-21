const todoInput = document.getElementById("todo-input")
const todoBtn = document.getElementById("add-btn")
const todoList = document.getElementById("todo-list")

let tasks = []

function renderTasks(){
    todoList.innerHTML = '';

    for(let i = 0; i < tasks.length; i++){
        let currentTask = tasks[i];

        const li = document.createElement('li');

        if(currentTask.completed === true){
            li.className = "flex justify-between items-center p-4 bg-green-200 rounded-2xl border-4 border-black opacity-80";
            li.innerHTML = '<span class="flex-1 mr-2 cursor-pointer line-through text-gray-500 font-bold" onclick="toggleTask(' + i + ')">✔ ' + currentTask.text + '</span><button class="bg-red-400 border-2 border-black rounded-lg px-2 py-0.5 text-sm font-black" onclick="deleteTask(' + i + ')">Delete? ❌</button>';
        }else{
            li.className = "flex justify-between items-center p-4 bg-pink-200 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-lg text-black";
            li.innerHTML = '<span class="flex-1 mr-2 cursor-pointer" onclick="toggleTask(' + i + ')">📌 ' + currentTask.text + '</span><button class="bg-red-400 border-2 border-black rounded-lg px-2 py-0.5 text-sm font-black" onclick="deleteTask(' + i + ')">Delete? ❌</button>';
        }
        todoList.appendChild(li);
    }
}
todoBtn.addEventListener("click", function(){
    if (todoInput.value === ""){
        alert("Please enter a task before adding.");
        return;
    }
    tasks.push({
        text: todoInput.value,
        completed: false

    })
    todoInput.value = "";
    renderTasks();

})
function toggleTask(index){
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}
function deleteTask(index){
    tasks.splice(index, 1);
    renderTasks();
}
todoInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        todoBtn.click();
    }
})
