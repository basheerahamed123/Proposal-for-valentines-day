// ===================================
// Love Trivia Game Logic
// ===================================

// Particle System (reused)
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 30;

        this.resize();
        this.init();
        this.animate();

        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 15 + 8,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1,
                opacity: Math.random() * 0.3 + 0.1
            });
        }
    }

    drawHeart(x, y, size) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.scale(size / 20, size / 20);
        this.ctx.beginPath();
        this.ctx.moveTo(0, 0);
        this.ctx.bezierCurveTo(-10, -10, -20, 0, -10, 15);
        this.ctx.bezierCurveTo(-10, 20, 0, 25, 0, 30);
        this.ctx.bezierCurveTo(0, 25, 10, 20, 10, 15);
        this.ctx.bezierCurveTo(20, 0, 10, -10, 0, 0);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < -50) particle.x = this.canvas.width + 50;
            if (particle.x > this.canvas.width + 50) particle.x = -50;
            if (particle.y < -50) particle.y = this.canvas.height + 50;
            if (particle.y > this.canvas.height + 50) particle.y = -50;

            this.ctx.fillStyle = `rgba(255, 27, 107, ${particle.opacity})`;
            this.drawHeart(particle.x, particle.y, particle.size);
        });

        requestAnimationFrame(() => this.animate());
    }
}

new ParticleSystem();

// ===================================
// Trivia Quiz
// ===================================

const questions = [
    {
        question: "What is the most popular day to get engaged?",
        answers: ["Valentine's Day", "New Year's Eve", "Christmas Eve", "Anniversary"],
        correct: 0
    },
    {
        question: "Which flower is most associated with love?",
        answers: ["Tulip", "Daisy", "Rose", "Lily"],
        correct: 2
    },
    {
        question: "What does XOXO stand for?",
        answers: ["Hugs and Kisses", "Love Forever", "Sweet Dreams", "True Love"],
        correct: 0
    },
    {
        question: "In Roman mythology, who is the god of love?",
        answers: ["Mars", "Apollo", "Cupid", "Jupiter"],
        correct: 2
    },
    {
        question: "What percentage of pet owners give Valentine's gifts to their pets?",
        answers: ["10%", "27%", "45%", "60%"],
        correct: 1
    },
    {
        question: "Which country celebrates 'White Day' one month after Valentine's Day?",
        answers: ["France", "Italy", "Japan", "Brazil"],
        correct: 2
    },
    {
        question: "What is the traditional gift for a 1st wedding anniversary?",
        answers: ["Paper", "Cotton", "Wood", "Iron"],
        correct: 0
    },
    {
        question: "Which Shakespeare play features the famous balcony scene?",
        answers: ["Hamlet", "Romeo and Juliet", "Macbeth", "Othello"],
        correct: 1
    },
    {
        question: "What does a red rose symbolize?",
        answers: ["Friendship", "Gratitude", "Passion and Love", "Sympathy"],
        correct: 2
    },
    {
        question: "In which city is the famous 'Love Lock Bridge' located?",
        answers: ["Venice", "Paris", "Prague", "Amsterdam"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        showResults();
        return;
    }

    const q = questions[currentQuestion];
    document.getElementById('question').textContent = q.question;
    document.getElementById('question-number').textContent = `${currentQuestion + 1}/${questions.length}`;

    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';

    q.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => selectAnswer(index);
        answersContainer.appendChild(button);
    });

    answered = false;
}

function selectAnswer(index) {
    if (answered) return;
    answered = true;

    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll('.answer-btn');

    if (index === q.correct) {
        buttons[index].classList.add('correct');
        score++;
        document.getElementById('score').textContent = score;
    } else {
        buttons[index].classList.add('incorrect');
        buttons[q.correct].classList.add('correct');
    }

    buttons.forEach(btn => btn.disabled = true);

    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 1500);
}

function showResults() {
    document.getElementById('quiz-content').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('final-score').textContent = score;

    let message = '';
    if (score >= 9) {
        message = "Amazing! You're a true love expert! 💖";
    } else if (score >= 7) {
        message = "Great job! You know your romance! 💕";
    } else if (score >= 5) {
        message = "Not bad! You've got some love knowledge! 💗";
    } else {
        message = "Keep learning about love! Practice makes perfect! 💝";
    }

    document.getElementById('result-message').textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;

    document.getElementById('score').textContent = '0';
    document.getElementById('quiz-content').classList.remove('hidden');
    document.getElementById('result-screen').classList.add('hidden');

    loadQuestion();
}

// Start quiz
loadQuestion();
