
var removers = document.getElementsByClassName('remover');
for (var i = 0; i < removers.length; i++) {
    removers[i].addEventListener('click', function() {
        this.parentElement.remove();
    });
}

var concluires = document.getElementsByClassName('concluir');
for (var j = 0; j < concluires.length; j++) {
    concluires[j].addEventListener('click', function() {
        this.parentElement.style.textDecoration = 'line-through';
    });
}