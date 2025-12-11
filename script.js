// ============================================
// Alex Styles Portfolio - Interactive Features
// ============================================

// Project data for modal
const projectData = {
    1: {
        title: "Modern E-commerce Brand",
        image: "https://ecommercepartners.com/wp-content/uploads/2023/02/mobileecommerce.jpg",
        description: "Complete brand identity refresh for an online retail platform, including logo design, color palette, and marketing collateral.",
        clientType: "E-commerce Startup",
        tools: "Adobe Illustrator, Figma, Photoshop",
        scope: "Logo Design, Brand Guidelines, Marketing Collateral, Packaging Design",
        achievements: "Increased brand recognition by 45%, improved customer engagement by 30%, expanded product line successfully"
    },
    2: {
        title: "Tech Startup UI Design",
        image: "https://s3-alpha.figma.com/hub/file/2233899555013992684/8502be09-8aa4-4507-a0b4-0a968ae778bd-cover.png",
        description: "User interface design for a mobile productivity application, focusing on intuitive navigation and modern aesthetics.",
        clientType: "Technology Startup",
        tools: "Figma, Protopie, Adobe XD",
        scope: "UI/UX Design, Wireframing, Prototyping, User Testing",
        achievements: "Achieved 95% user satisfaction, 40% reduction in task completion time, App Store featured design"
    },
    3: {
        title: "Fashion Brand Campaign",
        image: "https://www.universityoffashion.com/blog/wp-content/uploads/2022/05/In-2018-River-Island-championed-fashion-inclusivity-in-their-Ad-campaigns.-Photo-Credit-River-Island.jpg",
        description: "Comprehensive marketing campaign design including social media assets, banners, and promotional materials for a fashion brand.",
        clientType: "Fashion & Apparel",
        tools: "Adobe Creative Suite, Canva, InDesign",
        scope: "Campaign Design, Social Media Assets, Print Materials, Video Thumbnails",
        achievements: "Campaign reached 500K impressions, 15% increase in sales, award-winning creative execution"
    },
    4: {
        title: "Corporate Website Design",
        image: "https://s3-alpha.figma.com/hub/file/6680810207/7f395411-f8c6-4838-9888-0e09088e7ff2-cover.png",
        description: "Website design for a financial consulting firm, emphasizing professionalism, trust, and clear information architecture.",
        clientType: "Financial Services",
        tools: "Figma, HTML/CSS, JavaScript",
        scope: "Web Design, Information Architecture, Responsive Design, Accessibility",
        achievements: "Improved page load time by 35%, increased lead generation by 50%, WCAG AA compliant"
    },
    5: {
        title: "Nonprofit Branding",
        image: "https://insidecharity.org/wp-content/uploads/sites/11/2022/08/Nonprofit-Brand-Identity-INSIDE-CHARITY.jpg",
        description: "Complete brand identity system for an environmental nonprofit, including logo, color scheme, typography, and brand guidelines.",
        clientType: "Environmental Nonprofit",
        tools: "Adobe Illustrator, InDesign, Brand Book Software",
        scope: "Brand Identity, Logo Design, Color Palette, Typography System, Brand Guidelines",
        achievements: "Unified organizational communication, increased donor engagement by 25%, improved brand recall"
    },
    6: {
        title: "Motion Graphics Reel",
        image: "https://images.squarespace-cdn.com/content/v1/577b2033e4fcb599ceafbc5f/1530027982897-XHE8ZWM5U44EIDFVMNFW/Motion+Graphics+Reel+8-15-17_1.jpg?format=1000w",
        description: "Collection of motion graphics and animated explainer videos for various clients, showcasing storytelling through animation.",
        clientType: "Diverse B2B & B2C",
        tools: "After Effects, Cinema 4D, Premiere Pro",
        scope: "Motion Design, Animation, Video Editing, Audio Design",
        achievements: "3M+ total views, 25% increase in video engagement, featured in industry publications"
    }
};

// ============================================
// Modal Functionality
// ============================================

const modal = document.getElementById('projectModal');
const modalOverlay = document.querySelector('.modal-overlay');
const modalCloseButtons = document.querySelectorAll('.modal-close');
const projectButtons = document.querySelectorAll('[data-project]');

// Open modal with project data
function openModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    // Populate modal content
    document.getElementById('modalImage').src = project.image;
    document.getElementById('modalImage').alt = project.title;
    document.getElementById('modalProjectTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalClientType').textContent = project.clientType;
    document.getElementById('modalTools').textContent = project.tools;
    document.getElementById('modalScope').textContent = project.scope;
    document.getElementById('modalAchievements').textContent = project.achievements;

    // Show modal with animation
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Trigger animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// Close modal
function closeModal() {
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }, 300);
}

// Event listeners for modal
modalCloseButtons.forEach(btn => {
    btn.addEventListener('click', closeModal);
});

modalOverlay.addEventListener('click', closeModal);

projectButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.getAttribute('data-project');
        openModal(projectId);
    });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        closeModal();
    }
});

// ============================================
// Tooltip Functionality
// ============================================

const tooltipContainers = document.querySelectorAll('.tooltip-container');

tooltipContainers.forEach(container => {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = container.getAttribute('data-tooltip');
    container.appendChild(tooltip);

    container.addEventListener('mouseenter', () => {
        tooltip.classList.add('visible');
    });

    container.addEventListener('mouseleave', () => {
        tooltip.classList.remove('visible');
    });

    // For mobile/touch devices
    container.addEventListener('touchstart', () => {
        tooltip.classList.add('visible');
    });

    container.addEventListener('touchend', () => {
        tooltip.classList.remove('visible');
    });
});

// ============================================
// Smooth Scroll Enhancement
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Form Validation & Interaction
// ============================================

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, textarea');

    // Add focus/blur effects
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
            if (input.value) {
                input.parentElement.classList.add('filled');
            } else {
                input.parentElement.classList.remove('filled');
            }
        });
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic validation
        let isValid = true;
        formInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });

        if (isValid) {
            // Show success message
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Message Sent!';
            submitBtn.classList.add('success');

            // Reset form
            contactForm.reset();
            formInputs.forEach(input => {
                input.parentElement.classList.remove('filled');
            });

            // Restore button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('success');
            }, 3000);
        }
    });
}

// ============================================
// Intersection Observer for Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe portfolio items and sections
document.querySelectorAll('.portfolio-item, .about, .contact').forEach(el => {
    observer.observe(el);
});

// ============================================
// Navigation Active Link Highlighting
// ============================================

const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let currentSection = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Button Ripple Effect
// ============================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        // Only apply ripple to primary and secondary buttons
        if (!this.classList.contains('btn-overlay')) {
            const x = e.clientX - this.getBoundingClientRect().left;
            const y = e.clientY - this.getBoundingClientRect().top;

            const ripple = document.createElement('span');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.className = 'ripple';

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
});

// ============================================
// Page Load Animation
// ============================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Fallback for when DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        document.body.classList.add('loaded');
    });
} else {
    document.body.classList.add('loaded');
}

// ============================================
// Responsive Sidebar/Menu Enhancement (Future)
// ============================================

// This is a placeholder for future mobile menu functionality
// Can be extended to include hamburger menu for very small screens

console.log('Portfolio script loaded successfully');
