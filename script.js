const latidoSom = new Audio('https://www.myinstants.com/media/sounds/dog-bark.mp3');

window.onload = loadTasks;

function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    ev.target.classList.add('dragging');
}

function dragEnter(ev) {
    ev.preventDefault();
    const col = ev.target.closest('.column');
    if (col) col.classList.add('drag-over');
}

function dragLeave(ev) {
    const col = ev.target.closest('.column');
    if (col) col.classList.remove('drag-over');
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const card = document.getElementById(data);
    let target = ev.target;

    const col = target.closest('.column');
    if (col) col.classList.remove('drag-over');

    if (target.classList.contains('card') || target.parentElement.classList.contains('card')) {
        target = target.closest('.task-list');
    } else if (target.classList.contains('column')) {
        target = target.querySelector('.task-list');
    }

    if (target && target.classList.contains('task-list')) {
        target.appendChild(card);
        if (target.id === 'done') {
            celebrate();
        }
        saveTasks();
    }
    card.classList.remove('dragging');
}

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (text) {
        createCard(text, 'todo', 'task-' + Date.now());
        input.value = "";
        saveTasks();
    }
}

function createCard(text, colId, id) {
    const card = document.createElement('div');
    card.className = 'card';
    card.draggable = true;
    card.id = id;
    card.innerHTML = `<span>${text}</span><button class="delete-btn" onclick="deleteTask('${id}')">×</button>`;
    card.ondragstart = drag;
    document.getElementById(colId).appendChild(card);
}

function deleteTask(id) {
    document.getElementById(id).remove();
    saveTasks();
}

function celebrate() {
    latidoSom.play();
    const end = Date.now() + (2 * 1000);
    const colors = ['#e3a64b', '#ffffff', '#4a3427'];

    (function frame() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: colors });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: colors });
        if (Date.now() < end) requestAnimationFrame(frame);
    }());
}

function saveTasks() {
    const cols = ['todo', 'doing', 'done'];
    const data = {};
    cols.forEach(c => {
        data[c] = Array.from(document.querySelectorAll(`#${c} .card span`)).map(s => s.innerText);
    });
    localStorage.setItem('numquidito-tasks', JSON.stringify(data));
}

function loadTasks() {
    const saved = localStorage.getItem('numquidito-tasks');
    if (saved) {
        const data = JSON.parse(saved);
        Object.keys(data).forEach(c => data[c].forEach(t => createCard(t, c, 'task-' + Math.random())));
    }
}

document.getElementById('taskInput').addEventListener('keypress', (e) => { if(e.key === 'Enter') addTask(); });