// ===== VARIÁVEIS GLOBAIS =====
let currentGame = 'home';

// Dados do Jogo da Memória
const memoryEmojis = ['🍎', '🍌', '🍊', '🍇', '🍓', '🍒', '🍑', '🥝'];
let memoryCards = [];
let flippedCards = [];
let matchedCards = [];
let memoryAttempts = 0;

// Dados do Jogo de Anagramas
const anagramsData = [
    { word: 'JAVASCRIPT', hint: 'Linguagem de programação web' },
    { word: 'EDUCACAO', hint: 'Processo de aprendizado' },
    { word: 'COMPUTADOR', hint: 'Máquina eletrônica' },
    { word: 'INTERNET', hint: 'Rede global de computadores' },
    { word: 'PROGRAMACAO', hint: 'Arte de criar programas' }
];
let currentAnagramIndex = 0;
let currentAnagramLetters = [];

// Dados do Caça-Palavras
const wordSearchWords = ['JAVASCRIPT', 'PYTHON', 'JAVA', 'CSS', 'HTML', 'REACT', 'NODE', 'WEB'];
let wordSearchGrid = [];
let foundWords = [];

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    setupMenuButtons();
    initMemoryGame();
    initAnagramsGame();
});

// ===== MENU DE NAVEGAÇÃO =====
function setupMenuButtons() {
    const menuButtons = document.querySelectorAll('.menu-btn');
    menuButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const gameId = this.getAttribute('data-game');
            switchGame(gameId);
        });
    });
}

