// ===================================
// Memory Match Game Logic
// ===================================

// Particle System (reused from main)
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
// Memory Game
// ===================================

const cardSymbols = ['💕', '💖', '💗', '💘', '💝', '💞', '💓', '🌹'];
let cards = [...cardSymbols, ...cardSymbols]; // Duplicate for pairs
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let startTime = null;
let timerInterval = null;

// Shuffle array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Initialize game
function initGame() {
    cards = shuffle([...cardSymbols, ...cardSymbols]);
    const grid = document.getElementById('game-grid');
    grid.innerHTML = '';

    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = index;
        card.dataset.symbol = symbol;

        card.innerHTML = `
            <div class="card-face card-back">❤️</div>
            <div class="card-face card-front">${symbol}</div>
        `;

        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

// Flip card
function flipCard() {
    if (flippedCards.length >= 2) return;
    if (this.classList.contains('flipped') || this.classList.contains('matched')) return;

    // Start timer on first move
    if (!startTime) {
        startTime = Date.now();
        timerInterval = setInterval(updateTimer, 1000);
    }

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('moves').textContent = moves;
        checkMatch();
    }
}

// Check for match
function checkMatch() {
    const [card1, card2] = flippedCards;
    const symbol1 = card1.dataset.symbol;
    const symbol2 = card2.dataset.symbol;

    if (symbol1 === symbol2) {
        // Match found
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        document.getElementById('matches').textContent = `${matchedPairs}/8`;
        flippedCards = [];

        // Check for win
        if (matchedPairs === 8) {
            setTimeout(showWinModal, 500);
        }
    } else {
        // No match
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

// Update timer
function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    document.getElementById('timer').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Show win modal
function showWinModal() {
    clearInterval(timerInterval);
    const modal = document.getElementById('win-modal');
    document.getElementById('final-moves').textContent = moves;
    document.getElementById('final-time').textContent = document.getElementById('timer').textContent;
    modal.classList.remove('hidden');
    modal.style.position = 'fixed';
    modal.style.top = '50%';
    modal.style.left = '50%';
    modal.style.transform = 'translate(-50%, -50%)';
    modal.style.zIndex = '1000';
}

// Reset game
function resetGame() {
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    startTime = null;
    clearInterval(timerInterval);

    document.getElementById('moves').textContent = '0';
    document.getElementById('matches').textContent = '0/8';
    document.getElementById('timer').textContent = '0:00';
    document.getElementById('win-modal').classList.add('hidden');

    initGame();
}

// Start game
initGame();
