// Cursor Follower
const cursor = document.getElementById("cursor");
const cursorBlur = document.getElementById("cursor-blur");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    
    // Smooth delay for blur (using simple assignment for performance, though lerp is smoother, this works fine for this design)
    cursorBlur.style.left = e.clientX + "px";
    cursorBlur.style.top = e.clientY + "px";
});

// Cursor Hover Effects for links and buttons
const hoverElements = document.querySelectorAll("a, button, .portfolio-item");

hoverElements.forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursor.classList.add("hovered");
    });
    el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hovered");
    });
});

// Interactive Nav background on scroll
const nav = document.querySelector("nav");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll(".portfolio-item, .stat, .about-text, .section-title, .skills");

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            // Apply a simple fade + translate up
            entry.target.style.transition = "all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)";
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    // slight delay staging for grid elements
    if(el.classList.contains('portfolio-item') || el.classList.contains('stat')) {
        el.style.transitionDelay = `${(index % 3) * 0.1}s`;
    }
    revealOnScroll.observe(el);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if(mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        }
    });
});

// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Video Modal Logic
const videoModal = document.getElementById('video-modal');
const modalClose = document.getElementById('modal-close');
const vimeoPlayer = document.getElementById('vimeo-player');
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const vimeoId = item.getAttribute('data-vimeo-id');
        if (vimeoId) {
            // Set iframe src with autoplay, disable tracking/titles, and use accent color
            vimeoPlayer.src = `https://player.vimeo.com/video/${vimeoId}?autoplay=1&color=ff3366&title=0&byline=0&portrait=0`;
            videoModal.classList.add('active');
        }
    });
});

const closeModal = () => {
    videoModal.classList.remove('active');
    // Remove src to stop video playing in background, using timeout to let transition finish
    setTimeout(() => {
        vimeoPlayer.src = '';
    }, 400); 
};

modalClose.addEventListener('click', closeModal);

// Close modal on outside click
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal || e.target.classList.contains('modal-content')) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('active')) {
        closeModal();
    }
});
