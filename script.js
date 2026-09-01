// Mobile Menu
const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".section-title, .about-content, .skill-card, .project-card, .education-card, .contact-container"
);

const revealOnScroll = () => {
    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("show");
        }

    });
};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// Contact Form
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    contactForm.reset();
});