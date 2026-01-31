document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer configuration
    // We want to trigger when a slide is mostly visible (threshold > 0.5)
    const options = {
        root: document.querySelector('.scroll-container'),
        threshold: 0.6
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class to current slide
                entry.target.classList.add('active');
            } else {
                // Optional: Remove active class to re-trigger animations when scrolling back
                // Remove this else block if you want animations to only run once
                entry.target.classList.remove('active');
            }
        });
    }, options);

    // Observe all slides
    document.querySelectorAll('.slide').forEach(slide => {
        observer.observe(slide);
    });

    // Mobile Height Fix (100dvh is usually good, but this helps on some browsers)
    const setAppHeight = () => {
        const doc = document.documentElement;
        doc.style.setProperty('--app-height', `${window.innerHeight}px`);
    }
    window.addEventListener('resize', setAppHeight);
    setAppHeight();
});
