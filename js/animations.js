/* filepath: project-prometheus/js/animations.js */
// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Smooth scroll helper
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'signup') {
        window.location.href = 'pages/signup.html';
    }
}

// Mouse parallax effect
document.addEventListener('mousemove', (e) => {
    const lensFlare = document.querySelector('.lens-flare');
    if (lensFlare) {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        lensFlare.style.left = x - 50 + '%';
        lensFlare.style.top = y - 50 + '%';
    }
});
