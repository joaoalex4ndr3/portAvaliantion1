// ===== ANIMAÇÃO DA CONSTELAÇÃO COM INTERAÇÃO =====
const canvas = document.getElementById('constelacao');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
let mouse = { x: null, y: null, radius: 100 };

// Ajusta tamanho do canvas
function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

// Cria partículas
function createParticles() {
    particles = [];
    const numberOfParticles = Math.floor((width * height) / 8000);
    
    for (let i = 0; i < numberOfParticles; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2,
            radius: Math.random() * 2 + 1,
            baseX: Math.random() * width,
            baseY: Math.random() * height,
        });
    }
}

// Desenha as partículas e conexões
function draw() {
    ctx.clearRect(0, 0, width, height);
    
    // Desenha partículas
    particles.forEach((particle, index) => {
        // Movimento normal
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Rebote nas bordas
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        
        // Interação com o mouse - dispersão
        if (mouse.x && mouse.y) {
            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                const angle = Math.atan2(dy, dx);
                const force = (mouse.radius - distance) / mouse.radius;
                
                particle.x -= Math.cos(angle) * force * 2;
                particle.y -= Math.sin(angle) * force * 2;
            }
        }
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.fill();
        
        // Desenha linhas entre partículas próximas
        for (let j = index + 1; j < particles.length; j++) {
            const dx = particles[j].x - particle.x;
            const dy = particles[j].y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 0, 0, ${0.2 * (1 - distance / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    });
    
    requestAnimationFrame(draw);
}

// ===== MOUSE MOVE =====
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

// ===== RESIZE =====
window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
});

// ===== SCROLL ANIMATION (FADE-IN) =====
function checkFadeIn() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
            element.classList.add('visible');
        }
    });
}

// ===== MENU MOBILE =====
const menuBtn = document.querySelector('.menu-mobile-btn');
const menu = document.querySelector('.menu');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        menu.classList.toggle('active');
        menuBtn.classList.toggle('active');
    });
}

// ===== LINKS SUAVES =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== FORMULÁRIO =====
const form = document.querySelector('.contato-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! (Demonstração)');
        form.reset();
    });
}

// ===== INICIALIZAÇÃO =====
function init() {
    resizeCanvas();
    createParticles();
    draw();
    checkFadeIn();
    startTypingAnimation(); // 👈 animação adicionada aqui
    
    window.addEventListener('scroll', checkFadeIn);
}

// Inicia tudo quando a página carregar
window.addEventListener('load', init);

// ===== EFEITO DE DIGITAÇÃO =====
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = "";

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

function startTypingAnimation() {
    const typingElements = document.querySelectorAll('.typing');

    typingElements.forEach((element, i) => {
        const text = element.getAttribute('data-text');

        setTimeout(() => {
            typeWriter(element, text, 50);
        }, i * 1000); // atraso entre cada linha
    });

    // ===== HEADER HIDE ON SCROLL =====
const header = document.querySelector('.cabecalho');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scroll para baixo
        header.classList.add('hide');
    } else {
        // Scroll para cima
        header.classList.remove('hide');
    }

    lastScrollY = currentScrollY;
});
}

