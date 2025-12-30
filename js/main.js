/* filepath: project-prometheus/js/main.js */
// Main application logic

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupScrollEffects();
    setupFormListeners();
}

function setupScrollEffects() {
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollEffects();
                ticking = false;
            });
            ticking = true;
        }
    });
}

function updateScrollEffects() {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.opacity = Math.max(1 - scrolled / 500, 0.3);
    }
}

function setupFormListeners() {
    // Form submission handlers
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Log for now (replace with actual API call)
    console.log('Form submitted:', data);
    
    // Show success message
    alert('Thank you for your interest in Project Prometheus!');
    this.reset();
}
