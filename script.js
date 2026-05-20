// =========================================
// MOBILE MENU TOGGLE
// =========================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// =========================================
// SCROLL TO SECTION
// =========================================

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// =========================================
// SCROLL ANIMATIONS - FADE IN
// =========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all service cards and about section
document.querySelectorAll('.service-card, .about, .cta').forEach(element => {
    element.classList.add('fade-in-on-scroll');
    observer.observe(element);
});

// =========================================
// PARALLAX EFFECT ON HERO
// =========================================

const heroSection = document.querySelector('.hero');
const heroBg = document.querySelector('.hero-bg-img');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    
    if (heroBg && scrollPosition < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// =========================================
// NAVBAR SCROLL EFFECT
// =========================================

const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.background = 'rgba(10, 14, 39, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0, 212, 255, 0.1)';
    } else {
        header.style.background = 'rgba(10, 14, 39, 0.95)';
        header.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// =========================================
// SERVICE CARD HOVER ANIMATION
// =========================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        serviceCards.forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.6';
                c.style.transform = 'scale(0.95)';
            }
        });
    });
    
    card.addEventListener('mouseleave', function() {
        serviceCards.forEach(c => {
            c.style.opacity = '1';
            c.style.transform = 'scale(1)';
        });
    });
});

// =========================================
// BUTTON RIPPLE EFFECT
// =========================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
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
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// =========================================
// ACTIVE NAV LINK ON SCROLL
// =========================================

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// =========================================
// SMOOTH SCROLL FOR ALL LINKS
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// =========================================
// PAGE LOAD ANIMATION
// =========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
});

// =========================================
// BOOKING FORM - WHATSAPP INTEGRATION
// =========================================

function handleBookingSubmit(event, packName) {
    event.preventDefault();
    
    // Get the form element
    const form = event.target;
    
    // Get form values
    const firstName = form.querySelector('input[name="firstName"]').value.trim();
    const lastName = form.querySelector('input[name="lastName"]').value.trim();
    const postName = form.querySelector('input[name="postName"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    
    // Validate all fields are filled
    if (!firstName || !lastName || !postName || !email) {
        alert('Veuillez remplir tous les champs du formulaire.');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Veuillez entrer une adresse email valide.');
        return;
    }
    
    // Create the WhatsApp message
    const message = `Bonjour,\n\nJe souhaite effectuer une réservation.\n\nNom: ${firstName}\nNom de Publication: ${postName}\nPrénom: ${lastName}\nForfait Sélectionné: ${packName}\nEmail: ${email}`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Phone number (WhatsApp format: country code + number)
    const phoneNumber = '243822050646';
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Optional: Reset the form after submission
    form.reset();
    
    // Optional: Show success message
    console.log('Booking submitted successfully. Opening WhatsApp...');
}

// =========================================
// OBSERVE BOOKING CARDS FOR ANIMATIONS
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    const bookingCards = document.querySelectorAll('.package-card');
    bookingCards.forEach(card => {
        card.classList.add('fade-in-on-scroll');
        observer.observe(card);
    });
});

// =========================================
// TEXT REVEAL ANIMATION ON SCROLL
// =========================================

const revealElements = document.querySelectorAll('.about-title, .services-title, .cta h2');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInLeft 0.8s ease-out';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

revealElements.forEach(el => revealObserver.observe(el));

// =========================================
// GLOW EFFECT ON MOUSE MOVE
// =========================================

document.addEventListener('mousemove', (e) => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
            btn.style.setProperty('--mouse-x', x + 'px');
            btn.style.setProperty('--mouse-y', y + 'px');
        }
    });
});

// =========================================
// CONSOLE WELCOME MESSAGE
// =========================================

console.log('%c🎵 Bienvenue sur Infinity Records 🎵', 'color: #00d4ff; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px cyan;');
console.log('%cStudio d\'Enregistrement Professionnel', 'color: #00d4ff; font-size: 14px;');

// =========================================
// PRELOAD IMAGES
// =========================================

function preloadImages() {
    const images = [
        'images/logo.png',
        'images/studio-main.jpg',
        'images/about.jpg'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', preloadImages);
} else {
    preloadImages();
}

// =========================================
// PERFORMANCE: LAZY LOADING FOR IMAGES
// =========================================

if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-lazy]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.lazy;
                img.removeAttribute('data-lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// =========================================
// DYNAMIC YEAR IN FOOTER
// =========================================

const currentYear = new Date().getFullYear();
const footerBottom = document.querySelector('.footer-bottom');

if (footerBottom) {
    const yearText = footerBottom.textContent;
    footerBottom.textContent = yearText.replace('2024', currentYear);
}
