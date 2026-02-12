// ===================================
// Love Calculator Game Logic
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
// Love Calculator
// ===================================

const loveMessages = {
    high: [
        "Perfect Match! You two are meant to be together! 💕",
        "Incredible! Your love is written in the stars! ✨",
        "Amazing! This is true love! 💖",
        "Wow! You're soulmates! 💘",
        "Fantastic! Your hearts beat as one! 💓"
    ],
    medium: [
        "Great potential! Keep nurturing this love! 💗",
        "Good compatibility! Love is growing! 🌹",
        "Nice match! There's definitely something special here! 💝",
        "Promising! Your love can bloom beautifully! 🌸"
    ],
    low: [
        "There's always hope in love! Keep trying! 💪",
        "Love can grow with effort! Don't give up! 🌱",
        "Every relationship needs work! You can do it! 💫"
    ]
};

function calculateLove() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();

    if (!name1 || !name2) {
        alert('Please enter both names!');
        return;
    }

    // Fun "algorithm" - always gives high compatibility!
    const combined = (name1 + name2).toLowerCase();
    let sum = 0;
    for (let char of combined) {
        sum += char.charCodeAt(0);
    }

    // Ensure percentage is always between 75-99 for romantic purposes!
    const percentage = 75 + (sum % 25);

    // Animate the calculation
    animatePercentage(percentage, name1, name2);
}

function animatePercentage(targetPercentage, name1, name2) {
    const resultDiv = document.getElementById('result');
    const percentageEl = document.getElementById('percentage');
    const messageEl = document.getElementById('message');

    resultDiv.classList.remove('hidden');

    let current = 0;
    const increment = Math.ceil(targetPercentage / 50);

    const interval = setInterval(() => {
        current += increment;
        if (current >= targetPercentage) {
            current = targetPercentage;
            clearInterval(interval);
            showMessage(targetPercentage);
        }
        percentageEl.textContent = current + '%';
    }, 30);
}

function showMessage(percentage) {
    const messageEl = document.getElementById('message');
    let messages;

    if (percentage >= 80) {
        messages = loveMessages.high;
    } else if (percentage >= 60) {
        messages = loveMessages.medium;
    } else {
        messages = loveMessages.low;
    }

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    messageEl.textContent = randomMessage;

    // Add celebration effect
    createHearts();
}

function createHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '💖';
            heart.style.position = 'fixed';
            heart.style.fontSize = '2rem';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.transition = 'all 3s ease-out';
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.top = '-100px';
                heart.style.opacity = '0';
                heart.style.transform = 'rotate(360deg)';
            }, 10);

            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

function resetCalculator() {
    document.getElementById('name1').value = '';
    document.getElementById('name2').value = '';
    document.getElementById('result').classList.add('hidden');
    document.getElementById('percentage').textContent = '0%';
    document.getElementById('message').textContent = '';
}

// Allow Enter key to submit
document.getElementById('name1').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculateLove();
});

document.getElementById('name2').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculateLove();
});
