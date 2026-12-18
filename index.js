const btnEl = document.querySelector(".btn");

btnEl.addEventListener("mouseover", (event)=>{
    const x = event.pageX - btnEl.offsetLeft;
    const y = event.pageY - btnEl.offsetTop;

    btnEl.style.setProperty("--xPos", x + "px");
    btnEl.style.setProperty("--yPos", y + "px");
});

// Dynamic navbar on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    const heroSection = document.querySelector('#home');
    const heroHeight = heroSection.offsetHeight;
    
    if (window.scrollY > heroHeight * 0.8) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Contact form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    const submitButton = document.querySelector('.submit-button');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            
            // Update button to show loading state
            const originalButtonContent = submitButton.innerHTML;
            submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
            submitButton.disabled = true;
            
            try {
                // Submit to Formspree
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Show success message
                    showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                    
                    // Clear the form
                    contactForm.reset();
                } else {
                    throw new Error('Network response was not ok');
                }
            } catch (error) {
                // Show error message
                showMessage('Oops! There was a problem sending your message. Please try again.', 'error');
            } finally {
                // Restore button
                submitButton.innerHTML = originalButtonContent;
                submitButton.disabled = false;
            }
        });
    }
});

// Function to show success/error messages
function showMessage(message, type) {
    // Remove any existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.innerHTML = `
        <div class="message-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Insert message before the form
    const contactForm = document.querySelector('.contact-form');
    contactForm.parentNode.insertBefore(messageDiv, contactForm);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Hamburger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navOverlay = document.getElementById('navOverlay');
    const navCloseBtn = document.getElementById('navCloseBtn');
    const body = document.body;

    if (hamburgerBtn && navOverlay) {
        hamburgerBtn.addEventListener('click', function() {
            toggleNavMenu();
        });

        // Close button functionality
        if (navCloseBtn) {
            navCloseBtn.addEventListener('click', function() {
                closeNavMenu();
            });
        }

        // Close menu when clicking on overlay background
        navOverlay.addEventListener('click', function(e) {
            if (e.target === navOverlay) {
                closeNavMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navOverlay.classList.contains('active')) {
                closeNavMenu();
            }
        });
    }
});

function toggleNavMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navOverlay = document.getElementById('navOverlay');
    const body = document.body;

    hamburgerBtn.classList.toggle('active');
    navOverlay.classList.toggle('active');
    body.classList.toggle('nav-open');
}

function closeNavMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navOverlay = document.getElementById('navOverlay');
    const body = document.body;

    hamburgerBtn.classList.remove('active');
    navOverlay.classList.remove('active');
    body.classList.remove('nav-open');
}

// Mobile Projects Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('mobileProjectsTrack');
    const prevBtn = document.getElementById('mobilePrevBtn');
    const nextBtn = document.getElementById('mobileNextBtn');
    const dots = document.querySelectorAll('.mobile-carousel-dot');
    
    if (!track || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    const cards = track.querySelectorAll('.mobile-project-card');
    const totalSlides = cards.length;
    const container = track.closest('.mobile-projects-carousel');

    track.querySelectorAll('[data-project-url]').forEach((card) => {
        const openProject = () => {
            window.open(card.dataset.projectUrl, '_blank', 'noopener,noreferrer');
        };

        card.addEventListener('click', (event) => {
            if (event.target instanceof Element && event.target.closest('a')) return;
            openProject();
        });

        card.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' || (event.target instanceof Element && event.target.closest('a'))) return;
            event.preventDefault();
            openProject();
        });
    });
    
    function updateCarousel() {
        if (cards.length === 0) return;
        
        const containerWidth = container.offsetWidth;
        const cardElement = cards[0];
        const cardWidth = cardElement.offsetWidth;
        const cardStyles = window.getComputedStyle(cardElement);
        const marginLeft = parseFloat(cardStyles.marginLeft);
        const marginRight = parseFloat(cardStyles.marginRight);
        const totalCardWidth = cardWidth + marginLeft + marginRight;
        
        const centerOffset = (containerWidth - cardWidth) / 2 - marginLeft;
        const translateX = centerOffset - (currentSlide * totalCardWidth);
        
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            const isActive = index === currentSlide;
            dot.classList.toggle('active', isActive);
            if (isActive) {
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.removeAttribute('aria-current');
            }
        });
        
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
    }
    
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateCarousel();
        }
    }
    
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    }
    
    function goToSlide(slideIndex) {
        if (slideIndex >= 0 && slideIndex < totalSlides) {
            currentSlide = slideIndex;
            updateCarousel();
        }
    }
    
    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
    
    let startX = null;
    let startY = null;
    
    track.addEventListener('touchstart', (event) => {
        startX = event.changedTouches[0].clientX;
        startY = event.changedTouches[0].clientY;
    }, { passive: true });

    track.addEventListener('touchend', (event) => {
        if (startX === null || startY === null) return;
        const endX = event.changedTouches[0].clientX;
        const endY = event.changedTouches[0].clientY;
        const diff = startX - endX;
        const verticalDiff = startY - endY;
        startX = null;
        startY = null;

        if (Math.abs(diff) < 50 || Math.abs(diff) < Math.abs(verticalDiff)) return;
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }, { passive: true });
    
    // Handle window resize
    let resizeFrame;
    window.addEventListener('resize', () => {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(updateCarousel);
    });
    
    if ('ResizeObserver' in window) {
        new ResizeObserver(updateCarousel).observe(container);
    }

    // Initialize with small delay to ensure DOM is ready
    setTimeout(updateCarousel, 100);
});

