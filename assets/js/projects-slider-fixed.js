// FIXED GSAP Horizontal Slider for Projects Section
// Fixes:
// 1. Title "Selected Projects" clipping
// 2. Last card reaches center before ending
// 3. Footer not overlapping

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    const projectsSection = document.querySelector('.projects');
    const projectsWrapper = document.querySelector('.projects-wrapper');
    const projectsTrack = document.querySelector('.projects-track');
    const projectCards = document.querySelectorAll('.project-card');

    if (!projectsSection || !projectsWrapper || !projectsTrack || projectCards.length === 0) {
        console.error('Projects slider: Required elements not found');
        return;
    }

    function calculateDimensions() {
        const cardWidth = projectCards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--space-xl')) || 48;
        const viewportWidth = window.innerWidth;

        // Calculate total width of all cards including gaps between them
        // Formula: (card1 + gap + card2 + gap + card3 + ... + lastCard)
        const totalWidth = cardWidth * projectCards.length + gap * (projectCards.length - 1);

        // Calculate scroll distance so LAST CARD CENTER reaches VIEWPORT CENTER
        // Last card position = totalWidth - cardWidth (start of last card)
        // We want: (last card center) = (viewport center)
        // So: totalWidth - (cardWidth/2) - (viewportWidth/2) = scrollDistance
        const scrollDistance = totalWidth - (cardWidth / 2) - (viewportWidth / 2);

        return { scrollDistance, cardWidth, gap };
    }

    const { scrollDistance } = calculateDimensions();

    // Set section height = scrollDistance (no extra space)
    // This prevents white space after slider ends
    projectsSection.style.height = `${scrollDistance}px`;

    // Create GSAP timeline with ScrollTrigger
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: projectsSection,
            pin: projectsWrapper,  // Pin the wrapper, not the whole section
            pinSpacing: true,      // Keep space reserved so footer doesn't overlap
            start: 'top top',
            end: `+=${scrollDistance}`,
            scrub: 1,  // Smooth scrubbing
            snap: {
                snapTo: 1 / (projectCards.length - 1),  // Snap to each card
                duration: { min: 0.3, max: 0.6 },
                ease: 'power1.inOut'
            },
            onUpdate: (self) => {
                // Update card opacity based on active index
                const progress = self.progress;
                const activeIndex = Math.round(progress * (projectCards.length - 1));

                projectCards.forEach((card, i) => {
                    const distance = Math.abs(i - activeIndex);

                    if (distance === 0) {
                        // Active card: full opacity and scale
                        gsap.to(card, { opacity: 1, scale: 1, duration: 0.3 });
                    } else if (distance === 1) {
                        // Adjacent cards: slightly faded
                        gsap.to(card, { opacity: 0.6, scale: 0.95, duration: 0.3 });
                    } else {
                        // Distant cards: more faded
                        gsap.to(card, { opacity: 0.3, scale: 0.9, duration: 0.3 });
                    }
                });
            }
        },
        id: 'projects-scroll'
    });

    // Animate track moving left
    tl.to(projectsTrack, {
        x: -scrollDistance,
        ease: 'none'
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const { scrollDistance: newScrollDistance } = calculateDimensions();
            projectsSection.style.height = `${newScrollDistance}px`;
            ScrollTrigger.refresh();
        }, 150);
    });
});
