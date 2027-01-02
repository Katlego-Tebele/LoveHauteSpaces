// ==========================
// LOVE HAUTE SPACES - JAVASCRIPT
// ==========================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================
    // NAVIGATION
    // ==========================
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);

    // ==========================
    // GALLERY
    // ==========================

    const galleryGrid = document.getElementById('galleryGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Gallery images data - organized by category
    const galleryImages = [
        // Upholstered Furniture - Headboards
        { src: 'images/headboard-1.jpeg', category: 'upholstered', alt: 'Elegant Upholstered Headboard 1' },
        { src: 'images/headboard-2.jpeg', category: 'upholstered', alt: 'Elegant Upholstered Headboard 2' },
        { src: 'images/headboad.jpeg', category: 'upholstered', alt: 'Elegant Upholstered Headboard 3' },
        { src: 'images/headboad2.jpeg', category: 'upholstered', alt: 'Elegant Upholstered Headboard 4' },
        { src: 'images/gallery/Headboards.jpeg', category: 'upholstered', alt: 'Beautiful Headboard Design' },
        
        // Upholstered Furniture - Ottomans
        { src: 'images/ottoman-1.jpeg', category: 'upholstered', alt: 'Stylish Ottoman 1' },
        { src: 'images/ottoman-2.jpeg', category: 'upholstered', alt: 'Stylish Ottoman 2' },
        { src: 'images/ottoman-3.jpeg', category: 'upholstered', alt: 'Stylish Ottoman 3' },
        { src: 'images/gallery/ottamans.webp', category: 'upholstered', alt: 'Elegant Ottoman Collection' },
        
        // Upholstered Furniture - Side Tables
        { src: 'images/bedside-table.jpeg', category: 'upholstered', alt: 'Modern Side Table 1' },
        { src: 'images/bedside-table-2.jpeg', category: 'upholstered', alt: 'Modern Side Table 2' },
        { src: 'images/bedside-table-3.jpeg', category: 'upholstered', alt: 'Modern Side Table 3' },
        { src: 'images/gallery/sidetatble.jpg', category: 'upholstered', alt: 'Contemporary Side Table' },
        
        // Upholstered Furniture - Chest of Drawers
        { src: 'images/chest-of-drawers-1.jpeg', category: 'upholstered', alt: 'Chest of Drawers 1' },
        { src: 'images/chest-of-drawers-2.jpeg', category: 'upholstered', alt: 'Chest of Drawers 2' },
        { src: 'images/chest-of-drawers-3.jpeg', category: 'upholstered', alt: 'Chest of Drawers 3' },
        { src: 'images/gallery/chestofdrawers.jpeg', category: 'upholstered', alt: 'Stylish Chest of Drawers' },
        { src: 'images/gallery/drawer-1.jpg', category: 'upholstered', alt: 'Modern Drawer Design' },
        
        // Kitchens
        { src: 'images/kitchen-1.jpeg', category: 'kitchens', alt: 'Custom Kitchen Cabinetry' },
        { src: 'images/kitchens.jpg', category: 'kitchens', alt: 'Modern Kitchen Design' },
        { src: 'images/gallery/Kitchens.jpeg', category: 'kitchens', alt: 'Beautiful Kitchen Installation' },
        
        // Bathroom Vanities
        { src: 'images/bathroom-1.jpeg', category: 'bathroom', alt: 'Bathroom Vanity Unit 1' },
        { src: 'images/bathroom-2.jpeg', category: 'bathroom', alt: 'Bathroom Vanity Unit 2' },
        { src: 'images/gallery/bathroomvanitity.webp', category: 'bathroom', alt: 'Elegant Bathroom Vanity' },
        
        // Custom Cabinets (TV Stands, Office Cabinets)
        { src: 'images/gallery/TVStands.jpeg', category: 'cabinets', alt: 'Modern TV Stand' },
        { src: 'images/gallery/OfficeCabinets.jpg', category: 'cabinets', alt: 'Custom Office Cabinet' },
        
        // Wardrobes
        { src: 'images/wardrobe-1.jpeg', category: 'wardrobes', alt: 'Custom Wardrobe Design 1' },
        { src: 'images/wardrobe-2.jpeg', category: 'wardrobes', alt: 'Custom Wardrobe Design 2' },
        { src: 'images/gallery/wardrobe-1.jpg', category: 'wardrobes', alt: 'Elegant Wardrobe Installation' }
    ];

    // Load gallery images
    function loadGallery() {
        galleryGrid.innerHTML = '';
        
        // Determine initial visible count based on screen width
        let initialVisibleCount = getInitialVisibleCount();
        
        galleryImages.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = `gallery-item ${image.category}`;
            galleryItem.setAttribute('data-category', image.category);
            
            // Add initially-hidden class to items beyond the initial count
            if (index >= initialVisibleCount) {
                galleryItem.classList.add('initially-hidden');
            }
            
            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.alt;
            
            // Lazy load only hidden images
            if (index >= initialVisibleCount) {
                img.setAttribute('data-src', image.src);
                img.src = ''; // Empty src for lazy loading
                img.loading = 'lazy';
            } else {
                img.loading = 'lazy';
            }
            
            // Handle image load errors - show placeholder
            img.onerror = function() {
                this.src = createPlaceholder(image.alt);
            };
            
            galleryItem.appendChild(img);
            galleryItem.addEventListener('click', () => openLightbox(image.src, image.alt));
            
            galleryGrid.appendChild(galleryItem);
        });
        
        // Show/hide View More button based on image count
        updateViewMoreButton();
    }
    
    // Get initial visible count based on screen width
    function getInitialVisibleCount() {
        const width = window.innerWidth;
        if (width < 768) {
            return 4; // Mobile: 4 images
        } else {
            return 6; // Tablet and Desktop: 6 images
        }
    }
    
    // Update View More button visibility
    function updateViewMoreButton() {
        const viewMoreBtn = document.getElementById('viewMoreBtn');
        const hiddenItems = document.querySelectorAll('.gallery-item.initially-hidden');
        
        if (hiddenItems.length > 0) {
            viewMoreBtn.style.display = 'inline-flex';
        } else {
            viewMoreBtn.style.display = 'none';
        }
    }
    
    // View More/Less functionality
    const viewMoreBtn = document.getElementById('viewMoreBtn');
    let isExpanded = false;
    
    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            const hiddenItems = document.querySelectorAll('.gallery-item.initially-hidden');
            const gallerySection = document.getElementById('gallery');
            
            if (!isExpanded) {
                // Expand: Show hidden items
                hiddenItems.forEach((item, index) => {
                    // Lazy load images
                    const img = item.querySelector('img');
                    if (img.hasAttribute('data-src')) {
                        img.src = img.getAttribute('data-src');
                        img.removeAttribute('data-src');
                    }
                    
                    setTimeout(() => {
                        item.classList.add('show');
                    }, index * 50); // Stagger animation
                });
                
                viewMoreBtn.querySelector('.view-more-text').textContent = 'View Less';
                viewMoreBtn.classList.add('expanded');
                isExpanded = true;
            } else {
                // Collapse: Hide items and scroll to gallery
                hiddenItems.forEach(item => {
                    item.classList.remove('show');
                });
                
                viewMoreBtn.querySelector('.view-more-text').textContent = 'View More';
                viewMoreBtn.classList.remove('expanded');
                isExpanded = false;
                
                // Smooth scroll to gallery section
                setTimeout(() => {
                    gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        });
    }
    
    // Update on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Only reload if crossing breakpoint
            const currentVisibleCount = getInitialVisibleCount();
            const currentlyVisible = document.querySelectorAll('.gallery-item:not(.initially-hidden)').length;
            
            if (currentVisibleCount !== currentlyVisible && !isExpanded) {
                loadGallery();
            }
        }, 250);
    });

    // Create placeholder for missing images
    function createPlaceholder(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');
        
        // Background
        ctx.fillStyle = '#E8E0D5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Border
        ctx.strokeStyle = '#C9A86A';
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
        
        // Text
        ctx.fillStyle = '#5D4E37';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const lines = text.split(' ');
        const lineHeight = 25;
        const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;
        
        lines.forEach((line, i) => {
            ctx.fillText(line, canvas.width / 2, startY + i * lineHeight);
        });
        
        ctx.font = '14px Arial';
        ctx.fillStyle = '#8B7355';
        ctx.fillText('Image Coming Soon', canvas.width / 2, canvas.height - 40);
        
        return canvas.toDataURL();
    }

    // Gallery filtering
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Reset expansion state when filtering
            isExpanded = false;
            viewMoreBtn.querySelector('.view-more-text').textContent = 'View More';
            viewMoreBtn.classList.remove('expanded');
            
            // Filter gallery items
            const galleryItems = document.querySelectorAll('.gallery-item');
            let visibleCount = 0;
            const initialLimit = getInitialVisibleCount();
            
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                const matchesFilter = filter === 'all' || itemCategory === filter;
                
                if (matchesFilter) {
                    item.classList.remove('hidden');
                    item.style.opacity = '1';
                    
                    // Apply initially-hidden class based on count
                    if (visibleCount >= initialLimit) {
                        item.classList.add('initially-hidden');
                        item.classList.remove('show');
                    } else {
                        item.classList.remove('initially-hidden');
                        item.classList.remove('show');
                    }
                    visibleCount++;
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
            
            // Update View More button visibility
            setTimeout(() => {
                const hiddenItems = document.querySelectorAll('.gallery-item:not(.hidden).initially-hidden');
                if (hiddenItems.length > 0) {
                    viewMoreBtn.style.display = 'inline-flex';
                } else {
                    viewMoreBtn.style.display = 'none';
                }
            }, 350);
        });
    });

    // Load gallery on page load
    loadGallery();

    // ==========================
    // PRODUCT CAROUSEL
    // ==========================

    function initCarousels() {
        const carousels = document.querySelectorAll('.product-carousel');
        
        carousels.forEach(carousel => {
            const images = carousel.querySelectorAll('.carousel-image');
            const dots = carousel.querySelectorAll('.dot');
            const prevBtn = carousel.querySelector('.prev');
            const nextBtn = carousel.querySelector('.next');
            let currentIndex = 0;

            // Only initialize if there are multiple images
            if (images.length <= 1) {
                // Hide navigation for single image
                if (prevBtn) prevBtn.style.display = 'none';
                if (nextBtn) nextBtn.style.display = 'none';
                carousel.querySelector('.carousel-dots').style.display = 'none';
                return;
            }

            function showImage(index) {
                // Remove active class from all images and dots
                images.forEach(img => img.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                // Add active class to current image and dot
                images[index].classList.add('active');
                dots[index].classList.add('active');
            }

            function nextImage() {
                currentIndex = (currentIndex + 1) % images.length;
                showImage(currentIndex);
            }

            function prevImage() {
                currentIndex = (currentIndex - 1 + images.length) % images.length;
                showImage(currentIndex);
            }

            // Event listeners for buttons
            if (nextBtn) {
                nextBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    nextImage();
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    prevImage();
                });
            }

            // Event listeners for dots
            dots.forEach((dot, index) => {
                dot.addEventListener('click', (e) => {
                    e.stopPropagation();
                    currentIndex = index;
                    showImage(currentIndex);
                });
            });

            // Click on image to open lightbox
            images.forEach((img) => {
                img.addEventListener('click', () => {
                    openLightbox(img.src, img.alt);
                });
            });

            // Touch support for mobile swipe
            let touchStartX = 0;
            let touchEndX = 0;

            carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            carousel.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });

            function handleSwipe() {
                if (touchEndX < touchStartX - 50) {
                    nextImage();
                }
                if (touchEndX > touchStartX + 50) {
                    prevImage();
                }
            }

            // Auto-advance carousel (optional - commented out by default)
            // setInterval(nextImage, 5000);
        });
    }

    // Initialize carousels on page load
    initCarousels();

    // ==========================
    // LIGHTBOX
    // ==========================

    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');

    function openLightbox(src, alt) {
        lightboxImage.src = src;
        lightboxImage.alt = alt;
        lightboxCaption.textContent = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // ==========================
    // CONTACT FORM
    // ==========================

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const fullName = document.getElementById('fullName').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Validate inputs
            if (!fullName || !phone || !service || !message) {
                alert('Please fill in all fields before submitting.');
                return;
            }

            // Create WhatsApp message
            const whatsappMessage = `Hello Love Haute Spaces,%0A%0A` +
                `*Name:* ${encodeURIComponent(fullName)}%0A` +
                `*Phone:* ${encodeURIComponent(phone)}%0A` +
                `*Interested in:* ${encodeURIComponent(service)}%0A%0A` +
                `*Message:*%0A${encodeURIComponent(message)}`;

            // Open WhatsApp with pre-filled message
            window.open(`https://wa.me/27655008576?text=${whatsappMessage}`, '_blank');

            // Reset form
            contactForm.reset();
        });
    }

    // ==========================
    // SMOOTH SCROLLING
    // ==========================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for non-section anchors
            if (href === '#' || href.length <= 1) return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================
    // ANIMATIONS ON SCROLL
    // ==========================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.product-card, .builtin-card, .feature-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ==========================
    // DYNAMIC YEAR IN FOOTER
    // ==========================

    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // ==========================
    // PERFORMANCE: LAZY LOADING OPTIMIZATION
    // ==========================

    // Add loading attribute to all images if not already set
    // Except for critical hero background which should load immediately
    document.querySelectorAll('img:not([loading])').forEach(img => {
        // Don't lazy load hero/critical images
        if (!img.closest('.hero')) {
            img.setAttribute('loading', 'lazy');
        }
    });

});

// ==========================
// UTILITY FUNCTIONS
// ==========================

// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// ==========================
// ADDITIONAL FEATURES
// ==========================

// Back to top functionality (optional)
let backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '↑';
backToTopButton.setAttribute('id', 'backToTop');
backToTopButton.style.cssText = `
    display: none;
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 45px;
    height: 45px;
    background-color: var(--text-brown);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 20px;
    z-index: 998;
    transition: all 0.3s ease;
    opacity: 0.7;
`;

document.body.appendChild(backToTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

backToTopButton.addEventListener('mouseenter', () => {
    backToTopButton.style.opacity = '1';
    backToTopButton.style.transform = 'scale(1.1)';
});

backToTopButton.addEventListener('mouseleave', () => {
    backToTopButton.style.opacity = '0.7';
    backToTopButton.style.transform = 'scale(1)';
});
