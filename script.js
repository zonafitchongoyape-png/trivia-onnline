let currentQuestion = 0;
let score = 0;
let questions = [];
let selectedAnswer = null;

const questionData = [
    {
        question: "¿Cuál es la capital de Francia?",
        options: ["Londres", "París", "Roma", "Madrid"],
        correct: 1
    },
    {
        question: "¿En qué año llegó el hombre a la Luna?",
        options: ["1965", "1969", "1971", "1973"],
        correct: 1
    },
    {
        question: "¿Cuál es el océano más grande del mundo?",
        options: ["Atlántico", "Índico", "Ártico", "Pacífico"],
        correct: 3
    },
    {
        question: "¿Quién escribió 'Cien años de soledad'?",
        options: ["Mario Vargas Llosa", "Gabriel García Márquez", "Julio Cortázar", "Carlos Fuentes"],
        correct: 1
    },
    {
        question: "¿Cuál es el planeta más cercano al Sol?",
        options: ["Venus", "Mercurio", "Tierra", "Marte"],
        correct: 1
    },
    {
        question: "¿En qué continente se encuentra Egipto?",
        options: ["Asia", "Europa", "África", "América"],
        correct: 2
    },
    {
        question: "¿Cuál es el elemento químico más abundante en la atmósfera?",
        options: ["Oxígeno", "Nitrógeno", "Carbono", "Hidrógeno"],
        correct: 1
    },
    {
        question: "¿Quién pintó 'La Mona Lisa'?",
        options: ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Miguel Ángel"],
        correct: 2
    },
    {
        question: "¿Cuál es el río más largo del mundo?",
        options: ["Amazonas", "Nilo", "Yangtsé", "Misisipi"],
        correct: 0
    },
    {
        question: "¿En qué año se fundó Google?",
        options: ["1996", "1998", "2000", "2002"],
        correct: 1
    }
];

function startGame() {
    document.getElementById('game-start').classList.add('hidden');
    document.getElementById('game-area').classList.remove('hidden');
    questions = [...questionData];
    shuffleArray(questions);
    currentQuestion = 0;
    score = 0;
    updateScore();
    loadQuestion();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        showResults();
        return;
    }

    const question = questions[currentQuestion];
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectAnswer(index, optionDiv);
        optionsContainer.appendChild(optionDiv);
    });

    selectedAnswer = null;
    document.getElementById('next-btn').style.display = 'none';
    updateProgress();
}

function selectAnswer(answerIndex, optionElement) {
    if (selectedAnswer !== null) return;

    selectedAnswer = answerIndex;
    const question = questions[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    options.forEach((option, index) => {
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === answerIndex && answerIndex !== question.correct) {
            option.classList.add('incorrect');
        } else {
            option.style.opacity = '0.5';
        }
        option.onclick = null;
    });

    if (answerIndex === question.correct) {
        score++;
        updateScore();
        document.querySelector('.container').classList.add('pulse');
        setTimeout(() => {
            document.querySelector('.container').classList.remove('pulse');
        }, 500);
    }

    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function updateScore() {
    document.getElementById('score').textContent = score;
    document.getElementById('question-number').textContent = currentQuestion + 1;
    document.getElementById('total-questions').textContent = questions.length;
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';
}

function showResults() {
    document.getElementById('game-area').classList.add('hidden');
    document.getElementById('results').classList.remove('hidden');
    
    document.getElementById('final-score').textContent = score;
    document.getElementById('final-total').textContent = questions.length;
    
    const percentage = (score / questions.length) * 100;
    let message = '';
    
    if (percentage >= 90) {
        message = '🏆 ¡Excelente! Eres un verdadero genio.';
    } else if (percentage >= 70) {
        message = '🎉 ¡Muy bien! Tienes buenos conocimientos.';
    } else if (percentage >= 50) {
        message = '👍 No está mal, pero puedes mejorar.';
    } else {
        message = '📚 Necesitas estudiar un poco más.';
    }
    
    document.getElementById('result-message').textContent = message;
}

function restartGame() {
    document.getElementById('results').classList.add('hidden');
    document.getElementById('game-start').classList.remove('hidden');
}

// Inicializar el juego
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('total-questions').textContent = questionData.length;
});