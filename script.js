// ===========================
// Particles Animation
// ===========================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(249, 115, 22, ' + (Math.random() * 0.3 + 0.1) + ')';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

const floatKeyframes = `
    @keyframes float {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
        }
        33% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2);
            opacity: 0.6;
        }
        66% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0.8);
            opacity: 0.4;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = floatKeyframes;
document.head.appendChild(styleSheet);

createParticles();

// ===========================
// Navbar Scroll Effect
// ===========================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===========================
// Mobile Navigation Toggle
// ===========================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ===========================
// Smooth Scroll for Anchor Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Carousel Functionality
// ===========================
const carouselContainer = document.getElementById('carousel-container');
const carouselPrev = document.getElementById('carousel-prev');
const carouselNext = document.getElementById('carousel-next');
const carouselDotsContainer = document.getElementById('carousel-dots');

let currentSlide = 0;
let cardsPerView = 4;
let totalCards = 0;
let totalSlides = 0;

function updateCardsPerView() {
    if (window.innerWidth <= 640) {
        cardsPerView = 1;
    } else if (window.innerWidth <= 1024) {
        cardsPerView = 2;
    } else {
        cardsPerView = 4;
    }
}

function initCarousel() {
    updateCardsPerView();
    const cards = carouselContainer.querySelectorAll('.capability-card');
    totalCards = cards.length;
    totalSlides = Math.ceil(totalCards / cardsPerView);

    // Create dots
    carouselDotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        carouselDotsContainer.appendChild(dot);
    }

    updateCarousel();
}

function updateCarousel() {
    const cards = carouselContainer.querySelectorAll('.capability-card');

    // Hide all cards
    cards.forEach(card => {
        card.style.display = 'none';
    });

    // Show cards for current slide
    const startIndex = currentSlide * cardsPerView;
    const endIndex = Math.min(startIndex + cardsPerView, totalCards);

    for (let i = startIndex; i < endIndex; i++) {
        cards[i].style.display = 'flex';
    }

    // Update dots
    const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    // Update grid columns based on visible cards
    const visibleCards = endIndex - startIndex;
    carouselContainer.style.gridTemplateColumns = `repeat(${visibleCards}, 1fr)`;
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    if (currentSlide >= totalSlides) currentSlide = 0;
    updateCarousel();
}

if (carouselPrev && carouselNext) {
    carouselPrev.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
    });

    carouselNext.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
    });
}

// Auto-play carousel
let autoplayInterval = setInterval(() => {
    goToSlide(currentSlide + 1);
}, 5000);

// Pause on hover
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
    });
}

// Initialize carousel on load
window.addEventListener('load', initCarousel);

// Reinitialize on resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        initCarousel();
    }, 250);
});

// ===========================
// Intersection Observer for Scroll Animations
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 80);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
const animatedElements = document.querySelectorAll(
    '.service-card, .benefit-card, .team-member, .value-item, .about-paragraph, ' +
    '.founder-highlight, .contact-form-container, .contact-info, .job-item, .apply-info, .capability-card'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// ===========================
// Active Navigation Link
// ===========================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===========================
// Contact Form Handling
// ===========================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            company: document.getElementById('company').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value,
            budget: document.getElementById('budget').value,
            timeline: document.getElementById('timeline').value
        };

        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = '✓ Message Sent Successfully!';
            submitBtn.style.background = '#10B981';
            submitBtn.style.opacity = '1';

            // Show success animation
            submitBtn.style.transform = 'scale(1.05)';
            setTimeout(() => {
                submitBtn.style.transform = 'scale(1)';
            }, 200);

            // Reset form
            contactForm.reset();

            // Reset button after 4 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 4000);

            // Log form data (replace with actual backend call)
            console.log('Form submitted:', formData);

            // You can send this data to your backend here
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // });

        }, 1500);
    });
}

// ===========================
// Parallax Effect for Hero
// ===========================
const heroGradient = document.querySelector('.hero-gradient');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (heroGradient && scrolled < window.innerHeight) {
        heroGradient.style.transform = `translateY(${scrolled * 0.4}px)`;
        heroGradient.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// ===========================
// Glassmorphism Card 3D Tilt Effect
// ===========================
const glassCards = document.querySelectorAll('.glass-card');

glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ===========================
// Staggered Animation for Trust Badges
// ===========================
const trustBadges = document.querySelectorAll('.trust-badge');

trustBadges.forEach((badge, index) => {
    badge.style.animation = `fadeIn 0.6s ease-out ${index * 0.1}s forwards`;
    badge.style.opacity = '0';
});

// Add fadeIn keyframes if not already in CSS
const fadeInKeyframes = `
    @keyframes fadeInTrust {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

const trustStyleSheet = document.createElement('style');
trustStyleSheet.textContent = fadeInKeyframes;
document.head.appendChild(trustStyleSheet);

// ===========================
// Loading Animation
// ===========================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ===========================
// Email Link Analytics (Optional)
// ===========================
const emailLinks = document.querySelectorAll('a[href^="mailto:"]');

emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const email = link.getAttribute('href').replace('mailto:', '');
        console.log('Email link clicked:', email);

        // Track with analytics if needed
        // gtag('event', 'email_click', { email: email });
    });
});

// ===========================
// Smooth Section Transitions
// ===========================
const observerForSections = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.05,
    rootMargin: '0px'
});

const allSections = document.querySelectorAll('section');
allSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
    observerForSections.observe(section);
});

// ===========================
// Console Branding
// ===========================
console.log(
    '%cKVVR Tech',
    'font-size: 32px; font-weight: 900; color: #F97316; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);'
);
console.log(
    '%cBuild. Modernize. Scale.',
    'font-size: 18px; font-weight: 600; color: #0A2540;'
);
console.log(
    '%c✓ Website loaded successfully',
    'font-size: 14px; color: #10B981; font-weight: 600;'
);
console.log(
    '%cInterested in joining our team? Email us at hr@kvvrtech.com',
    'font-size: 12px; color: #6B7280; font-style: italic;'
);

// ===========================
// Performance Monitoring
// ===========================
window.addEventListener('load', () => {
    if (window.performance) {
        const loadTime = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
        console.log(`⚡ Page loaded in ${loadTime}ms`);
    }
});
