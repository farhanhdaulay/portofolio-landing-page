/* ===================================
   FARHAN DAULAY PORTFOLIO - ROBOT THEME
   Interactive JavaScript Module
   =================================== */

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 120 };
        this.particleCount = this.getParticleCount();
        this.connectionDistance = 130;

        this.init();
        this.addEventListeners();
        this.animate();
    }

    getParticleCount() {
        const w = window.innerWidth;
        if (w < 480) return 30;
        if (w < 768) return 50;
        if (w < 1024) return 70;
        return 100;
    }

    init() {
        this.resize();
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(this.createParticle());
        }
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.5 + 0.1,
            hue: Math.random() > 0.8 ? 320 : 195 // Magenta or Cyan
        };
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    addEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.particleCount = this.getParticleCount();
            this.init();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }

    drawParticle(p) {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${p.opacity})`;
        this.ctx.fill();
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.connectionDistance) {
                    const opacity = (1 - dist / this.connectionDistance) * 0.15;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `hsla(195, 100%, 55%, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }

    update() {
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            // Bounce off edges
            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            // Mouse interaction
            if (this.mouse.x !== null) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    p.x += (dx / dist) * force * 2;
                    p.y += (dy / dist) * force * 2;
                }
            }
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.update();
        this.drawConnections();
        this.particles.forEach(p => this.drawParticle(p));
        requestAnimationFrame(() => this.animate());
    }
}

// ===== TYPEWRITER EFFECT =====
class TypewriterEffect {
    constructor(elementId, texts, typeSpeed = 80, deleteSpeed = 40, pauseDuration = 2000) {
        this.element = document.getElementById(elementId);
        this.texts = texts;
        this.typeSpeed = typeSpeed;
        this.deleteSpeed = deleteSpeed;
        this.pauseDuration = pauseDuration;
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;

        this.type();
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];

        if (this.isDeleting) {
            this.currentCharIndex--;
            this.element.textContent = currentText.substring(0, this.currentCharIndex);
        } else {
            this.currentCharIndex++;
            this.element.textContent = currentText.substring(0, this.currentCharIndex);
        }

        let speed = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

        if (!this.isDeleting && this.currentCharIndex === currentText.length) {
            speed = this.pauseDuration;
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
            speed = 500;
        }

        setTimeout(() => this.type(), speed);
    }
}

// ===== NAVBAR =====
class Navbar {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('.section, .hero');

        this.init();
    }

    init() {
        // Scroll effect
        window.addEventListener('scroll', () => this.onScroll());

        // Mobile menu toggle
        this.navToggle.addEventListener('click', () => this.toggleMenu());

        // Close on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('open');
                this.navToggle.classList.remove('active');
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!this.navMenu.contains(e.target) && !this.navToggle.contains(e.target)) {
                this.navMenu.classList.remove('open');
                this.navToggle.classList.remove('active');
            }
        });
    }

    onScroll() {
        // Navbar background
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        // Active section tracking
        let current = '';
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    toggleMenu() {
        this.navMenu.classList.toggle('open');
        this.navToggle.classList.toggle('active');
    }
}

// ===== SCROLL ANIMATIONS =====
class ScrollAnimator {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1
        };

        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Staggered animation for child elements
                    const children = entry.target.parentElement?.querySelectorAll('.glass-card, .section-header');
                    if (children) {
                        children.forEach((child, index) => {
                            setTimeout(() => {
                                child.classList.add('visible');
                            }, index * 100);
                        });
                    }
                }
            });
        }, this.observerOptions);

        // Observe all animatable elements
        const elements = document.querySelectorAll(
            '.section-header, .about-card, .timeline-item, .edu-card, ' +
            '.skill-category, .cert-card, .lang-card, .contact-item, .contact-form-wrapper'
        );

        elements.forEach(el => observer.observe(el));
    }
}

// ===== COUNTER ANIMATION =====
class CounterAnimator {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.animated = false;
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated) {
                    this.animated = true;
                    this.animateAll();
                }
            });
        }, { threshold: 0.5 });

        const statsContainer = document.querySelector('.hero-stats');
        if (statsContainer) observer.observe(statsContainer);
    }

    animateAll() {
        this.counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            this.animateCounter(counter, target);
        });
    }

    animateCounter(element, target) {
        const duration = 2000;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            
            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    }
}

// ===== LANGUAGE BAR ANIMATION =====
class LanguageBarAnimator {
    constructor() {
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target.querySelector('.lang-progress');
                    if (bar) {
                        const width = bar.getAttribute('data-width');
                        setTimeout(() => {
                            bar.style.width = width + '%';
                        }, 300);
                    }
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.lang-card').forEach(card => {
            observer.observe(card);
        });
    }
}

// ===== CONTACT FORM =====
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        const btn = this.form.querySelector('.btn-submit');
        const originalContent = btn.innerHTML;
        
        btn.innerHTML = '<span class="btn-icon">✅</span> Message Transmitted!';
        btn.style.background = 'linear-gradient(135deg, hsl(145, 100%, 35%), hsl(145, 100%, 45%))';
        
        setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.style.background = '';
            this.form.reset();
        }, 3000);
    }
}

// ===== SMOOTH SCROLL =====
class SmoothScroll {
    constructor() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ===== ROBOT IMAGE TILT EFFECT =====
class RobotTilt {
    constructor() {
        this.robotImage = document.getElementById('robotImage');
        if (this.robotImage && window.innerWidth > 768) {
            this.frame = this.robotImage.closest('.robot-frame');
            this.addTiltEffect();
        }
    }

    addTiltEffect() {
        this.frame.addEventListener('mousemove', (e) => {
            const rect = this.frame.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const rotateX = ((e.clientY - centerY) / rect.height) * -10;
            const rotateY = ((e.clientX - centerX) / rect.width) * 10;

            this.frame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        this.frame.addEventListener('mouseleave', () => {
            this.frame.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            this.frame.style.transition = 'transform 0.5s ease-out';
        });

        this.frame.addEventListener('mouseenter', () => {
            this.frame.style.transition = 'none';
        });
    }
}

// ===== SCROLL INDICATOR HIDE =====
class ScrollIndicator {
    constructor() {
        this.indicator = document.getElementById('scrollIndicator');
        if (this.indicator) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 200) {
                    this.indicator.style.opacity = '0';
                    this.indicator.style.pointerEvents = 'none';
                } else {
                    this.indicator.style.opacity = '1';
                    this.indicator.style.pointerEvents = 'auto';
                }
            });
        }
    }
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    // Particle Background
    new ParticleSystem('particleCanvas');

    // Typewriter
    new TypewriterEffect('typewriter', [
        'Telecommunications Engineer',
        '5G/LTE Core Network Specialist',
        'Embedded AI Developer',
        'Cloud & DevOps Engineer',
        'IoT Systems Architect',
        'Project Manager'
    ]);

    // Navigation
    new Navbar();

    // Scroll Animations
    new ScrollAnimator();

    // Counter Animation
    new CounterAnimator();

    // Language Bars
    new LanguageBarAnimator();

    // Contact Form
    new ContactForm();

    // Smooth Scroll
    new SmoothScroll();

    // Robot Tilt Effect
    new RobotTilt();

    // Scroll Indicator
    new ScrollIndicator();

    // Remove loading state
    document.body.style.opacity = '1';
});

// Prevent flash of unstyled content
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease';
