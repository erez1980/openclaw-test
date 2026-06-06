// Scroll Progress Indicator & Reveal Animations

document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll progress and reveal animations
    
    updateScrollProgress();
    
    setupRevealAnimations();
    
    setupTypingEffect();
});

function updateScrollProgress() {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        progressBar.style.width = `${scrolled}%`;
        
        // Trigger reveal animations when scrolling to elements
        checkRevealElements();
    }
}

window.addEventListener('scroll', () => {
    requestAnimationFrame(updateScrollProgress);
});

// Smooth scroll for navigation links
document.querySelectorAll('.nav-links a, .back-to-top').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100, // offset for navbar height
                    behavior: 'smooth'
                });
                
                // Update URL hash without scroll jump
                history.pushState(null, null, this.getAttribute('href'));
            }
        } else if (targetId === '#') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            history.pushState(null, null, '');
        }
    });
});

// Scroll-triggered reveal animations using IntersectionObserver
function setupRevealAnimations() {
    const observerOptions = {
        root: null, // viewport as trigger area
        threshold: 0.15, // triggers when element is visible for at least ~2 seconds or with slow scroll rate
        rootMargin: '0px'
    };

    const intersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Unobserve after revealing to save performance
                observerOptions.threshold = 0;
                intersectionObserver.unobserve(entry.target);
            } else {
                // Optional: remove revealed class for re-trigger on scroll up
                // Uncomment if you want animations to replay each time element enters viewport:
                // entry.target.classList.remove('revealed');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll, .animate-on-scroll.fade-in-up');
    
    revealElements.forEach((element) => {
        intersectionObserver.observe(element);
    });
}

function checkRevealElements() {
    // Called from scroll handler for progressive reveals (if needed later)
    const windowHeight = window.innerHeight;
    document.querySelectorAll('.capability-card, .grid-item').forEach(card => {
        const cardTop = card.getBoundingClientRect().top + 200 - (windowHeight * 0.5);
        
        if (!card.classList.contains('revealed')) {
            // Only trigger on scroll down, never reset when scrolling up
            const isScrollingDown = window.scrollY > prevScrollPos;

            
        } else {
            


// Typing effect for terminal demo
function setupTypingEffect() {
    const typingElement = document.getElementById('terminal-output');
    
    if (!typingElement) return;

    
}

// Optional: Add tilt/parallax effects on capability cards (subtle, not overwhelming)
document.querySelectorAll('.capability-card').forEach(card => {
    

card.addEventListener('mouseenter', () => {});
});

// Parallax subtle movement for grid items with CSS transition instead of JavaScript
// The :hover styles in the CSS handle this elegantly

