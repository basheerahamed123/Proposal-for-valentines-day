// ===================================
// Valentine's Proposal Website
// Main JavaScript
// ===================================

// Particle System for Floating Hearts
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        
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
                size: Math.random() * 20 + 10,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1,
                opacity: Math.random() * 0.5 + 0.2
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
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Wrap around edges
            if (particle.x < -50) particle.x = this.canvas.width + 50;
            if (particle.x > this.canvas.width + 50) particle.x = -50;
            if (particle.y < -50) particle.y = this.canvas.height + 50;
            if (particle.y > this.canvas.height + 50) particle.y = -50;
            
            // Draw heart
            this.ctx.fillStyle = `rgba(255, 27, 107, ${particle.opacity})`;
            this.drawHeart(particle.x, particle.y, particle.size);
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Particle System
new ParticleSystem();

// ===================================
// Proposal Button Logic
// ===================================

const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const proposalSection = document.getElementById('proposal');
const successSection = document.getElementById('success');
const gamesSection = document.getElementById('games');
const gamesBtn = document.getElementById('games-btn');
const backBtn = document.getElementById('back-btn');

let noClickCount = 0;

// Yes Button - Show success message
yesBtn.addEventListener('click', () => {
    proposalSection.classList.add('hidden');
    successSection.classList.remove('hidden');
    
    // Confetti effect
    createConfetti();
});

// No Button - Playful evasion behavior
noBtn.addEventListener('mouseover', () => {
    moveNoButton();
});

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    noClickCount++;
    
    if (noClickCount === 1) {
        noBtn.textContent = "Are you sure? 🥺";
    } else if (noClickCount === 2) {
        noBtn.textContent = "Really? 😢";
    } else if (noClickCount === 3) {
        noBtn.textContent = "Please? 💔";
    } else {
        noBtn.textContent = "I'll keep asking! 😊";
    }
    
    moveNoButton();
});

function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth - 50;
    const maxY = window.innerHeight - noBtn.offsetHeight - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

// Games Button - Show games section
gamesBtn.addEventListener('click', () => {
    successSection.classList.add('hidden');
    gamesSection.classList.remove('hidden');
});

// Back Button - Return to proposal
backBtn.addEventListener('click', () => {
    gamesSection.classList.add('hidden');
    successSection.classList.remove('hidden');
});

// ===================================
// Confetti Effect
// ===================================

function createConfetti() {
    const colors = ['#FF1B6B', '#C71585', '#8B008B', '#E0B0B0', '#FFD6E8'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            confetti.style.transition = 'all 3s ease-out';
            confetti.style.zIndex = '9999';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.style.top = window.innerHeight + 'px';
                confetti.style.left = (parseFloat(confetti.style.left) + (Math.random() - 0.5) * 200) + 'px';
                confetti.style.opacity = '0';
                confetti.style.transform = 'rotate(' + (Math.random() * 720) + 'deg)';
            }, 10);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}
