const button = document.getElementById('myButton');
const titulo = document.getElementById('titulo');
let isFlash = false;
button.addEventListener('click', function() {
    if (isFlash) {
        titulo.textContent = 'Título';
    } else {
        titulo.textContent = 'flash';
    }
    isFlash = !isFlash;
});