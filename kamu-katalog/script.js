/**
 * Initializes a flipbook component with JavaScript-only lazy loading.
 * @param {HTMLElement} bookElement - The main container element for the flipbook ('.flipbook-dmo-book').
 * @param {HTMLElement} sectionElement - The parent section element containing the book and its controls ('.flipbook-dmo-page-styling').
 */
const flipbookDmo = (bookElement, sectionElement) => {
  // --- Constants ---
  const PLACEHOLDER_SRC = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; // 1x1 transparent GIF

  // --- State ---
  let pages = bookElement.querySelectorAll('.flipbook-dmo-page');
  const numPhysicalPages = pages.length;
  const totalPages = numPhysicalPages * 2;
  let currentPageIndex = 0;

  // --- Initial Setup: Intercept Image Loading ---
  pages.forEach((page, pageIndex) => {
    // Set the CSS index variable for animations
    page.style.setProperty('--i', pageIndex);

    const images = page.querySelectorAll('img');
    images.forEach((img, imgIndex) => {
      // Eagerly load the first page's images (cover front and back)
      // You might adjust this if you only want the very first cover image loaded.
      if (pageIndex === 0) {
         // Optionally, you could even prevent the back of the first page (page 2)
         // from loading immediately if the cover should be the *only* thing loaded.
         // Example: if (pageIndex === 0 && img.closest('.flipbook-dmo-front')) { ... }
        return; // Skip the first physical page (cover front/back)
      }

      const originalSrc = img.getAttribute('src');
      if (originalSrc && !originalSrc.startsWith('data:')) { // Avoid processing placeholders if run twice
        img.dataset.originalSrc = originalSrc; // Store original source
        img.setAttribute('src', PLACEHOLDER_SRC); // Set to placeholder
        img.classList.add('js-lazy-loading'); // Add class to mark for loading
         // Optional: Style this class for a loading indicator background
      }
    });

    // Add click listener to flip pages
    page.addEventListener('click', (event) => {
      if (event.target.closest('a')) return; // Allow links to work
      let targetPageIndex = event.target.closest('.flipbook-dmo-back') ? pageIndex : pageIndex + 1;
      setPage(targetPageIndex);
    });
  });


  // --- Core Functions ---

  /**
   * Reveals images for a specific physical page element by setting their src
   * from the stored data-original-src attribute.
   * @param {number} pageIdx - The index of the physical page element (0 to numPhysicalPages - 1).
   */
  const revealImagesForPage = (pageIdx) => {
    if (pageIdx < 0 || pageIdx >= numPhysicalPages) return; // Index out of bounds

    const pageElement = pages[pageIdx];
    if (!pageElement) return;

    // Find images within this page that still need loading
    const imagesToLoad = pageElement.querySelectorAll('img[data-original-src]');

    imagesToLoad.forEach(img => {
      const originalSrc = img.dataset.originalSrc;
      if (originalSrc) {
        img.setAttribute('src', originalSrc); // Set the actual src
        delete img.dataset.originalSrc; // Remove the data attribute marker
        img.classList.remove('js-lazy-loading'); // Remove loading class
        img.classList.add('js-loaded'); // Add loaded class (for styling)

        // Handle potential loading errors
        img.onerror = () => {
            console.error("Error loading image:", originalSrc);
            img.classList.add('js-load-error');
            // Optional: Display a broken image icon or message
        };
      }
    });
  };

  /**
   * Updates the page indicator text.
   * @param {number} currentIdx - The current page index (0 to numPhysicalPages).
   */
  const updatePageIndicator = (currentIdx) => {
    const pageIndicator = sectionElement.querySelector('.flipbook-dmo-page-indicator');
    if (!pageIndicator) return;
    let displayPage = currentIdx === 0 ? 1 : currentIdx * 2;
    pageIndicator.textContent = `${displayPage} / ${totalPages}`;
  };

  /**
   * Sets the current page of the flipbook and triggers image revealing.
   * @param {number} targetIdx - The desired page index to flip to (0 to numPhysicalPages).
   */
  const setPage = (targetIdx) => {
    const newIndex = Math.max(0, Math.min(targetIdx, numPhysicalPages));

    // Reveal images for the pages coming into view
    revealImagesForPage(newIndex - 1); // Page on the left (if applicable)
    revealImagesForPage(newIndex);   // Page on the right

    // Apply the new index to the CSS variable for the flip animation
    bookElement.style.setProperty('--c', newIndex);
    currentPageIndex = newIndex;
    updatePageIndicator(newIndex);
  };

  // --- Control Bindings ---
  const prevBtn = sectionElement.querySelector('.flipbook-dmo-prev-btn');
  const nextBtn = sectionElement.querySelector('.flipbook-dmo-next-btn');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => setPage(currentPageIndex - 1));
    nextBtn.addEventListener('click', () => setPage(currentPageIndex + 1));
  }

  // --- Touch Controls ---
  let touchStartX = 0, touchStartY = 0, touchEndX = 0, touchEndY = 0;
  bookElement.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; touchStartY = e.changedTouches[0].screenY; }, { passive: true });
  bookElement.addEventListener('touchend', e => { touchEndX = e.changedTouches[0].screenX; touchEndY = e.changedTouches[0].screenY; handleSwipe(); }, { passive: true });
  const handleSwipe = () => {
    const deltaX = touchEndX - touchStartX, deltaY = Math.abs(touchEndY - touchStartY);
    if (deltaY < 100) { // Ignore mostly vertical swipes
      if (deltaX < -30) setPage(currentPageIndex + 1); // Swipe Left
      else if (deltaX > 30) setPage(currentPageIndex - 1); // Swipe Right
    }
     touchStartX = 0; touchStartY = 0; touchEndX = 0; touchEndY = 0; // Reset
  };

  // --- Keyboard Controls ---
   document.addEventListener('keydown', (event) => {
     if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA' || event.target.isContentEditable) return;
     const isActive = document.activeElement === bookElement || bookElement.contains(document.activeElement) || document.activeElement === sectionElement || sectionElement.contains(document.activeElement);
     const isBodyActive = document.activeElement === document.body;
     if (isActive || isBodyActive) {
        if (event.key === 'ArrowLeft') setPage(currentPageIndex - 1);
        else if (event.key === 'ArrowRight') setPage(currentPageIndex + 1);
     }
   });

  // --- Responsive Rotation ---
  const adjustRotation = () => {
    const screenWidth = window.innerWidth;
    const isLandscape = window.innerWidth > window.innerHeight;
    let rotation = '1 0 0 12deg'; // Default
    if (isLandscape && screenWidth > 768) rotation = '1 0 0 8deg';
    else if (screenWidth <= 480) rotation = '1 0 0 5deg';
    else if (screenWidth <= 768) rotation = '1 0 0 8deg';
    bookElement.style.rotate = rotation;
  };

  // --- Final Initialization Steps ---
  bookElement.style.setProperty('--c', 0); // Ensure initial state
  updatePageIndicator(0);
  // Reveal images for the *initial* view (page 0 back, page 1 front)
  // Note: Page 0 front/back were likely skipped in the initial loop.
  revealImagesForPage(0); // Reveal page 2 (back of cover)
  revealImagesForPage(1); // Reveal page 3 (front of next physical page)

  adjustRotation();
  window.addEventListener('orientationchange', adjustRotation);
  window.addEventListener('resize', adjustRotation);
};

// --- Global Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  const flipbookSections = document.querySelectorAll('.flipbook-dmo-page-styling');
  flipbookSections.forEach(section => {
    const book = section.querySelector('.flipbook-dmo-book');
    if (book) {
      if (!section.hasAttribute('tabindex')) {
          section.setAttribute('tabindex', '-1'); // For keyboard focus
      }
      flipbookDmo(book, section);
    } else {
      console.warn("Flipbook section found, but missing '.flipbook-dmo-book' child.", section);
    }
  });
});
