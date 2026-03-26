'use strict';

let currentLang = 'tg';

function setLang(lang, e) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    if (e && e.target) e.target.classList.add('active');
    document.querySelectorAll(`[data-${lang}]`).forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) el.textContent = text;
    });
}

// Scroll animation observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 110,
                behavior: 'smooth'
            });
        }
        // Close mobile menu after click
        const navAndLang = document.querySelector('.nav-and-lang');
        if (navAndLang) navAndLang.classList.remove('open');
    });
});

// Throttled scroll handler
let ticking = false;
const sectionIds = [
    'spring','summer','autumn','winter','trees','fertilizers',
    'crops-section','cotton','potato','watermelon','melon','tomato',
    'ginger','rice','onion','cucumber','livestock-section','cattle',
    'sheep','goat','poultry','health','feed-calc','beekeeping-section',
    'beekeeping','greenhouse-section','greenhouse'
];
const scrollProgress = document.getElementById('scrollProgress');
const backBtn = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.season-nav a');

function onScroll() {
    const scrollTop = window.scrollY;

    // Active section highlight
    let current = '';
    for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
    }
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });

    // Scroll progress bar
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
        scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
    }

    // Back to top button
    if (backBtn) {
        backBtn.classList.toggle('visible', scrollTop > 600);
    }

    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
    }
}, { passive: true });

// Mobile hamburger menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        const navAndLang = document.querySelector('.nav-and-lang');
        if (navAndLang) {
            navAndLang.classList.toggle('open');
            const isOpen = navAndLang.classList.contains('open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
            mobileMenuBtn.textContent = isOpen ? '\u2715' : '\u2630';
        }
    });
}

// Dynamic copyright year
const copyEl = document.getElementById('copyYear');
if (copyEl) copyEl.textContent = new Date().getFullYear();
