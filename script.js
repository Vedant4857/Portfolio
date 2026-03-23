/* ======================================================
   VEDANT SHEKHAR — PORTFOLIO JAVASCRIPT
   
   This file handles:
   1. Particle background animation (canvas)
   2. Typing effect on hero subtitle
   3. Scroll-triggered fade-in animations
   4. Navbar styling on scroll
   5. Mobile hamburger menu
   6. Stat counter animation
   7. Smooth scrolling for nav links

   Everything is well-commented so you can easily modify!
   ====================================================== */

// ===== Wait for DOM to load =====
document.addEventListener('DOMContentLoaded', () => {

    // ===== 1. PARTICLE BACKGROUND =====
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    // Resize canvas to fill hero section  
    function resizeCanvas() {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create a particle object
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2.5 + 0.5,       // dot size (0.5 to 3)
            speedX: (Math.random() - 0.5) * 0.4,    // horizontal drift
            speedY: (Math.random() - 0.5) * 0.4,    // vertical drift
            opacity: Math.random() * 0.5 + 0.1       // transparency
        };
    }

    // Initialize particles (adjust count for performance)
    const PARTICLE_COUNT = 80;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle());
    }

    // Draw and animate particles
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, i) => {
            // Draw dot
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
            ctx.fill();

            // Move particle
            p.x += p.speedX;
            p.y += p.speedY;

            // Wrap around edges
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            // Draw connecting lines between nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    // ===== 2. TYPING EFFECT =====
    // Change these phrases to update what gets typed in the hero!
    const phrases = [
        'AI & ML Engineer',
        'Full Stack Developer',
        'Problem Solver',
        'Open Source Contributor',
        'System Designer'
    ];

    const typingEl = document.getElementById('typingText');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            // Remove one character
            typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            // Add one character
            typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        // Finished typing the phrase
        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000; // pause at end
            isDeleting = true;
        }

        // Finished deleting the phrase
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length; // next phrase
            typingSpeed = 300;
        }

        setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();


    // ===== 3. SCROLL ANIMATIONS (IntersectionObserver) =====
    // Elements with class "animate-on-scroll" will fade in when visible
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,   // trigger when 10% visible
        rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));


    // ===== 4. NAVBAR ON SCROLL =====
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // ===== 5. MOBILE HAMBURGER MENU =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });


    // ===== 6. STAT COUNTER ANIMATION =====
    // Numbers in the hero section count up when they become visible
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsDone = false;

    function animateStats() {
        if (statsDone) return;

        statNumbers.forEach(stat => {
            const target = parseFloat(stat.getAttribute('data-target'));
            const isDecimal = target % 1 !== 0;
            const duration = 1500; // ms
            const startTime = performance.now();

            function updateNumber(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease-out curve for smooth animation
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = target * eased;

                stat.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    stat.textContent = isDecimal ? target.toFixed(2) : target;
                }
            }

            requestAnimationFrame(updateNumber);
        });

        statsDone = true;
    }

    // Trigger stat animation when hero stats are visible
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }


    // ===== 7. SMOOTH SCROLL FOR NAV LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
