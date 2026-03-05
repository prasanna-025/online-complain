document.addEventListener('DOMContentLoaded', () => {
    // Add glowing effect follow cursor on cards
    const cards = document.querySelectorAll('.card, .complaint-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Form submission animation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', () => {
            const btn = form.querySelector('.btn');
            if (btn) {
                btn.innerHTML = 'Processing... <div class="spinner"></div>';
                btn.classList.add('loading');
            }
        });
    });

    // Smooth reveal on scroll (simplified)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        // observer.observe(card);
    });
});
