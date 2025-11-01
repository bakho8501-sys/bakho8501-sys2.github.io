// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 90;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            nav.classList.remove('active');
        }
    });
});

// Carousel functionality
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselSlide = document.querySelector('.carousel-slide');

// Create multiple slides for carousel effect
const slides = [
    `<div class="chart-image">
        <div class="chart-placeholder">
            <svg width="100%" height="100%" viewBox="0 0 800 400">
                <rect width="800" height="400" fill="#1a1a2e"/>
                <line x1="50" y1="50" x2="50" y2="350" stroke="#333" stroke-width="1"/>
                <line x1="50" y1="350" x2="750" y2="350" stroke="#333" stroke-width="1"/>
                <rect x="100" y="280" width="30" height="70" fill="#00d4ff" opacity="0.8"/>
                <rect x="150" y="250" width="30" height="100" fill="#00d4ff" opacity="0.8"/>
                <rect x="200" y="200" width="30" height="150" fill="#00d4ff" opacity="0.8"/>
                <rect x="250" y="180" width="30" height="170" fill="#00d4ff" opacity="0.8"/>
                <rect x="300" y="150" width="30" height="200" fill="#00d4ff" opacity="0.8"/>
                <rect x="350" y="120" width="30" height="230" fill="#00d4ff" opacity="0.8"/>
                <polyline points="115,315 165,275 215,225 265,185 315,165 365,135" 
                          fill="none" stroke="#00d4ff" stroke-width="3"/>
                <text x="400" y="30" fill="#00d4ff" font-size="24" font-weight="bold">BTC/USDT</text>
                <text x="400" y="60" fill="#fff" font-size="18">$42,350.00</text>
            </svg>
        </div>
    </div>`,
    `<div class="chart-image">
        <div class="chart-placeholder">
            <svg width="100%" height="100%" viewBox="0 0 800 400">
                <rect width="800" height="400" fill="#1a1a2e"/>
                <line x1="50" y1="50" x2="50" y2="350" stroke="#333" stroke-width="1"/>
                <line x1="50" y1="350" x2="750" y2="350" stroke="#333" stroke-width="1"/>
                <rect x="100" y="200" width="30" height="150" fill="#ff4444" opacity="0.8"/>
                <rect x="150" y="220" width="30" height="130" fill="#00d4ff" opacity="0.8"/>
                <rect x="200" y="180" width="30" height="170" fill="#00d4ff" opacity="0.8"/>
                <rect x="250" y="160" width="30" height="190" fill="#00d4ff" opacity="0.8"/>
                <rect x="300" y="140" width="30" height="210" fill="#00d4ff" opacity="0.8"/>
                <rect x="350" y="130" width="30" height="220" fill="#00d4ff" opacity="0.8"/>
                <polyline points="115,275 165,255 215,215 265,175 315,155 365,145" 
                          fill="none" stroke="#00d4ff" stroke-width="3"/>
                <text x="400" y="30" fill="#00d4ff" font-size="24" font-weight="bold">ETH/USDT</text>
                <text x="400" y="60" fill="#fff" font-size="18">$2,580.00</text>
            </svg>
        </div>
    </div>`,
    `<div class="chart-image">
        <div class="chart-placeholder">
            <svg width="100%" height="100%" viewBox="0 0 800 400">
                <rect width="800" height="400" fill="#1a1a2e"/>
                <line x1="50" y1="50" x2="50" y2="350" stroke="#333" stroke-width="1"/>
                <line x1="50" y1="350" x2="750" y2="350" stroke="#333" stroke-width="1"/>
                <rect x="100" y="300" width="30" height="50" fill="#00d4ff" opacity="0.8"/>
                <rect x="150" y="280" width="30" height="70" fill="#00d4ff" opacity="0.8"/>
                <rect x="200" y="260" width="30" height="90" fill="#00d4ff" opacity="0.8"/>
                <rect x="250" y="240" width="30" height="110" fill="#00d4ff" opacity="0.8"/>
                <rect x="300" y="220" width="30" height="130" fill="#00d4ff" opacity="0.8"/>
                <rect x="350" y="200" width="30" height="150" fill="#00d4ff" opacity="0.8"/>
                <polyline points="115,325 165,305 215,285 265,265 315,245 365,225" 
                          fill="none" stroke="#00d4ff" stroke-width="3"/>
                <text x="400" y="30" fill="#00d4ff" font-size="24" font-weight="bold">BNB/USDT</text>
                <text x="400" y="60" fill="#fff" font-size="18">$315.00</text>
            </svg>
        </div>
    </div>`
];

let currentSlide = 0;

function updateCarousel() {
    carouselSlide.innerHTML = slides[currentSlide];
    carouselSlide.style.opacity = '0';
    setTimeout(() => {
        carouselSlide.innerHTML = slides[currentSlide];
        carouselSlide.style.opacity = '1';
    }, 150);
}

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
});

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
});

// Auto-play carousel (optional)
// setInterval(() => {
//     currentSlide = (currentSlide + 1) % slides.length;
//     updateCarousel();
// }, 5000);

// Initialize carousel transition
carouselSlide.style.transition = 'opacity 0.3s ease-in-out';

// Scroll animation for all sections
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    // Hero section is immediately visible
    if (section.id !== 'home') {
        sectionObserver.observe(section);
    } else {
        section.classList.add('visible');
    }
});

// Scroll animation for service cards and other elements
const elementObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, elementObserverOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    elementObserver.observe(card);
});

// Observe explanation content
document.querySelectorAll('.explanation-content > *').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    elementObserver.observe(el);
});

// Button click handlers
document.querySelectorAll('.card-btn, .cta-btn, .download-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Simulate button action
        console.log('Button clicked:', this.textContent.trim());
    });
});

// Header background on scroll and active nav highlight
let lastScroll = 0;
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.backgroundColor = 'rgba(26, 26, 46, 0.98)';
    } else {
        header.style.backgroundColor = 'rgba(26, 26, 46, 0.95)';
    }
    
    // Highlight active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    lastScroll = currentScroll;
});

