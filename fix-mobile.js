// Mobile Fix Script - Add this to ensure proper mobile responsiveness

// Prevent horizontal scroll
document.documentElement.style.overflowX = 'hidden';
document.body.style.overflowX = 'hidden';
document.body.style.maxWidth = '100vw';
document.body.style.width = '100%';

// Fix all canvas and 3D containers
function fixContainerSizes() {
    const containers = [
        document.getElementById('globe-container'),
        document.getElementById('globe-3d'),
        document.getElementById('avatar-3d-model')
    ];
    
    containers.forEach(container => {
        if (container) {
            const canvas = container.querySelector('canvas');
            if (canvas) {
                const maxWidth = Math.min(container.offsetWidth, window.innerWidth * 0.9);
                canvas.style.maxWidth = maxWidth + 'px';
                canvas.style.width = '100%';
                canvas.style.height = 'auto';
            }
        }
    });
}

// Run on load and resize
window.addEventListener('load', fixContainerSizes);
window.addEventListener('resize', fixContainerSizes);

// Prevent zoom on double tap (iOS)
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);
