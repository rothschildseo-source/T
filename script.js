// Screens logic
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    if(screenId === 'learn-screen') {
        renderTable();
    }
}

// Learn Mode
function renderTable() {
    const dan = document.getElementById('dan-select').value;
    const container = document.getElementById('table-container');
    container.innerHTML = '';
    
    for(let i = 1; i <= 9; i++) {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `${dan} x ${i} = <br> <strong>${dan * i}</strong>`;
        
        // Add random light pastel background
        const hue = Math.floor(Math.random() * 360);
        card.style.backgroundColor = `hsl(${hue}, 80%, 90%)`;
        card.style.borderColor = `hsl(${hue}, 80%, 70%)`;
        
        container.appendChild(card);
    }
}

// Play Mode
let score = 0;
let combo = 0;
let currentAnswer = 0;

function startGame() {
    score = 0;
    combo = 0;
    updateScoreBoard();
    showScreen('play-screen');
    nextQuestion();
}

function nextQuestion() {
    const num1 = Math.floor(Math.random() * 8) + 2; // 2 ~ 9
    const num2 = Math.floor(Math.random() * 9) + 1; // 1 ~ 9
    currentAnswer = num1 * num2;
    
    document.getElementById('question').innerText = `${num1} x ${num2} = ?`;
    
    // Generate options
    let answers = [currentAnswer];
    while(answers.length < 4) {
        const wrongAnswer = (Math.floor(Math.random() * 8) + 2) * (Math.floor(Math.random() * 9) + 1);
        if(!answers.includes(wrongAnswer)) {
            answers.push(wrongAnswer);
        }
    }
    
    // Shuffle
    answers.sort(() => Math.random() - 0.5);
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    answers.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = ans;
        btn.onclick = () => checkAnswer(ans);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if(selected === currentAnswer) {
        // Correct
        score += 10 + (combo * 5);
        combo++;
        updateScoreBoard();
        
        // Effects
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        showFeedback('정답! 🎉', '#4caf50');
        setTimeout(nextQuestion, 1000);
    } else {
        // Wrong
        combo = 0;
        updateScoreBoard();
        
        const app = document.getElementById('app');
        app.classList.add('shake');
        setTimeout(() => app.classList.remove('shake'), 500);
        
        showFeedback('앗, 아까워요! 💦', '#f44336');
    }
}

function updateScoreBoard() {
    document.getElementById('score').innerText = score;
    const comboBoard = document.getElementById('combo-board');
    if(combo > 1) {
        comboBoard.style.display = 'block';
        document.getElementById('combo').innerText = combo;
    } else {
        comboBoard.style.display = 'none';
    }
}

function showFeedback(text, color) {
    const feedback = document.getElementById('feedback');
    feedback.innerText = text;
    feedback.style.color = color;
    
    // Position randomly near center
    const x = window.innerWidth / 2 + (Math.random() * 100 - 50);
    const y = window.innerHeight / 2 + (Math.random() * 100 - 50);
    feedback.style.left = `${x}px`;
    feedback.style.top = `${y}px`;
    
    feedback.classList.remove('hidden');
    
    // reset animation
    feedback.style.animation = 'none';
    feedback.offsetHeight; /* trigger reflow */
    feedback.style.animation = null; 
    
    setTimeout(() => {
        feedback.classList.add('hidden');
    }, 1000);
}

// Initial setup
renderTable();
