/**
 * NEXUS LANDING PAGE SCRIPT
 * Modules: Animations, Navigation, Pricing, FAQ
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initNavbar();
    initPricing();
    initFAQ();
    initMobileMenu();
});

/* --- 1. Scroll Animations (Intersection Observer) --- */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const elementsToReveal = document.querySelectorAll('.reveal');
    elementsToReveal.forEach(el => observer.observe(el));
}

/* --- 2. Sticky Navbar Logic --- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', throttle(() => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 100));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                // Close mobile menu if open
                document.getElementById('navLinks').classList.remove('open');
                
                // Calculate offset for fixed header
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

/* --- 3. Pricing State Management --- */
function initPricing() {
    const toggle = document.getElementById('pricingToggle');
    const amounts = document.querySelectorAll('.amount');
    const periodTexts = document.querySelectorAll('.period');
    
    // State
    let isYearly = false;

    toggle.addEventListener('click', () => {
        isYearly = !isYearly;
        
        // Update Toggle UI
        toggle.classList.toggle('active', isYearly);

        // Update Numbers with Animation
        amounts.forEach(amount => {
            // Fade out
            amount.style.opacity = 0;
            
            setTimeout(() => {
                const newValue = isYearly 
                    ? amount.dataset.yearly 
                    : amount.dataset.monthly;
                
                amount.textContent = newValue;
                // Fade in
                amount.style.opacity = 1;
            }, 200);
        });

        // Update Period Text (Optional styling change)
        periodTexts.forEach(period => {
            period.textContent = isYearly ? '/mo (billed yearly)' : '/mo';
        });
    });
}

/* --- 4. FAQ Accordion (Event Delegation) --- */
function initFAQ() {
    const accordionContainer = document.getElementById('faqAccordion');
    
    accordionContainer.addEventListener('click', (e) => {
        const header = e.target.closest('.accordion-header');
        if (!header) return;

        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all other items (Accordion behavior)
        document.querySelectorAll('.accordion-item').forEach(i => {
            i.classList.remove('active');
            i.querySelector('.accordion-content').style.maxHeight = null;
        });

        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
            const content = item.querySelector('.accordion-content');
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}

/* --- 5. Mobile Menu --- */
function initMobileMenu() {
    const btn = document.querySelector('.mobile-toggle');
    const nav = document.getElementById('navLinks');
    
    btn.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}

/* --- Utility: Throttle for Scroll Performance --- */
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
        const context = this;
        const args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    }
}