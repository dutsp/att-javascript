const input = document.getElementById('itemInput');
const button = document.getElementById('addBtn');
const ul = document.getElementById('itemList');

button.addEventListener('click', () => {
    const value = input.value.trim();
    if (value) {
        const li = document.createElement('li');
        li.textContent = value;
        ul.appendChild(li);
        input.value = '';
    }
});