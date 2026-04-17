function addTask() {
    

    let task = document.getElementById("task").value;
    let desc = document.getElementById("desc").value;
    let date = document.getElementById("date").value;

    if (task === "" || desc === "" || date === "") {
        alert("Please fill all fields!");
        return;
    }

    let today = new Date().toISOString().slice(0, 10);

    if (date <= today) {
        alert("Select future date only!");
        return;
    }

    let id = "task" + Date.now();

    let value = "Task: " + task +
        "\nDescription: " + desc +
        "\nDue Date: " + date;

    localStorage.setItem(id, value);

    showTask();

    document.getElementById("task").value = "";
    document.getElementById("desc").value = "";
    document.getElementById("date").value = "";
}


function showTask() {
    let taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    let keys = [];

    for (let i = 0; i < localStorage.length; i++) {
        keys.push(localStorage.key(i));
    }

    
    keys.sort(function (a, b) {
        let valA = localStorage.getItem(a);
        let valB = localStorage.getItem(b);

        return valA > valB ? 1 : -1;
    });

    for (let i = 0; i < keys.length; i++) {

        let key = keys[i];
        let value = localStorage.getItem(key);

        let newTask = document.createElement("div");
        newTask.className = "task-item";

        let container = document.createElement("div");
        container.innerText = value;

        
        let editBtn = document.createElement("button");
        editBtn.innerText = "EDIT";
        editBtn.className = "edit-btn";

        editBtn.onclick = function () {

            let input = document.createElement("textarea");
            input.value = value;

            container.replaceWith(input);
            editBtn.innerText = "SAVE";
            
            editBtn.onclick = function () {
                localStorage.setItem(key, input.value);
                showTask();
            };
        };

        
        let deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerText = "DELETE";
    

        deleteBtn.onclick = function () {
            localStorage.removeItem(key);
            newTask.remove();
        };

        newTask.appendChild(container);
        newTask.appendChild(editBtn);
        newTask.appendChild(deleteBtn);

        taskList.appendChild(newTask);
    }
}

window.onload = showTask;
