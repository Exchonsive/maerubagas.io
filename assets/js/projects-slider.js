// Projects Slider - Smooth Card-by-Card Scroll
// Handles horizontal scrolling within the projects section

class ProjectsSlider {
    constructor() {
        try {
            this.projectsSection = document.querySelector('.projects');
            this.projectsTrack = document.querySelector('.projects-track');
            this.projectCards = document.querySelectorAll('.project-card');

            if (!this.projectsSection || !this.projectsTrack || this.projectCards.length === 0) {
                console.log('ProjectsSlider: Missing required elements');
                return;
            }

            this.currentIndex = 0;
            this.snapDistance = 0;
            this.scrollLength = 0;
            this.sectionHeight = 0;

            this.init();
            console.log('ProjectsSlider initialized with', this.projectCards.length, 'cards');
        } catch (e) {
            console.error('ProjectsSlider init error:', e);
        }
    }

    init() {
        this.updateMetrics();
        this.updateTrackPosition();

        // Resize handler
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.updateMetrics();
                this.updateTrackPosition();
            }, 100);
        });

        // Scroll handler
        let ticking = false;
        if (typeof lenis !== 'undefined' && lenis) {
            lenis.on('scroll', (state) => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        this.handleScroll(state);
                        ticking = false;
                    });
                    ticking = true;
                }
            });
        } else {
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        this.handleScroll({ scroll: window.scrollY });
                        ticking = false;
                    });
                    ticking = true;
                }
            });
        }

        // Card hover effects
        this.projectCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                this.scrollToCard(index);
            });
        });
    }

    updateMetrics() {
        requestAnimationFrame(() => {
            const cardWidth = this.projectCards[0].getBoundingClientRect().width;
            const computedStyle = getComputedStyle(document.documentElement);
            const gap = parseFloat(computedStyle.getPropertyValue('--space-xl')) || 40;

            this.snapDistance = cardWidth + gap;
            this.scrollLength = Math.max(0, (this.projectCards.length - 1) * this.snapDistance);
            this.sectionHeight = this.scrollLength + window.innerHeight;

            this.projectsSection.style.height = `${this.sectionHeight}px`;
            this.projectsTrack.style.width = `${this.projectCards.length * this.snapDistance}px`;
        });
    }

    updateTrackPosition() {
        const targetX = -this.currentIndex * this.snapDistance;

        if (typeof gsap !== 'undefined') {
            gsap.set(this.projectsTrack, { x: targetX });
        } else {
            this.projectsTrack.style.transform = `translateX(${targetX}px)`;
        }
    }

    handleScroll(state) {
        const currentScrollY = state.scroll || state.y || window.scrollY;
        const sectionTop = this.projectsSection.offsetTop;
        const sectionBottom = sectionTop + this.projectsSection.offsetHeight;
        const windowHeight = window.innerHeight;

        // Check if we're in the projects section
        const inSection = currentScrollY >= sectionTop && currentScrollY < sectionBottom - windowHeight;

        if (inSection) {
            const scrollProgress = (currentScrollY - sectionTop) / this.scrollLength;
            const clampedProgress = Math.max(0, Math.min(1, scrollProgress));

            // Snap to closest card
            const totalCards = this.projectCards.length;
            const targetIndex = Math.min(
                Math.round(clampedProgress * (totalCards - 1)),
                totalCards - 1
            );

            if (targetIndex !== this.currentIndex) {
                this.scrollToCard(targetIndex);
                this.currentIndex = targetIndex;
            }
        }

        this.updateCardStyles();
    }

    scrollToCard(index) {
        const targetX = -index * this.snapDistance;

        if (typeof gsap !== 'undefined') {
            gsap.to(this.projectsTrack, {
                x: targetX,
                duration: 0.6,
                ease: 'power2.out'
            });
        } else {
            this.projectsTrack.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
            this.projectsTrack.style.transform = `translateX(${targetX}px)`;
        }

        this.currentIndex = index;
    }

    updateCardStyles() {
        this.projectCards.forEach((card, i) => {
            if (i === this.currentIndex) {
                card.classList.add('active');
                card.style.opacity = '1';
                card.style.filter = 'brightness(1)';
                card.style.transform = 'scale(1)';
            } else {
                card.classList.remove('active');
                card.style.opacity = '0.8';
                card.style.filter = 'brightness(0.7)';
                card.style.transform = 'scale(0.92)';
            }
        });
    }
}

// Initialize when DOM is ready
let sliderInitialized = false;

function initProjectsSlider() {
    if (sliderInitialized) return;

    if (!document.querySelector('.projects') || !document.querySelector('.projects-track')) {
        return;
    }

    // Wait a bit for layout to be ready
    setTimeout(() => {
        new ProjectsSlider();
        sliderInitialized = true;
    }, 100);
}

// Try to initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectsSlider);
} else {
    initProjectsSlider();
}
