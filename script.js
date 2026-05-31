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

    // قفل المنيو عند الضغط على الروابط
    document.querySelectorAll('.side-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // أنيميشن الظهور عند السكرول
    const observerOptions = { threshold: 0.2 };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal-left, .scroll-reveal-right').forEach(el => {
        observer.observe(el);
    });

    // تفعيل السكشن النشط
    window.addEventListener('scroll', () => {
        let current = "";
        const sections = document.querySelectorAll("section");
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        document.querySelectorAll(".nav-item").forEach((li) => {
            li.classList.remove("active");
            if (li.getAttribute("href").includes(current)) {
                li.classList.add("active");
            }
        });
    });
});