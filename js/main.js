
// Theme Management
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Check for saved theme
if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
} else {
    html.classList.remove('dark');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

// Simple Intersection Observer for Fade-in effects
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// Cart Logic Placeholder
let cartCount = 0;
const cartButtons = document.querySelectorAll('#add-to-cart, [data-action="add-to-cart"]');
cartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        updateCartBadge();
        // Trigger a simple animation or toast
        btn.innerHTML = '<span>Added to Cart!</span>';
        setTimeout(() => {
            btn.innerHTML = btn.getAttribute('data-original-text') || '<span>Add to Cart</span>';
        }, 2000);
    });
});

function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(badge => {
        badge.textContent = cartCount;
        badge.classList.remove('hidden');
    });
}
