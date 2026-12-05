document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('galleryContainer');
    const track = document.getElementById('galleryTrack');

    function handleHorizontalScroll() {
        if (!container || !track) return;

        const containerRect = container.getBoundingClientRect();
        const containerTop = containerRect.top;
        const maxVerticalScroll = container.offsetHeight - window.innerHeight;

        if (maxVerticalScroll <= 0) return;

        let progress = -containerTop / maxVerticalScroll;
        progress = Math.max(0, Math.min(1, progress));

        const maxTranslateX = Math.max(0, track.scrollWidth - window.innerWidth);
        const stepSize = window.innerWidth * 0.5;
        const totalSteps = Math.max(1, Math.round(maxTranslateX / stepSize));
        const currentStep = Math.round(progress * totalSteps);

        const translateX = Math.min(maxTranslateX, currentStep * stepSize);

        track.style.transform = `translate3d(-${translateX}px, 0, 0)`;
    }

    window.addEventListener('scroll', () => {
        window.requestAnimationFrame(handleHorizontalScroll);
    }, { passive: true });

    window.addEventListener('resize', handleHorizontalScroll);
    handleHorizontalScroll();
});