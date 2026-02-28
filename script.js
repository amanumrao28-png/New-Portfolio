// typing effect

const roles = [
    "Full Stack Developer",
    "Networking Learner",
    "Cyber Security Learner",
    "UI/UX Enthusiast"
];

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

let roleIndex = 0;
let charIndex = 0;
let currentRole = "";
let isDeleting = false;
let shuffleDone = false;

function typeEffect() {
    currentRole = roles[roleIndex];
    const typingElement = document.getElementById("typing");

    // 🔥 Phase 1: Only first letter shuffle (show ONLY 1 letter)
    if (!shuffleDone && !isDeleting && charIndex === 0) {
        let shuffleCount = 0;

        const shuffleInterval = setInterval(() => {
            typingElement.textContent =
                letters[Math.floor(Math.random() * letters.length)];

            shuffleCount++;

            if (shuffleCount > 12) {
                clearInterval(shuffleInterval);
                shuffleDone = true;
                charIndex = 0;
                typeEffect();
            }
        }, 60);

        return;
    }

    // 🔥 Normal typing
    if (!isDeleting) {
        typingElement.textContent = currentRole.slice(0, charIndex++);
        if (charIndex > currentRole.length) {
            isDeleting = true;
            shuffleDone = false;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        typingElement.textContent = currentRole.slice(0, charIndex--);
        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();



// mouse pointer effect

const cursor = document.querySelector(".cursor-light");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});
const counters = document.querySelectorAll(".counter");


// loader 

window.addEventListener("load", () => {
    document.querySelector(".loader").classList.add("hidden");
});

// particle effect
 
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speed = Math.random() * 0.5;
        this.depth = Math.random() * 2;
    }

    update() {
        this.x += (mouseX - canvas.width / 2) * 0.0005 * this.depth;
        this.y += (mouseY - canvas.height / 2) * 0.0005 * this.depth;

        this.y += this.speed;

        if (this.y > canvas.height) {
            this.y = 0;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56,189,248,0.8)";
        ctx.fill();
    }
}

function initStars() {
    stars = [];
    for (let i = 0; i < 250; i++) {
        stars.push(new Star());
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animateStars);
}

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
});

initStars();
animateStars();
// scroll animation effect
const sections = document.querySelectorAll(".section");

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run once on load

//  scroll about

const aboutCard = document.querySelector(".about-card");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight * 0.85;
    const top = aboutCard.getBoundingClientRect().top;

    if (top < trigger) {
        aboutCard.classList.add("show");
    }
});