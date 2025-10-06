const levels = [
    { name: "Capsune", fruit: "🍓", good: 3, bad: 1 },
    { name: "Banane", fruit: "🍌", good: 3, bad: 1 },
    { name: "Mere", fruit: "🍏", good: 3, bad: 1 },
    { name: "Portocale", fruit: "🍊", good: 3, bad: 1 },
    // Prajituri
    { name: "Tort", fruit: "🍰", good: 3, bad: 1 },
    { name: "Brioșă", fruit: "🧁", good: 3, bad: 1 },
    { name: "Gogoasă", fruit: "�", good: 3, bad: 1 },
    { name: "Plăcintă", fruit: "🥧", good: 3, bad: 1 },
    // Legume
    { name: "Morcov", fruit: "🥕", good: 3, bad: 1 },
    { name: "Broccoli", fruit: "🥦", good: 3, bad: 1 },
    { name: "Porumb", fruit: "🌽", good: 3, bad: 1 },
    { name: "Ardei", fruit: "🫑", good: 3, bad: 1 },
    { name: "Roșie", fruit: "🍅", good: 3, bad: 1 },
    { name: "Vinete", fruit: "🍆", good: 3, bad: 1 }
];

let currentLevel = 0;
let friends = ["Ana", "Bogdan", "Carmen", "Darius"];
let selected = [];

const levelEl = document.getElementById('level');
const fruitsEl = document.getElementById('fruits');
const friendsEl = document.getElementById('friends');
const messageEl = document.getElementById('message');
const nextLevelBtn = document.getElementById('nextLevel');

function startLevel() {
    selected = [];
    levelEl.textContent = `Nivelul ${currentLevel + 1}: ${levels[currentLevel].name}`;
    messageEl.textContent = '';
    nextLevelBtn.style.display = 'none';
    renderFriends();
    renderFruits();
}

function renderFriends() {
    friendsEl.innerHTML = '<b>Prieteni:</b> ' + friends.map((f, i) => `<span>${f}${selected[i] !== undefined ? ' ✅' : ''}</span>`).join(', ');
}

function renderFruits() {
    fruitsEl.innerHTML = '';
    let fruitArr = Array(levels[currentLevel].good).fill('good').concat(Array(levels[currentLevel].bad).fill('bad'));
    fruitArr = shuffle(fruitArr);
    fruitArr.forEach((type, idx) => {
        const div = document.createElement('div');
        div.className = `fruit ${type}`;
        div.textContent = levels[currentLevel].fruit;
        div.onclick = () => selectFruit(idx, type);
        if (selected.includes(idx)) div.classList.add('selected');
        fruitsEl.appendChild(div);
    });
}

function selectFruit(idx, type) {
    if (selected.length >= friends.length) return;
    if (selected.includes(idx)) return;
    selected.push(idx);
    renderFruits();
    renderFriends();
    if (selected.length === friends.length) {
        checkResults();
    }
}

function checkResults() {
    let fruitArr = Array(levels[currentLevel].good).fill('good').concat(Array(levels[currentLevel].bad).fill('bad'));
    fruitArr = shuffle(fruitArr);
    let results = selected.map(i => fruitArr[i]);
    let badIdx = results.indexOf('bad');
    if (badIdx !== -1) {
        messageEl.textContent = `${friends[badIdx]} nu a prins un fruct bun și a fost sacrificat!`;
        friends.splice(badIdx, 1);
    } else {
        messageEl.textContent = 'Toți prietenii au prins fructe bune!';
    }
    nextLevelBtn.style.display = 'inline-block';
    if (friends.length === 0) {
        messageEl.textContent += ' Jocul s-a terminat!';
        nextLevelBtn.style.display = 'none';
    }
}

nextLevelBtn.onclick = () => {
    currentLevel++;
    if (currentLevel < levels.length && friends.length > 0) {
        startLevel();
    } else {
        messageEl.textContent = 'Ai terminat toate nivelele sau nu mai ai prieteni!';
        fruitsEl.innerHTML = '';
        friendsEl.innerHTML = '';
        nextLevelBtn.style.display = 'none';
    }
};

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

startLevel();