function switchGame(gameId) {
    currentGame = gameId;
    
    // Esconde todas as seções
    const sections = document.querySelectorAll('.game-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Mostra a seção selecionada
    const selectedSection = document.getElementById(gameId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
    
    // Atualiza o menu
    const menuButtons = document.querySelectorAll('.menu-btn');
    menuButtons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-game="${gameId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Inicializa o jogo se necessário
    if (gameId === 'memory') {
        initMemoryGame();
    } else if (gameId === 'anagrams') {
        loadAnagram();
    } else if (gameId === 'word-search') {
        initWordSearch();
    }
}

// ===== JOGO DA MEMÓRIA =====
function initMemoryGame() {
    memoryCards = [...memoryEmojis, ...memoryEmojis].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedCards = [];
    memoryAttempts = 0;
    
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    
    memoryCards.forEach((emoji, index) => {
        const card = document.createElement('button');
        card.className = 'memory-card';
        card.textContent = '?';
        card.addEventListener('click', () => flipMemoryCard(index, card));
        grid.appendChild(card);
    });
    
    updateMemoryStats();
}

function flipMemoryCard(index, cardElement) {
    if (flippedCards.length >= 2 || flippedCards.includes(index) || matchedCards.includes(index)) {
        return;
    }
    
    flippedCards.push(index);
    cardElement.textContent = memoryCards[index];
    cardElement.classList.add('flipped');
    
    if (flippedCards.length === 2) {
        memoryAttempts++;
        checkMemoryMatch();
    }
}

function checkMemoryMatch() {
    const [first, second] = flippedCards;
    
    if (memoryCards[first] === memoryCards[second]) {
        matchedCards.push(first, second);
        flippedCards = [];
        
        if (matchedCards.length === memoryCards.length) {
            setTimeout(() => alert('🎉 Parabéns! Você venceu!'), 500);
        }
    } else {
        setTimeout(() => {
            const cards = document.querySelectorAll('.memory-card');
            cards[first].textContent = '?';
            cards[first].classList.remove('flipped');
            cards[second].textContent = '?';
            cards[second].classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
    
    updateMemoryStats();
}

function updateMemoryStats() {
    document.getElementById('memoryAttempts').textContent = memoryAttempts;
    document.getElementById('memoryMatches').textContent = matchedCards.length / 2;
}

function resetMemory() {
    initMemoryGame();
}

// ===== JOGO DE ANAGRAMAS =====
function initAnagramsGame() {
    currentAnagramIndex = 0;
    loadAnagram();
}

function loadAnagram() {
    if (currentAnagramIndex >= anagramsData.length) {
        currentAnagramIndex = 0;
    }
    
    const data = anagramsData[currentAnagramIndex];
    document.getElementById('anagramHint').textContent = data.hint;
    document.getElementById('anagramFeedback').innerHTML = '';
    
    currentAnagramLetters = data.word.split('').sort(() => Math.random() - 0.5);
    renderAnagramLetters();
    renderAnagramAnswer();
}

function renderAnagramLetters() {
    const container = document.getElementById('anagramLetters');
    container.innerHTML = '';
    
    currentAnagramLetters.forEach((letter, index) => {
        if (letter !== '') {
            const btn = document.createElement('button');
            btn.className = 'letter-btn';
            btn.textContent = letter;
            btn.addEventListener('click', () => selectAnagramLetter(index));
            container.appendChild(btn);
        }
    });
}

function selectAnagramLetter(index) {
    const letter = currentAnagramLetters[index];
    currentAnagramLetters[index] = '';
    renderAnagramLetters();
    renderAnagramAnswer();
}

function renderAnagramAnswer() {
    const container = document.getElementById('anagramAnswer');
    container.innerHTML = '';
    
    const answer = currentAnagramLetters.filter(l => l !== '');
    const selected = anagramsData[currentAnagramIndex].word.split('').length - currentAnagramLetters.filter(l => l !== '').length;
    
    for (let i = 0; i < selected; i++) {
        const letter = anagramsData[currentAnagramIndex].word.split('')[i];
        if (letter && currentAnagramLetters.indexOf(letter) === -1) {
            const span = document.createElement('span');
            span.className = 'answer-letter';
            span.textContent = letter;
            span.addEventListener('click', () => removeAnagramLetter(i));
            container.appendChild(span);
        }
    }
}

function removeAnagramLetter(index) {
    const word = anagramsData[currentAnagramIndex].word;
    const letter = word[index];
    currentAnagramLetters.push(letter);
    currentAnagramLetters.sort();
    renderAnagramLetters();
    renderAnagramAnswer();
}

function resetAnagramLetters() {
    loadAnagram();
}

function submitAnagram() {
    const word = anagramsData[currentAnagramIndex].word;
    const selected = [];
    
    document.querySelectorAll('.answer-letter').forEach(el => {
        selected.push(el.textContent);
    });
    
    const answer = selected.join('');
    const feedback = document.getElementById('anagramFeedback');
    
    if (answer === word) {
        feedback.innerHTML = '<p class="feedback-success">✓ Correto! Parabéns!</p>';
        setTimeout(() => nextAnagram(), 2000);
    } else {
        feedback.innerHTML = '<p class="feedback-error">✗ Errado! Tente novamente!</p>';
    }
}

function nextAnagram() {
    currentAnagramIndex++;
    loadAnagram();
}

// ===== CAÇA-PALAVRAS =====
function initWordSearch() {
    generateWordSearchGrid();
    renderWordSearchGrid();
    renderWordList();
}

function generateWordSearchGrid() {
    const gridSize = 10;
    wordSearchGrid = [];
    foundWords = [];
    
    // Inicializa grid vazio
    for (let i = 0; i < gridSize; i++) {
        wordSearchGrid[i] = [];
        for (let j = 0; j < gridSize; j++) {
            wordSearchGrid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        }
    }
    
    // Coloca as palavras
    wordSearchWords.forEach(word => {
        let placed = false;
        while (!placed) {
            const direction = Math.floor(Math.random() * 3); // 0: horizontal, 1: vertical, 2: diagonal
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * (gridSize - word.length));
            
            if (direction === 0) { // Horizontal
                let canPlace = true;
                for (let i = 0; i < word.length; i++) {
                    if (wordSearchGrid[row][col + i] !== wordSearchGrid[row][col + i]) {
                        canPlace = false;
                        break;
                    }
                }
                if (canPlace) {
                    for (let i = 0; i < word.length; i++) {
                        wordSearchGrid[row][col + i] = word[i];
                    }
                    placed = true;
                }
            }
        }
    });
}

function renderWordSearchGrid() {
    const grid = document.getElementById('wordSearchGrid');
    grid.innerHTML = '';
    
    wordSearchGrid.forEach((row, rowIndex) => {
        row.forEach((letter, colIndex) => {
            const cell = document.createElement('div');
            cell.className = 'word-search-cell';
            cell.textContent = letter;
            cell.addEventListener('click', () => selectWordSearchCell(rowIndex, colIndex, cell));
            grid.appendChild(cell);
        });
    });
}

function selectWordSearchCell(row, col, cell) {
    cell.classList.toggle('selected');
}

function renderWordList() {
    const list = document.getElementById('wordList');
    list.innerHTML = '';
    
    wordSearchWords.forEach(word => {
        const item = document.createElement('span');
        item.className = 'word-item';
        item.textContent = word;
        list.appendChild(item);
    });
}

function resetWordSearch() {
    initWordSearch();
}

// ===== PALAVRAS CRUZADAS =====
function initCrossword() {
    // Implementação simplificada
    alert('Jogo de Palavras Cruzadas em desenvolvimento!');
}

function resetCrossword() {
    initCrossword();
}

// ===== FUNÇÕES AUXILIARES =====
function showMessage(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
}
