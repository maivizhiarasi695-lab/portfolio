// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    document.body.classList.toggle("menu-open", isOpen);
});

// Close the mobile menu after choosing a section
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.classList.remove("menu-open");
    });
});

// Header style and active section updates while scrolling
const header = document.getElementById("header");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateScrollUI() {
    header.classList.toggle("scrolled", window.scrollY > 20);

    let currentSection = "home";
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
}

window.addEventListener("scroll", updateScrollUI);
updateScrollUI();

// Reveal sections and animate skill bars when they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            if (entry.target.id === "skills" || entry.target.classList.contains("skill-card")) {
                entry.target.querySelectorAll("[data-progress]").forEach(bar => {
                    bar.style.width = `${bar.dataset.progress}%`;
                });
            }

            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Typing effect for the role text
const typingText = document.getElementById("typingText");
const words = ["Student", "Learner", "Data Enthusiast"];
let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
    const word = words[wordIndex];

    if (!deleting) {
        characterIndex++;
        typingText.textContent = word.slice(0, characterIndex);
        if (characterIndex === word.length) {
            deleting = true;
            setTimeout(typeRole, 1300);
            return;
        }
    } else {
        characterIndex--;
        typingText.textContent = word.slice(0, characterIndex);
        if (characterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeRole, deleting ? 55 : 100);
}

setTimeout(typeRole, 300);

// Placeholder link feedback
const toast = document.getElementById("toast");
let toastTimer;

document.querySelectorAll(".placeholder-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        toast.textContent = `${link.dataset.label} link — add your profile URL in index.html`;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
    });
});

// Keep the footer year current
document.getElementById("currentYear").textContent = new Date().getFullYear();