// Hashnode writing carousel
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('writingCarousel');
    const slide = document.getElementById('writingSlide');
    const previousButton = document.getElementById('writingPrevious');
    const nextButton = document.getElementById('writingNext');
    const position = document.getElementById('writingPosition');

    if (!carousel || !slide || !previousButton || !nextButton || !position) return;

    const fallbackPosts = [
        {
            title: 'AI Is Changing Software Development. Observability Needs to Keep Up.',
            url: 'https://abhimurali.hashnode.dev/ai-is-changing-software-development-observability-needs-to-keep-up'
        },
        {
            title: 'Optimizing Metrics Pipelines: From Database Design to Frontend Performance',
            url: 'https://abhimurali.hashnode.dev/from-database-design-to-frontend-performance'
        },
        {
            title: 'GSoC 2025: Building a Modern Network Monitoring Interface with SwitchMap-NG',
            url: 'https://abhimurali.hashnode.dev/gsoc-2025-building-a-modern-network-monitoring-interface-with-switchmap-ng'
        },
        {
            title: 'Breathing New Life into a Legacy UI with Next.js 15 & Tailwind CSS v4',
            url: 'https://abhimurali.hashnode.dev/modernize-flask-ui-nextjs-tailwind'
        },
        {
            title: "What's New in SwitchMap-NG: Connection Charts, Frontend Testing, and a Config UI",
            url: 'https://abhimurali.hashnode.dev/whats-new-in-switchmap-ng'
        }
    ];

    let posts = [];
    let currentIndex = 0;

    function renderPost(post) {
        slide.replaceChildren();

        const heading = document.createElement('h3');
        heading.textContent = post.title;

        const metadata = document.createElement('p');
        metadata.className = 'writing-metadata';

        if (post.publishedAt && !Number.isNaN(Date.parse(post.publishedAt))) {
            const publicationDate = document.createElement('time');
            const date = new Date(post.publishedAt);
            publicationDate.dateTime = date.toISOString();
            publicationDate.textContent = date.toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            metadata.append(publicationDate);
        }

        if (Number.isFinite(post.readTimeInMinutes) && post.readTimeInMinutes > 0) {
            const readTime = document.createElement('span');
            readTime.textContent = `${post.readTimeInMinutes} min read`;
            if (metadata.childElementCount > 0) metadata.append(' · ');
            metadata.append(readTime);
        }

        const brief = document.createElement('p');
        brief.className = 'writing-brief';
        brief.textContent = post.brief || 'Read this article on Hashnode.';

        const embed = document.createElement('iframe');
        embed.className = 'writing-embed';
        embed.src = post.url;
        embed.title = `Hashnode article: ${post.title}`;
        embed.loading = 'lazy';
        embed.referrerPolicy = 'strict-origin-when-cross-origin';

        const expandButton = document.createElement('button');
        expandButton.className = 'writing-expand-button';
        expandButton.type = 'button';
        expandButton.setAttribute('aria-pressed', 'false');
        expandButton.textContent = 'Expand article view';
        expandButton.addEventListener('click', () => {
            const expanded = embed.classList.toggle('is-expanded');
            expandButton.setAttribute('aria-pressed', String(expanded));
            expandButton.textContent = expanded ? 'Collapse article view' : 'Expand article view';
        });

        const link = document.createElement('a');
        link.href = post.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Read on Hashnode';

        slide.append(heading);
        if (metadata.childElementCount > 0) slide.append(metadata);
        slide.append(brief, expandButton, embed, link);
        position.textContent = `${currentIndex + 1} of ${posts.length}`;
        previousButton.disabled = posts.length < 2;
        nextButton.disabled = posts.length < 2;
    }

    function showPost(index) {
        if (posts.length === 0) return;
        currentIndex = (index + posts.length) % posts.length;
        renderPost(posts[currentIndex]);
    }

    previousButton.addEventListener('click', () => showPost(currentIndex - 1));
    nextButton.addEventListener('click', () => showPost(currentIndex + 1));

    carousel.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            showPost(currentIndex - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            showPost(currentIndex + 1);
        }
    });

    let touchStartX = null;
    carousel.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    carousel.addEventListener('touchend', (event) => {
        if (touchStartX === null) return;
        const distance = touchStartX - event.changedTouches[0].clientX;
        touchStartX = null;
        if (Math.abs(distance) < 50) return;
        showPost(currentIndex + (distance > 0 ? 1 : -1));
    }, { passive: true });

    // Hashnode now gates GraphQL reads behind Pro, so this static page uses the requested fallback.
    posts = fallbackPosts.map((post) => ({
        ...post,
        brief: 'Read the full article on Hashnode.'
    }));
    showPost(0);
});