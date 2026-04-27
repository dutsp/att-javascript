const paragrafo = document.getElementById('paragrafo');
const color = document.getElementById('color');
const fundo = document.getElementById('fundo');
const darkwhite = document.getElementById('darkwhite');

let isDark = false;

color.addEventListener('click', () => {
    paragrafo.style.color = 'red';
});

fundo.addEventListener('click', () => {
    document.body.style.backgroundColor = 'lightblue';
});

darkwhite.addEventListener('click', () => {
    if (isDark) {
        document.body.style.backgroundColor = 'white';
        paragrafo.style.color = 'black';
    } else {
        document.body.style.backgroundColor = 'black';
        paragrafo.style.color = 'white';
    }
    isDark = !isDark;
});