// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
});

// Fade in on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Form submission
const form = document.getElementById('reservationForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('.submit-btn');
    btn.textContent = '⏳ Envoi en cours...';
    btn.disabled = true;

    setTimeout(() => {
        formSuccess.classList.add('visible');
        btn.textContent = '✅ Réservation envoyée !';
        setTimeout(() => {
            form.reset();
            formSuccess.classList.remove('visible');
            btn.textContent = '🍽️ Confirmer la réservation';
            btn.disabled = false;
        }, 4000);
    }, 1200);
});

// Chatbot toggle
const chatBtn = document.getElementById('chatBtn');
const chatBubble = document.getElementById('chatBubble');

chatBtn.addEventListener('click', () => {
    const isOpen = chatBubble.classList.toggle('visible');
    chatBtn.textContent = isOpen ? '✕' : '💬';
});

// Auto-show chatbot once per session
setTimeout(() => {
    if (!sessionStorage.getItem('chatShown')) {
        chatBubble.classList.add('visible');
        sessionStorage.setItem('chatShown', '1');
        setTimeout(() => {
            chatBubble.classList.remove('visible');
            chatBtn.textContent = '💬';
        }, 6000);
    }
}, 3000);
