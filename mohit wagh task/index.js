let task = [];
let taskDescription = [];

function saveTask(){
    let taskInput = document.getElementById("task").value;
    let taskDescriptionInput = document.getElementById("task-description").value;
    task.push(taskInput);
    taskDescription.push(taskDescriptionInput);
    console.log(task);
    console.log(taskDescription);
    displayTask();
}

function displayTask(){
    let taskList = document.getElementById("task-list");
      taskList.innerHTML = ""; 

      for (let i = 0; i < task.length; i++) {
        taskList.innerHTML += `
          <div class="task-card">
            <p class="task"><strong>${task[i]}</strong></p>
            <p class="task-description">${taskDescription[i]}</p>
          </div>
        `;
      }
}