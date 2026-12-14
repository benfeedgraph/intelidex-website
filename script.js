// ========================================
// NEURAL NETWORK BACKGROUND ANIMATION
// ========================================
class NeuralNetwork {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.nodes = [];
        this.mouse = { x: null, y: null, radius: 150 };

        this.resize();
        this.init();
        this.animate();

        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.nodes = [];
        const numNodes = Math.floor((this.canvas.width * this.canvas.height) / 20000);

        for (let i = 0; i < numNodes; i++) {
            this.nodes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: Math.random() * 2 + 1,
                color: this.getRandomColor()
            });
        }
    }

    getRandomColor() {
        const colors = [
            'rgba(0, 240, 255, ',
            'rgba(123, 45, 255, ',
            'rgba(255, 0, 170, '
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.nodes.forEach((node, i) => {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > this.canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > this.canvas.height) node.vy *= -1;

            if (this.mouse.x !== null) {
                const dx = node.x - this.mouse.x;
                const dy = node.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    node.x += dx * force * 0.02;
                    node.y += dy * force * 0.02;
                }
            }

            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = node.color + '0.6)';
            this.ctx.fill();

            this.nodes.slice(i + 1).forEach(otherNode => {
                const dx = node.x - otherNode.x;
                const dy = node.y - otherNode.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.3;
                    this.ctx.beginPath();
                    this.ctx.moveTo(node.x, node.y);
                    this.ctx.lineTo(otherNode.x, otherNode.y);
                    this.ctx.strokeStyle = node.color + opacity + ')';
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// FLOATING PARTICLES
// ========================================
function createParticles() {
    const container = document.getElementById('particles');
    const numParticles = 25;

    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 5 + 8) + 's';

        const colors = ['#00f0ff', '#7b2dff', '#ff00aa'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 6px ${particle.style.background}`;

        container.appendChild(particle);
    }
}

// ========================================
// PROGRESS BARS ANIMATION
// ========================================
function initProgressBars() {
    const progressData = [
        { fillId: 'fill-1', valueId: 'progress-1', target: 92, speed: 25 },
        { fillId: 'fill-2', valueId: 'progress-2', target: 78, speed: 30 },
        { fillId: 'fill-3', valueId: 'progress-3', target: 65, speed: 35 },
        { fillId: 'fill-main', valueId: 'progress-main', target: 73, speed: 20 }
    ];

    progressData.forEach((item, index) => {
        setTimeout(() => {
            animateProgress(item.fillId, item.valueId, item.target, item.speed);
        }, 1000 + (index * 500));
    });
}

function animateProgress(fillId, valueId, target, speed) {
    const fill = document.getElementById(fillId);
    const value = document.getElementById(valueId);
    let current = 0;

    const interval = setInterval(() => {
        if (current >= target) {
            clearInterval(interval);
            return;
        }
        current++;
        fill.style.width = current + '%';
        value.textContent = current + '%';
    }, speed);
}

// ========================================
// HUD RING ANIMATION
// ========================================
function initHUDRing() {
    const ringOuter = document.getElementById('ring-outer');
    const circumference = 2 * Math.PI * 190;

    // Animate the ring progress
    let progress = 0;
    const targetProgress = 75; // 75% filled

    const animate = () => {
        if (progress < targetProgress) {
            progress += 0.5;
            const offset = circumference - (progress / 100) * circumference;
            ringOuter.style.strokeDashoffset = offset;
            requestAnimationFrame(animate);
        }
    };

    setTimeout(animate, 500);
}

// ========================================
// STATS COUNTER ANIMATION
// ========================================
function initStatsCounters() {
    const stats = [
        { id: 'stat-nodes', target: 2847, duration: 2500 },
        { id: 'stat-data', target: 156, duration: 3000 }
    ];

    stats.forEach(stat => {
        setTimeout(() => {
            animateCounter(stat.id, stat.target, stat.duration);
        }, 1500);
    });
}

function animateCounter(id, target, duration) {
    const element = document.getElementById(id);
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(easeOutQuart * target);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ========================================
// EMAIL SIGNUP FORM
// ========================================
function initSignupForm() {
    const form = document.getElementById('signup-form');
    const success = document.getElementById('signup-success');
    if (!form) return; // signup form not present on this page

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('.submit-btn');
        const originalText = btn.querySelector('.btn-text').textContent;
        btn.querySelector('.btn-text').textContent = 'PROCESSING...';
        btn.disabled = true;

        setTimeout(() => {
            form.style.display = 'none';
            success.classList.add('show');
            createCelebrationParticles();
        }, 1500);
    });
}

// ========================================
// CELEBRATION PARTICLES
// ========================================
function createCelebrationParticles() {
    const colors = ['#00f0ff', '#7b2dff', '#ff00aa', '#00ff88'];

    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: 50%;
            top: 60%;
        `;
        document.body.appendChild(particle);

        const angle = (Math.random() * Math.PI * 2);
        const velocity = Math.random() * 250 + 80;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let x = 0, y = 0;
        let opacity = 1;

        function animate() {
            x += vx * 0.02;
            y += vy * 0.02 + 3;
            opacity -= 0.02;

            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        }

        requestAnimationFrame(animate);
    }
}

// ========================================
// TERMINAL TYPING EFFECT (Optional Enhancement)
// ========================================
function initTerminalEffect() {
    const lines = document.querySelectorAll('.terminal-line');

    lines.forEach((line, index) => {
        const text = line.querySelector('.terminal-text');
        const originalText = text.textContent;
        const status = line.querySelector('.terminal-status');

        // Hide status initially
        status.style.opacity = '0';

        // Show status after line appears
        setTimeout(() => {
            status.style.opacity = '1';
            status.style.transition = 'opacity 0.3s ease';
        }, (index + 1) * 800 + 300);
    });
}

// ========================================
// GLITCH EFFECT FOR TITLE
// ========================================
function initGlitchEffect() {
    const title = document.querySelector('.main-title');

    setInterval(() => {
        if (Math.random() > 0.95) {
            title.style.textShadow = `
                ${Math.random() * 4 - 2}px 0 #ff00aa,
                ${Math.random() * -4 + 2}px 0 #00f0ff
            `;
            setTimeout(() => {
                title.style.textShadow = 'none';
            }, 100);
        }
    }, 100);
}

// ========================================
// DATA FLICKER EFFECT FOR CORNER DATA
// ========================================
function initDataFlicker() {
    const dataValues = document.querySelectorAll('.corner-data .data-value:not(.blink)');

    dataValues.forEach(value => {
        setInterval(() => {
            if (Math.random() > 0.97) {
                const original = value.textContent;
                value.textContent = generateRandomString(original.length);
                setTimeout(() => {
                    value.textContent = original;
                }, 50);
            }
        }, 100);
    });
}

function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-°';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}

// ========================================
// KONAMI CODE EASTER EGG
// ========================================
function initKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function activateEasterEgg() {
    const message = document.createElement('div');
    message.innerHTML = '🚀 SYSTEM OVERRIDE ACTIVATED!<br><small>Full access granted...</small>';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, rgba(0, 240, 255, 0.9), rgba(123, 45, 255, 0.9));
        color: white;
        padding: 2rem 3rem;
        border-radius: 12px;
        font-family: 'Orbitron', sans-serif;
        font-size: 1.2rem;
        z-index: 10000;
        text-align: center;
        animation: popIn 0.5s ease;
        box-shadow: 0 0 50px rgba(0, 240, 255, 0.5);
    `;

    document.body.appendChild(message);
    createCelebrationParticles();

    // Speed up all progress bars to 100%
    ['fill-1', 'fill-2', 'fill-3', 'fill-main'].forEach(id => {
        const fill = document.getElementById(id);
        fill.style.transition = 'width 1s ease';
        fill.style.width = '100%';
    });

    ['progress-1', 'progress-2', 'progress-3', 'progress-main'].forEach(id => {
        document.getElementById(id).textContent = '100%';
    });

    setTimeout(() => {
        message.style.opacity = '0';
        message.style.transform = 'translate(-50%, -50%) scale(0.8)';
        message.style.transition = 'all 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 3000);
}

// ========================================
// RANDOM STATUS UPDATES
// ========================================
function initRandomStatusUpdates() {
    const statusMessages = [
        'Optimizing neural pathways...',
        'Syncing data clusters...',
        'Calibrating prediction models...',
        'Analyzing market patterns...',
        'Loading intelligence modules...',
        'Establishing secure connections...',
        'Processing historical data...',
        'Training algorithms...'
    ];

    // Update the "IN PROGRESS" line text occasionally
    setInterval(() => {
        const pendingLine = document.querySelector('.terminal-status.pending');
        if (pendingLine) {
            const textEl = pendingLine.parentElement.querySelector('.terminal-text');
            const randomMessage = statusMessages[Math.floor(Math.random() * statusMessages.length)];

            textEl.style.opacity = '0';
            setTimeout(() => {
                textEl.textContent = randomMessage;
                textEl.style.opacity = '1';
            }, 200);
        }
    }, 5000);
}

// ========================================
// INITIALIZE EVERYTHING
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize neural network
    const canvas = document.getElementById('neural-canvas');
    new NeuralNetwork(canvas);

    // Initialize features
    createParticles();
    initProgressBars();
    initHUDRing();
    initStatsCounters();
    initSignupForm();
    initTerminalEffect();
    initGlitchEffect();
    initDataFlicker();
    initKonamiCode();
    initRandomStatusUpdates();

    console.log('%c⚡ SYSTEM INITIALIZING...', 'color: #00f0ff; font-size: 20px; font-weight: bold;');
    console.log('%cSomething powerful is loading.', 'color: #7b2dff; font-size: 14px;');
});

// Add CSS animation for pop-in effect
const style = document.createElement('style');
style.textContent = `
    @keyframes popIn {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.1); }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);
