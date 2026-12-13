// Initialize GSAP ScrollTrigger for responsive horizontal timeline
gsap.registerPlugin(ScrollTrigger);

function setupTimeline() {
    const container = document.querySelector(".letron-timeline-container");
    if (!container) return;
    
    // Kill any existing animations
    if (container._timelineTrigger) {
        container._timelineTrigger.kill();
    }
    
    // Calculate horizontal scroll distance
    const contentWidth = container.scrollWidth;
    const viewportWidth = window.innerWidth;
    const distance = contentWidth - viewportWidth;
    
    // Determine if we're on a touch device
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Only create timeline if overflow exists
    if (distance > 0) {
        // Reset position to the END of the timeline
        gsap.set(container, { x: -distance });
        
        // Configure different settings for touch vs non-touch
        if (isTouchDevice) {
            // For touch devices
            container._timelineTrigger = ScrollTrigger.create({
                trigger: document.querySelector(".letron-timeline-body"),
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                    // Calculate the horizontal position based on scroll progress
                    const progress = self.progress;
                    gsap.set(container, { x: -distance + (distance * progress) });
                },
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
                scrub: true,
                invalidateOnRefresh: true,
                fastScrollEnd: true,
                preventOverlaps: true
            });
        } else {
            // For desktop devices
            container._timelineTween = gsap.to(container, { 
                x: 0, 
                ease: "none", 
                paused: true 
            });
            
            container._timelineTrigger = ScrollTrigger.create({
                animation: container._timelineTween,
                trigger: document.querySelector(".letron-timeline-body"),
                start: "top top",
                end: () => "+=" + (distance * 1.5),
                scrub: 1,
                pin: container,
                pinSpacing: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                pinType: "transform"
            });
        }
    }
}

// Set up special handling for touch devices
function initTouchHandling() {
    // Force GSAP to update properly on touch devices
    ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    });
    
    // Add special handling for iOS momentum scrolling
    let touchStartY;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    }, {passive: true});
    
    document.addEventListener('touchmove', function(e) {
        const touchY = e.touches[0].clientY;
        const diff = touchStartY - touchY;
        
        // If we're in a ScrollTrigger section and scrolling significantly
        if (Math.abs(diff) > 5 && ScrollTrigger.isInViewport(".letron-timeline-container")) {
            // This helps ScrollTrigger better track the touch movement
            ScrollTrigger.update();
        }
        
        touchStartY = touchY;
    }, {passive: true});
}

// Initialize everything
document.addEventListener("DOMContentLoaded", function() {
    setupTimeline();
    initTouchHandling();
});

// Handle device orientation changes and resizes
window.addEventListener("orientationchange", function() {
    // Need a short delay after orientation change
    setTimeout(function() {
        ScrollTrigger.refresh();
        setupTimeline();
    }, 200);
});

// Debounced resize handler
let resizeTimer;
window.addEventListener("resize", function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        ScrollTrigger.refresh();
        setupTimeline();
    }, 250);
});