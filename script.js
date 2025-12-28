/**
 * Ageless With Tulee - Website JavaScript
 * Safe, structured fitness for women 40+
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initNewsletterForm();
    initScrollAnimations();
    initFAQ();
});

/**
 * Navigation functionality
 */
function initNavigation() {
    const header = document.querySelector('.header');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // Mobile menu toggle
    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking a link
    navLinks?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Header scroll effect
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Scroll-based effects
 */
function initScrollEffects() {
    const heroImage = document.querySelector('.hero-image');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Subtle parallax for hero image
        if (heroImage && scrollY < windowHeight) {
            heroImage.style.transform = `translateY(${scrollY * 0.08}px)`;
        }
        
        // Floating cards parallax
        floatingCards.forEach((card, index) => {
            const speed = index === 0 ? 0.04 : 0.06;
            card.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });
}

/**
 * Newsletter / Lead Magnet form handling
 */
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const emailInput = form.querySelector('input[type="email"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        const email = emailInput.value.trim();
        
        if (!isValidEmail(email)) {
            showFormMessage(form, 'Please enter a valid email address.', 'error');
            return;
        }
        
        // Disable form while "submitting"
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
        
        // Simulate API call (replace with actual API endpoint)
        await simulateAPICall(1500);
        
        // Success state
        showFormMessage(form, '🎉 Check your email for your free 7-day routine!', 'success');
        emailInput.value = '';
        
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Get Free Routine';
    });
}

/**
 * Scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    // Add scroll-animate class to elements
    const animatedElements = [
        ...document.querySelectorAll('.pillar-card'),
        ...document.querySelectorAll('.program-card'),
        ...document.querySelectorAll('.testimonial-card'),
        ...document.querySelectorAll('.step'),
        ...document.querySelectorAll('.faq-item'),
        ...document.querySelectorAll('.problem-list li'),
        document.querySelector('.about-image'),
        document.querySelector('.about-content'),
        document.querySelector('.pricing-grid')
    ].filter(Boolean);
    
    animatedElements.forEach(el => {
        el.classList.add('scroll-animate');
    });
    
    // Create intersection observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add staggered delay based on element index
                const siblings = entry.target.parentElement?.children;
                if (siblings) {
                    const index = Array.from(siblings).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.08}s`;
                }
                
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
}

/**
 * FAQ Accordion (optional - can expand if needed)
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            // Toggle active state
            this.classList.toggle('active');
            
            // Close others (optional - uncomment for accordion behavior)
            // faqItems.forEach(other => {
            //     if (other !== this) other.classList.remove('active');
            // });
        });
    });
}

/**
 * Smooth scroll for anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#') return;
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Utility Functions
 */

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function simulateAPICall(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showFormMessage(form, message, type) {
    // Remove existing message
    const existingMessage = form.querySelector('.form-message');
    existingMessage?.remove();
    
    // Create new message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message form-message--${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        margin-top: 1rem;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        font-size: 0.9rem;
        text-align: center;
        animation: fadeInUp 0.3s ease;
        ${type === 'success' 
            ? 'background: rgba(122, 154, 133, 0.2); color: #3B1F2B;' 
            : 'background: rgba(233, 167, 181, 0.3); color: #3B1F2B;'}
    `;
    
    form.appendChild(messageEl);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageEl.style.opacity = '0';
        messageEl.style.transform = 'translateY(-10px)';
        setTimeout(() => messageEl.remove(), 300);
    }, 5000);
}

/**
 * Program card interactions
 */
document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
    
    card.addEventListener('click', function() {
        // In a real implementation, this would navigate to the program page
        const programName = this.querySelector('h3').textContent;
        console.log('Navigate to program:', programName);
        // window.location.href = `/programs/${programName.toLowerCase().replace(/\s+/g, '-')}`;
    });
});

/**
 * Pillar card hover effects
 */
document.querySelectorAll('.pillar-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const letter = this.querySelector('.pillar-letter');
        if (letter) {
            letter.style.transform = 'scale(1.1)';
            letter.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const letter = this.querySelector('.pillar-letter');
        if (letter) {
            letter.style.transform = 'scale(1)';
        }
    });
});

/**
 * Add spinner styles dynamically
 */
const spinnerStyles = document.createElement('style');
spinnerStyles.textContent = `
    .spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 0.8s linear infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .faq-item {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .faq-item:hover {
        background: #F5EBE6;
    }
    
    .faq-item.active {
        background: #F5EBE6;
    }
`;
document.head.appendChild(spinnerStyles);

/**
 * Preload critical animations
 */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger hero animations after load
    const heroElements = document.querySelectorAll('.hero-tag, .hero-title, .hero-subtitle, .hero-cta, .hero-trust, .hero-image');
    heroElements.forEach((el, index) => {
        el.style.animationPlayState = 'running';
    });
});

/**
 * Handle reduced motion preference
 */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-base', '0ms');
    document.documentElement.style.setProperty('--transition-slow', '0ms');
    
    // Remove floating animations
    document.querySelectorAll('.floating-card').forEach(card => {
        card.style.animation = 'none';
    });
}

/**
 * Trust counter animation (optional)
 */
function animateTrustNumber() {
    const trustP = document.querySelector('.hero-trust p strong');
    if (!trustP) return;
    
    const target = 500;
    let current = 0;
    const increment = target / 40;
    const duration = 2000;
    const stepTime = duration / 40;
    
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    trustP.textContent = Math.floor(current) + '+';
                    setTimeout(updateCounter, stepTime);
                } else {
                    trustP.textContent = '500+';
                }
            };
            updateCounter();
            observer.disconnect();
        }
    }, { threshold: 0.5 });
    
    observer.observe(trustP);
}

animateTrustNumber();

/**
 * Pricing card selection (visual feedback)
 */
document.querySelectorAll('.pricing-card').forEach(card => {
    const btn = card.querySelector('.btn');
    
    btn?.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Visual feedback
        this.innerHTML = '<span class="spinner"></span> Processing...';
        this.disabled = true;
        
        // Simulate redirect (replace with actual checkout URL)
        setTimeout(() => {
            const tier = card.querySelector('h3').textContent;
            console.log('Starting checkout for:', tier);
            // window.location.href = `/checkout?tier=${tier.toLowerCase()}`;
            
            // Reset for demo
            this.textContent = 'Start 7-Day Free Trial';
            this.disabled = false;
        }, 1500);
    });
});

/**
 * Language toggle (optional - for Bangla/English switching)
 */
function createLanguageToggle() {
    // This could be expanded to create a full language switcher
    // For now, the Bangla section is always visible
    console.log('Language toggle ready');
}

createLanguageToggle();

console.log('Ageless With Tulee - Page loaded successfully');
console.log('Brand: Safe, structured fitness for women 40+');