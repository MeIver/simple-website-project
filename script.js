// Simple Website JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Simple Website loaded');

    // Initialize visitor count
    initVisitorCount();

    // Setup event listeners
    setupEventListeners();

    // Setup mobile menu toggle
    setupMobileMenu();

    // Setup form submission
    setupContactForm();

    // Smooth scrolling for navigation links
    setupSmoothScrolling();
});

// Visitor counter
function initVisitorCount() {
    let count = localStorage.getItem('visitorCount') || 0;
    count = parseInt(count) + 1;
    localStorage.setItem('visitorCount', count);
    document.querySelector('#visitor-count span').textContent = count;
}

// Setup event listeners
function setupEventListeners() {
    // CTA button click
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            alert('Welcome! Thanks for getting started with our simple website.');
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Feature card clicks
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.backgroundColor = '#f8f9fa';
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 300);
        });
    });
}

// Mobile menu toggle
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('nav') && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.textContent = '☰';
            }
        });
    }
}

// Contact form submission
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // In a real application, you would send this data to a server
            console.log('Form submission:', { name, email, message });

            // Show success message
            alert('Thank you for your message! We\'ll get back to you soon.');

            // Reset form
            contactForm.reset();

            // Update visitor count
            let count = parseInt(localStorage.getItem('visitorCount') || 0);
            count++;
            localStorage.setItem('visitorCount', count);
            document.querySelector('#visitor-count span').textContent = count;
        });
    }
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Smooth scrolling for navigation
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');

            // Only handle internal links
            if (href.startsWith('#')) {
                event.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    // Close mobile menu if open
                    const navLinks = document.querySelector('.nav-links');
                    const menuToggle = document.querySelector('.menu-toggle');
                    if (navLinks && navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        if (menuToggle) {
                            menuToggle.textContent = '☰';
                        }
                    }

                    // Scroll to target
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Add some interactive features
function addInteractiveFeatures() {
    // Change header background on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = '';
            header.style.boxShadow = '';
        }
    });

    // Add current year to footer
    const currentYear = new Date().getFullYear();
    const footerCopyright = document.querySelector('footer p:first-child');
    if (footerCopyright) {
        footerCopyright.textContent = `© ${currentYear} Simple Website. All rights reserved.`;
    }
}

// Initialize additional features when page is fully loaded
window.addEventListener('load', function() {
    addInteractiveFeatures();

    // Show welcome message after a short delay
    setTimeout(() => {
        console.log('Website fully loaded and ready!');
    }, 1000);
});

// Export for testing (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initVisitorCount,
        validateEmail,
        setupMobileMenu
    };
}