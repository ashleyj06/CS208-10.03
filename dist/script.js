window.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded(){
    document.getElementById("add-btn").addEventListener("click", addBtnClick);

    document.getElementById("task-input").addEventListener("keyup", function(event){
        if(event.key == "Enter"){
            addBtnClick();
        }
    });

    const buttons = document.querySelectorAll(".done-btn");

    for(let i = 0; i < buttons.length; i++){
        buttons[i].addEventListener("click", removeTask);
    }
}

function addBtnClick(){
    const textbox = document.getElementById("task-input");

    const newTask = textbox.value;

    if(newTask.trim() == ""){
        return;
    }
    addTask(newTask);

    textbox.value= "";
    textbox.focus();
}

function addTask(taskText){
    const li = document.createElement("li");
    
    li.innerHTML= '<span class="task-text">'+ taskText + '</span>' + '<button class="done-btn">&times;</button>';
    
    const ol = document.querySelector("#task-list");

    ol.appendChild(li);

    const buttons = document.querySelectorAll(".done-btn");
    const lastButton = buttons[buttons.length - 1];

    lastButton.addEventListener("click", removeTask);
}
function removeTask(event){
    const li = event.target.parentNode;
    const ol = li.parentNode;
    ol.removeChild(li);
}