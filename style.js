// Button click logic
const button_1 = document.getElementById("mySubmit");
const divein = document.getElementById("divein");
const section1 = document.getElementById("section1");

button_1.addEventListener("click", () => {
    section1.style.display = "none"; // hide first section
    divein.style.display = "block"; // show divein section
});

let homeEl = document.getElementById("home");
let mySkillsEl = document.getElementById("Myskils");
let projectsEl = document.getElementById("projects");
let contactEl = document.getElementById("contact");

// Scroll-trigger animation
const projectSection = document.querySelector('.projects-section');
const projectCards = document.querySelectorAll('.project-card');