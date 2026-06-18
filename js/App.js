const body = document.querySelector("#body")
const h1 = document.querySelector("#h1")
const taskInput = document.querySelector("#input")
const btn = document.querySelector("#btn")
const tasklist = document.querySelector("#ul")
let tasks = [];
const savedtasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks = savedtasks;
tasks.forEach((tasks)=>{
    createTask(tasks);
})

function createTask(tasktext){
    const li = document.createElement("li")
    li.textContent=tasktext;

    const deletBtn = document.createElement("button");
    deletBtn.textContent="Delet";
    li.appendChild(deletBtn);

     deletBtn.addEventListener("click",()=>{
        li.remove();
        taskInput.value="";
        taskInput.focus();
        tasks=tasks.filter((task)=>{
            return task !== tasktext;
        });
        localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
    })

     li.addEventListener("click",()=>{
        li.classList.toggle("line-through"); 
        li.classList.toggle("opacity-50");
        }
    )

    li.className =
    "flex justify-between items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 shadow cursor-pointer";
    
    deletBtn.className =
    "bg-red-500 text-white text-sm px-3 py-1 rounded-lg hover:bg-red-600 cursor-pointer";

    tasklist.appendChild(li)
}
btn.addEventListener("click",()=> {
    const tasktext = taskInput.value ;
     if(tasktext.trim() ===""){
    return;}  
    createTask(tasktext);

    tasks.push(tasktext);
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

})
