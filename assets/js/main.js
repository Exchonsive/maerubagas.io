// Initialize Lenis smooth scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Smooth scroll behavior with Lenis
document.addEventListener('DOMContentLoaded', () => {
    // Enhanced smooth scroll for navigation links using Lenis
    const navLinks = document.querySelectorAll('.nav-link, [data-scroll]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                lenis.scrollTo(targetSection, {
                    offset: -80,
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            }
        });
    });

    // Active nav link on scroll with smooth transitions
    const sections = document.querySelectorAll('section[id]');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -60% 0px'
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                // Remove active class from all nav links with transition
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    link.style.opacity = '0.7';
                });

                // Add active class to current nav link
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                    activeLink.style.opacity = '1';
                }
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Enhanced navbar background on scroll with blur effect
    const nav = document.querySelector('.nav');

    lenis.on('scroll', ({ scroll }) => {
        if (scroll > 50) {
            nav.style.background = 'rgba(10, 10, 10, 0.98)';
            nav.style.backdropFilter = 'blur(16px)';
            nav.style.boxShadow = '0 1px 0 rgba(255, 255, 255, 0.05)';
        } else {
            nav.style.background = 'linear-gradient(to bottom, rgba(10, 10, 10, 0.95), transparent)';
            nav.style.backdropFilter = 'blur(8px)';
            nav.style.boxShadow = 'none';
        }
    });

    // Section reveal animation (clip-path wipe effect)
    const revealSections = document.querySelectorAll('section:not(#home)');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('section-reveal')) {
                entry.target.classList.add('section-reveal');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    revealSections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Smooth fade-in animation for elements with better timing
    const fadeElements = document.querySelectorAll('.about-text p, .link-primary');

    const fadeObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserverCallback = (entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                setTimeout(() => {
                    entry.target.classList.add('animated');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
            }
        });
    };

    const fadeObserver = new IntersectionObserver(fadeObserverCallback, fadeObserverOptions);

    fadeElements.forEach((element) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
        fadeObserver.observe(element);
    });

    // Project cards animation - removed (using horizontal scroll instead)

    // Timeline items animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains('timeline-animated')) {
                setTimeout(() => {
                    entry.target.classList.add('timeline-animated');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    });

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
        timelineObserver.observe(item);
    });

    // Education cards animation
    const educationCards = document.querySelectorAll('.education-card');
    const educationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains('education-animated')) {
                setTimeout(() => {
                    entry.target.classList.add('education-animated');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    });

    educationCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.98)';
        card.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
        educationObserver.observe(card);
    });

    // Parallax effect for hero section with Lenis
    const heroContent = document.querySelector('.hero-content');

    lenis.on('scroll', ({ scroll }) => {
        if (window.innerWidth > 768 && heroContent && scroll < window.innerHeight) {
            const translateY = scroll * 0.3;
            const opacity = 1 - (scroll / window.innerHeight) * 0.5;
            heroContent.style.transform = `translateY(${translateY}px)`;
            heroContent.style.opacity = opacity;
        }
    });

    // Horizontal scroll for projects section - pinned scroll (alche.studio style)
    const projectsSection = document.querySelector('.projects');
    const projectsTrack = document.querySelector('.projects-track');
    const projectsWrapper = document.querySelector('.projects-wrapper');

    if (projectsSection && projectsTrack && projectsWrapper && window.innerWidth > 768) {
        // Calculate total scroll distance needed for horizontal movement
        const calculateScrollDistance = () => {
            const trackWidth = projectsTrack.scrollWidth;
            const viewportWidth = window.innerWidth;
            return trackWidth - viewportWidth;
        };

        let scrollDistance = calculateScrollDistance();

        // Set section height to create scroll space (height = horizontal scroll distance + viewport height)
        projectsSection.style.height = `${scrollDistance + window.innerHeight}px`;

        // Update on resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (window.innerWidth > 768) {
                    scrollDistance = calculateScrollDistance();
                    projectsSection.style.height = `${scrollDistance + window.innerHeight}px`;
                } else {
                    projectsSection.style.height = 'auto';
                }
            }, 150);
        });

        // Scroll animation
        lenis.on('scroll', ({ scroll }) => {
            const sectionTop = projectsSection.offsetTop;
            const sectionHeight = projectsSection.offsetHeight;
            const windowHeight = window.innerHeight;

            // Check if we're within the section bounds
            const inSection = scroll >= sectionTop && scroll <= sectionTop + sectionHeight - windowHeight;

            if (inSection) {
                // Calculate scroll progress within the section
                const scrollProgress = scroll - sectionTop;
                const maxScroll = scrollDistance;
                const progress = Math.min(scrollProgress / maxScroll, 1);

                // Apply horizontal translation with smooth easing
                const translateX = -scrollDistance * progress;
                projectsTrack.style.transform = `translateX(${translateX}px)`;
                
                // Optional: Add slight opacity fade to cards at the edges
                const cards = projectsTrack.querySelectorAll('.project-card');
                cards.forEach((card, index) => {
                    const cardLeft = card.offsetLeft;
                    const cardRight = cardLeft + card.offsetWidth;
                    const viewportLeft = -translateX;
                    const viewportRight = viewportLeft + window.innerWidth;
                    
                    // Calculate visibility
                    const isVisible = cardRight > viewportLeft && cardLeft < viewportRight;
                    
                    if (isVisible) {
                        // Calculate how centered the card is
                        const cardCenter = cardLeft + card.offsetWidth / 2;
                        const viewportCenter = viewportLeft + window.innerWidth / 2;
                        const distanceFromCenter = Math.abs(cardCenter - viewportCenter);
                        const maxDistance = window.innerWidth / 2;
                        const centerProgress = 1 - Math.min(distanceFromCenter / maxDistance, 1);
                        
                        // Apply subtle scale and opacity based on position
                        const scale = 0.95 + (centerProgress * 0.05);
                        const opacity = 0.7 + (centerProgress * 0.3);
                        
                        card.style.transform = `scale(${scale})`;
                        card.style.opacity = opacity;
                        card.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
                    }
                });
            }
        });
    }

    // Skill items entrance animation - smooth
    const skillItems = document.querySelectorAll('.skill-item');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains('skill-animated')) {
                setTimeout(() => {
                    entry.target.classList.add('skill-animated');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
        skillObserver.observe(item);
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Keyboard navigation accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Log page load time (development only)
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${Math.round(loadTime)}ms`);
});
