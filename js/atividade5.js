
var tasks = JSON.parse(localStorage.getItem('tasks')) || [];
var input = document.getElementById('taskInput');
var addBtn = document.getElementById('addBtn');
var ul = document.getElementById('taskList');

function render() {
    ul.innerHTML = '';
    for (var i = 0; i < tasks.length; i++) {
        var li = document.createElement('li');
        li.textContent = tasks[i].text;
        if (tasks[i].completed) {
            li.style.textDecoration = 'line-through';
        }
        var completeBtn = document.createElement('button');
        completeBtn.textContent = 'Concluir';
        completeBtn.addEventListener('click', (function(index) {
            return function() {
                tasks[index].completed = !tasks[index].completed;
                save();
                render();
            };
        })(i));
        var removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remover';
        removeBtn.addEventListener('click', (function(index) {
            return function() {
                tasks.splice(index, 1);
                save();
                render();
            };
        })(i));
        li.appendChild(completeBtn);
        li.appendChild(removeBtn);
        ul.appendChild(li);
    }
}

function save() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

addBtn.addEventListener('click', function() {
    var value = input.value.trim();
    if (value) {
        tasks.push({text: value, completed: false});
        save();
        render();
        input.value = '';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    render();
});
