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
});
