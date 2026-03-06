// Navigation Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Nav Links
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

// Interactive Product Cards
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Subtle haptic-like effect or reveal can be handled via CSS
        // But we can add JS logic here if needed for more complex animations
    });
});

// Add to Cart Simulation
const cartButtons = document.querySelectorAll('.add-to-cart');
let cartCount = 0;

cartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        cartCount++;

        // Button Feedback
        const originalText = button.textContent;
        button.textContent = 'Added to Cart! ✓';
        button.style.background = '#32cd32'; // Green feedback

        // Reset button after 2 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = 'var(--dark)';
        }, 2000);

        // Simple alert for demonstration (UI feedback is better)
        console.log(`Cart count: ${cartCount}`);
    });
});

// Newsletter Form Interaction
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('input');
        const email = input.value;

        if (email) {
            const originalContent = newsletterForm.innerHTML;
            newsletterForm.parentElement.innerHTML = `
                <div class="success-message" style="animation: fadeInUp 0.5s forwards;">
                    <h3 style="color: var(--accent-3); margin-bottom: 0.5rem;">You're in the Tribe! 🌈</h3>
                    <p>Check your email ${email} for a special Holi surprise.</p>
                </div>
            `;
        }
    });
}

// Intersection Observer for Reveal Animations
const revealElements = document.querySelectorAll('.product-card, .section-title, .hero-content, .feature-item');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.1
});

revealElements.forEach(el => {
    // Initial state for reveal
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    revealObserver.observe(el);
});
