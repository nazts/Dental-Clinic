/* ================================================
   Bright Smile Dental - Main JavaScript
   Production-ready, optimized
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Navbar scroll effect ───
    const navbar = document.getElementById('navbar');
    const navBrandText = document.getElementById('navBrandText');
    const navLinks = document.querySelectorAll('.nav-link');
    const bars = [
        document.getElementById('bar1'),
        document.getElementById('bar2'),
        document.getElementById('bar3')
    ];

    const updateNavbar = () => {
        const isScrolled = window.scrollY > 50;
        navbar.classList.toggle('nav-scrolled', isScrolled);
    };

    // Use passive listener for better scroll performance
    window.addEventListener('scroll', updateNavbar, { passive: true });

    // Run once on load in case page is already scrolled (e.g. refresh)
    updateNavbar();

    // ─── Mobile menu toggle ───
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const bar1 = bars[0];
    const bar2 = bars[1];
    const bar3 = bars[2];
    let menuOpen = false;

    const toggleMenu = (open) => {
        menuOpen = open;
        mobileMenu.classList.toggle('hidden', !open);
        bar1.style.transform = open ? 'rotate(45deg) translate(4px, 4px)' : '';
        bar2.style.opacity = open ? '0' : '1';
        bar3.style.transform = open ? 'rotate(-45deg) translate(4px, -4px)' : '';
        bar3.style.width = open ? '1.5rem' : '1rem';
    };

    menuBtn.addEventListener('click', () => toggleMenu(!menuOpen));

    // Close mobile menu on link click
    document.querySelectorAll('.mob-link').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (menuOpen && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            toggleMenu(false);
        }
    });

    // ─── Hero staggered fade-in ───
    window.addEventListener('load', () => {
        document.querySelectorAll('.hero-fade').forEach((el, i) => {
            setTimeout(() => el.classList.add('show'), 300 + i * 200);
        });
    });

    // ─── Scroll reveal (Intersection Observer) ───
    if ('IntersectionObserver' in window) {
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

        // ─── Counter animation ───
        let counterDone = false;
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counterDone) {
                    counterDone = true;
                    document.querySelectorAll('.counter').forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const duration = 2000;
                        const start = performance.now();

                        const animate = (now) => {
                            const progress = Math.min((now - start) / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            counter.textContent = Math.floor(eased * target).toLocaleString();
                            if (progress < 1) {
                                requestAnimationFrame(animate);
                            } else {
                                counter.textContent = target.toLocaleString();
                            }
                        };

                        requestAnimationFrame(animate);
                    });
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));
    } else {
        // Fallback: show everything immediately for older browsers
        document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
        document.querySelectorAll('.counter').forEach(counter => {
            counter.textContent = (+counter.getAttribute('data-target')).toLocaleString();
        });
    }

    // ─── Smooth scroll for anchor links (enhanced) ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
