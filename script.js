// Background particle system
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createParticles();
}

function createParticles() {
    const count = Math.min(95, Math.floor((window.innerWidth * window.innerHeight) / 15000));
    particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 0.6
    }));
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(0, 229, 255, 0.75)";
    ctx.strokeStyle = "rgba(0, 229, 255, 0.12)";

    particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let i = index + 1; i < particles.length; i++) {
            const other = particles[i];
            const dx = particle.x - other.x;
            const dy = particle.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.globalAlpha = 1 - distance / 120;
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    });

    requestAnimationFrame(drawParticles);
}

// Custom cursor glow
const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
});

// Mobile navigation
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    });
});

// Typing animation
const typingWords = [
    "Python Developer",
    "PHP Developer",
    "Java Developer",
    "AI Enthusiast",
    "Web Developer"
];

const typedText = document.getElementById("typed-text");
let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeLoop() {
    const currentWord = typingWords[wordIndex];
    const visibleText = currentWord.slice(0, letterIndex);
    typedText.textContent = visibleText;

    if (!isDeleting && letterIndex < currentWord.length) {
        letterIndex++;
        setTimeout(typeLoop, 80);
        return;
    }

    if (!isDeleting && letterIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1300);
        return;
    }

    if (isDeleting && letterIndex > 0) {
        letterIndex--;
        setTimeout(typeLoop, 38);
        return;
    }

    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    setTimeout(typeLoop, 250);
}

// Scroll reveal animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Skill progress animations
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const target = Number(card.dataset.progress);
        const bar = card.querySelector(".progress-track span");
        const label = card.querySelector(".progress-info strong");
        let current = 0;

        const timer = setInterval(() => {
            current += 1;
            bar.style.width = `${current}%`;
            label.textContent = `${current}%`;

            if (current >= target) {
                clearInterval(timer);
            }
        }, 16);

        skillObserver.unobserve(card);
    });
}, { threshold: 0.35 });

document.querySelectorAll(".skill-card").forEach((card) => skillObserver.observe(card));

// Contact form placeholder behavior
document.querySelector(".contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    const originalText = button.textContent;
    button.textContent = "Message Ready";
    setTimeout(() => {
        button.textContent = originalText;
        event.currentTarget.reset();
    }, 1600);
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();
typeLoop();
