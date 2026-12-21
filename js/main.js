// Theme toggle — persists preference to localStorage
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const body = document.body;
    const saved = localStorage.getItem('theme');

    if (saved === 'light') {
        body.classList.add('light-mode');
        toggle.textContent = '☀️';
    }

    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        toggle.textContent = isLight ? '☀️' : '🌙';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // Hero particles
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        const count = window.innerWidth < 768 ? 12 : 25;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 4 + 2;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.bottom = '-' + (Math.random() * 20) + '%';
            p.style.animationDuration = (Math.random() * 12 + 8) + 's';
            p.style.animationDelay = (Math.random() * 10) + 's';
            p.style.background = Math.random() > 0.5
                ? 'rgba(124, 106, 255, 0.12)'
                : 'rgba(0, 212, 170, 0.10)';
            particlesContainer.appendChild(p);
        }
    }
});
