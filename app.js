document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sending...';
            btn.disabled = true;
            btn.classList.add('opacity-70');

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.classList.remove('opacity-70');
            }, 3000); 
        });
    }
});
