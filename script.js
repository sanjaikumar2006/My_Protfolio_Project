document.addEventListener('DOMContentLoaded', () => {
    // Custom Glow Cursor
    const cursor = document.getElementById('cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Cursor Expansion on Interactive Elements
    const interactiveElements = document.querySelectorAll('a, button, .social-icon, .tech-item, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '150px';
            cursor.style.height = '150px';
            cursor.style.background = 'radial-gradient(circle, rgba(0, 210, 255, 0.2) 0%, rgba(0, 210, 255, 0) 70%)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '300px';
            cursor.style.height = '300px';
            cursor.style.background = 'radial-gradient(circle, rgba(0, 210, 255, 0.1) 0%, rgba(0, 210, 255, 0) 70%)';
        });
    });

    // Scroll Reveal Animation with Lower Threshold for Mobile
    const sections = document.querySelectorAll('.scroll-reveal');
    const observerOptions = {
        threshold: 0.1, // Reveal earlier when only 10% is visible
        rootMargin: '0px 0px -50px 0px' // Reveal before it completely enters
    };


    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Parallax Effect for Section Titles
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const titles = document.querySelectorAll('.vertical-title-outline');
        
        titles.forEach(title => {
            const speed = 0.5;
            const yPos = (scrolled * speed) % 100;
            // Only apply on vertical titles
            if (window.innerWidth > 992) {
                // Subtle oscillation or movement
                // title.style.transform = `rotate(180deg) translateY(${yPos}px)`;
            }
        });
    });

    // Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const sendBtn = document.getElementById('send-btn');
            const originalText = sendBtn.innerText;
            
            sendBtn.innerText = 'MESSAGE SENT!';
            sendBtn.style.background = '#4CAF50';
            sendBtn.style.color = '#fff';
            
            contactForm.reset();
            
            setTimeout(() => {
                sendBtn.innerText = originalText;
                sendBtn.style.background = 'var(--accent-color)';
                sendBtn.style.color = 'var(--bg-color)';
            }, 3000);
        });
    }
});

