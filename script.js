let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderAll();

/* Navigation */
function openPage(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");

  document.querySelectorAll(".menu li").forEach(n=>n.classList.remove("active"));
  document.getElementById("nav-"+page).classList.add("active");

  renderAll();
}

/* Add */
function addTask(){
  let title = taskTitle.value.trim();
  let desc  = taskDescription.value.trim();
  let category = taskCategory.value;

  if(!title) return alert("Task title is required!");

  tasks.push({title, desc, category, completed:false});
  save();
  taskTitle.value=""; taskDescription.value="";
  openPage("viewTask");
}

/* View */
function renderTasks(){
  let out="";
  tasks.forEach((t,i)=>{
    if(!t.completed){
      out+=`
      <tr>
        <td>${t.title}</td>
        <td>${t.desc || "-"}</td>
        <td>${t.category}</td>
        <td>
          <button onclick="editTask(${i})">✏</button>
          <button onclick="deleteTask(${i})">🗑</button>
          <button onclick="completeTask(${i})">✔</button>
        </td>
      </tr>`;
    }
  });
  taskList.innerHTML = out || "<tr><td colspan='4'>No tasks found</td></tr>";
}

/* Completed */
function renderCompleted(){
  let out="";
  tasks.forEach((t,i)=>{
    if(t.completed){
      out+=`
      <tr>
        <td>${t.title}</td>
        <td>${t.category}</td>
        <td><button onclick="deleteTask(${i})">🗑</button></td>
      </tr>`;
    }
  });
  completedList.innerHTML = out || "<tr><td colspan='3'>No completed tasks</td></tr>";
}

/* Stats → BIG BOX */
function renderStats(){
  totalTasks.innerText     = tasks.length;
  completedTasks.innerText = tasks.filter(t=>t.completed).length;
  pendingTasks.innerText   = tasks.filter(t=>!t.completed).length;
}

/* Search */
function searchTask(val){
  document.querySelectorAll("#taskList tr").forEach(r=>{
    r.style.display = r.innerText.toLowerCase().includes(val.toLowerCase())?"":"none";
  });
}

/* CRUD */
function editTask(i){
  let nt = prompt("Edit title", tasks[i].title);
  if(nt){ tasks[i].title = nt; save(); }
}

function deleteTask(i){
  if(confirm("Delete this task?")){ tasks.splice(i,1); save(); }
}

function completeTask(i){
  tasks[i].completed = true;
  save();
}

/* Save + Render */
function save(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderAll();
}

function renderAll(){
  renderStats();
  renderTasks();
  renderCompleted();
}
