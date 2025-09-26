feather.replace();
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
});

// Infinite Brands Scrolling
function setupBrandsScroll() {
    // Get the original slide and the duplicate slide
    const originalSlide = document.querySelector('.brands-slide:first-child');
    const duplicateSlide = document.getElementById('duplicate-slide');
    
    if (originalSlide && duplicateSlide) {
        // Clone all brand items from the original slide to the duplicate slide
        const brandItems = originalSlide.querySelectorAll('.brand-item');
        brandItems.forEach(item => {
            const clone = item.cloneNode(true);
            duplicateSlide.appendChild(clone);
        });
    }
}

// Initialize the brands scroll when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    setupBrandsScroll();
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = mobileMenuBtn.querySelector('i');

mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('active');
    
    // Toggle between menu and X icon
    if (mobileMenu.classList.contains('active')) {
        menuIcon.setAttribute('data-feather', 'x');
    } else {
        menuIcon.setAttribute('data-feather', 'menu');
    }
    feather.replace();
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        menuIcon.setAttribute('data-feather', 'menu');
        feather.replace();
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    if (!mobileMenuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
        mobileMenu.classList.remove('active');
        menuIcon.setAttribute('data-feather', 'menu');
        feather.replace();
    }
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
        }
    });
});