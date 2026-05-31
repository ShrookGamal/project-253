document.addEventListener('DOMContentLoaded', () => {
    const burgerIcon = document.getElementById('burgerIcon');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.getElementById('closeBtn');

    // تفتيح وقفل السايد منيو
    burgerIcon.addEventListener('click', () => {
        sideMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    const closeMenu = () => {
        sideMenu.classList.remove('open');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeMenu);

    // أنيميشن الظهور المتتالي عند التحميل (Hero Section)
    const revealElements = document.querySelectorAll('.animate-reveal');
    revealElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('reveal-visible');
        }, 300 * index);
    });

    // أنيميشن الظهور عند السكرول (Scroll Reveal)
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.about-visual, .about-text').forEach(el => {
        el.classList.add('animate-reveal');
        scrollObserver.observe(el);
    });

    // سكرول ناعم للينكات
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                closeMenu();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});