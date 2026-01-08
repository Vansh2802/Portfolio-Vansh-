// Main JavaScript file for Vansh Asnani Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initContactForm();
    initAnimations();
    initScrollEffects();
});

// Navigation highlighting
function initNavigation() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Check if the link href matches current path
        const linkPath = new URL(link.href).pathname;
        if (linkPath === currentPath || (currentPath === '/' && linkPath === '/')) {
            link.classList.add('active');
        }
    });
    
    // Mobile navigation collapse on link click
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks2 = document.querySelectorAll('.nav-link');
    
    navLinks2.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const navbarToggler = document.querySelector('.navbar-toggler');
                navbarToggler.click();
            }
        });
    });
}

// Contact form handling with AJAX
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    const submitBtn = document.getElementById('submit-btn');
    const formAlert = document.getElementById('form-alert');
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Validate form
        if (!validateForm(data)) {
            showAlert('Please fill in all required fields correctly.', 'danger');
            return;
        }
        
        // Show loading state
        setLoadingState(true);
        
        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (result.success) {
                showAlert(result.message || 'Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                contactForm.classList.remove('was-validated');
            } else {
                showAlert(result.message || 'Error sending message. Please try again.', 'danger');
            }
        } catch (error) {
            console.error('Error:', error);
            showAlert('Network error. Please check your connection and try again.', 'danger');
        } finally {
            setLoadingState(false);
        }
    });
    
    // Real-time form validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
    
    function validateForm(data) {
        let isValid = true;
        
        // Validate required fields
        if (!data.name || data.name.trim().length < 2) {
            markFieldInvalid('name', 'Name must be at least 2 characters long');
            isValid = false;
        } else {
            markFieldValid('name');
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            markFieldInvalid('email', 'Please enter a valid email address');
            isValid = false;
        } else {
            markFieldValid('email');
        }
        
        if (!data.message || data.message.trim().length < 10) {
            markFieldInvalid('message', 'Message must be at least 10 characters long');
            isValid = false;
        } else {
            markFieldValid('message');
        }
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        
        switch (field.name) {
            case 'name':
                if (value.length >= 2) {
                    markFieldValid(field.name);
                } else {
                    markFieldInvalid(field.name, 'Name must be at least 2 characters long');
                }
                break;
                
            case 'email':
                if (isValidEmail(value)) {
                    markFieldValid(field.name);
                } else {
                    markFieldInvalid(field.name, 'Please enter a valid email address');
                }
                break;
                
            case 'message':
                if (value.length >= 10) {
                    markFieldValid(field.name);
                } else {
                    markFieldInvalid(field.name, 'Message must be at least 10 characters long');
                }
                break;
        }
    }
    
    function markFieldValid(fieldName) {
        const field = document.getElementById(fieldName);
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    }
    
    function markFieldInvalid(fieldName, message) {
        const field = document.getElementById(fieldName);
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        
        const feedback = field.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = message;
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function setLoadingState(loading) {
        if (loading) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending...';
            contactForm.classList.add('loading');
        } else {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
            contactForm.classList.remove('loading');
        }
    }
    
    function showAlert(message, type) {
        formAlert.className = `alert alert-${type}`;
        formAlert.textContent = message;
        formAlert.classList.remove('d-none');
        
        // Scroll to alert
        formAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formAlert.classList.add('d-none');
            }, 5000);
        }
    }
}

// Smooth animations
function initAnimations() {
    // Add fade-in animation to cards when they come into view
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
    
    // Observe all cards and sections
    const animatedElements = document.querySelectorAll('.card, .hero-section, section');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Scroll effects
function initScrollEffects() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some interactive features for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Tooltip initialization for any tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click tracking for external links (for analytics if needed)
    const externalLinks = document.querySelectorAll('a[href^="http"], a[href^="mailto:"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('External link clicked:', this.href);
            // Here you could add analytics tracking
        });
    });
});

// Error handling for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Replace broken images with placeholder
            if (this.classList.contains('profile-img') || this.classList.contains('profile-img-large')) {
                // Create a placeholder for profile images
                const placeholder = document.createElement('div');
                placeholder.innerHTML = '<i class="fas fa-user-circle fa-10x text-primary opacity-75"></i>';
                placeholder.className = 'text-center';
                this.parentNode.replaceChild(placeholder, this);
            } else {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5JbWFnZSBub3QgYXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg==';
                this.alt = 'Image not available';
            }
        });
    });
});

// Performance optimization
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // You can register a service worker here for caching if needed
    });
}