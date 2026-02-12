// ===================================
// Heart Catcher Game Logic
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
// Heart Catcher Game
// ===================================

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let basket = {
    x: canvas.width / 2 - 50,
    y: canvas.height - 60,
    width: 100,
    height: 20,
    speed: 8
};

let hearts = [];
let score = 0;
let lives = 3;
let gameRunning = true;
let keys = {};
let heartSpawnRate = 60; // frames
let frameCount = 0;

// Event listeners for controls
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keydown', (e) => {
    keys[e.key] = false;
});

// Mouse/Touch controls
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    basket.x = e.clientX - rect.left - basket.width / 2;
});

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    basket.x = touch.clientX - rect.left - basket.width / 2;
});

// Heart class
class Heart {
    constructor() {
        this.x = Math.random() * (canvas.width - 30);
        this.y = -30;
        this.size = 25;
        this.speed = 2 + Math.random() * 2;
        this.color = ['#FF1B6B', '#C71585', '#8B008B', '#E0B0B0'][Math.floor(Math.random() * 4)];
    }

    update() {
        this.y += this.speed;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.fillStyle = this.color;
        ctx.font = `${this.size}px Arial`;
        ctx.fillText('💖', 0, 0);
        ctx.restore();
    }

    isOffScreen() {
        return this.y > canvas.height;
    }

    isCaught() {
        return (
            this.y + this.size > basket.y &&
            this.y < basket.y + basket.height &&
            this.x + this.size > basket.x &&
            this.x < basket.x + basket.width
        );
    }
}

// Draw basket
function drawBasket() {
    // Basket body
    ctx.fillStyle = '#FFD6E8';
    ctx.fillRect(basket.x, basket.y, basket.width, basket.height);

    // Basket border
    ctx.strokeStyle = '#FF1B6B';
    ctx.lineWidth = 3;
    ctx.strokeRect(basket.x, basket.y, basket.width, basket.height);

    // Basket handle
    ctx.beginPath();
    ctx.arc(basket.x + basket.width / 2, basket.y, 15, Math.PI, 0);
    ctx.stroke();
}

// Update game
function update() {
    if (!gameRunning) return;

    // Move basket with keyboard
    if (keys['ArrowLeft'] && basket.x > 0) {
        basket.x -= basket.speed;
    }
    if (keys['ArrowRight'] && basket.x < canvas.width - basket.width) {
        basket.x += basket.speed;
    }

    // Constrain basket
    basket.x = Math.max(0, Math.min(canvas.width - basket.width, basket.x));

    // Spawn hearts
    frameCount++;
    if (frameCount % heartSpawnRate === 0) {
        hearts.push(new Heart());
        // Increase difficulty
        if (heartSpawnRate > 20) heartSpawnRate -= 0.5;
    }

    // Update hearts
    for (let i = hearts.length - 1; i >= 0; i--) {
        hearts[i].update();

        // Check if caught
        if (hearts[i].isCaught()) {
            score += 10;
            document.getElementById('score').textContent = score;
            hearts.splice(i, 1);
        }
        // Check if missed
        else if (hearts[i].isOffScreen()) {
            lives--;
            updateLives();
            hearts.splice(i, 1);

            if (lives <= 0) {
                endGame();
            }
        }
    }
}

// Draw game
function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw hearts
    hearts.forEach(heart => heart.draw());

    // Draw basket
    drawBasket();
}

// Game loop
function gameLoop() {
    update();
    draw();

    if (gameRunning) {
        requestAnimationFrame(gameLoop);
    }
}

// Update lives display
function updateLives() {
    const livesDisplay = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
    document.getElementById('lives').textContent = livesDisplay;
}

// End game
function endGame() {
    gameRunning = false;
    document.getElementById('final-score').textContent = score;
    document.getElementById('game-over').classList.remove('hidden');
}

// Restart game
function restartGame() {
    hearts = [];
    score = 0;
    lives = 3;
    gameRunning = true;
    heartSpawnRate = 60;
    frameCount = 0;
    basket.x = canvas.width / 2 - 50;

    document.getElementById('score').textContent = '0';
    updateLives();
    document.getElementById('game-over').classList.add('hidden');

    gameLoop();
}

// Start game
gameLoop();
