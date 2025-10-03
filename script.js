// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeLoadingScreen();
    initializeNavigation();
    initializeAnimations();
    initializeTypedJS();
    initializeSwipers();
    initializeModals();
    initializeScrollEffects();
    initializeButtonInteractions();
    initializeFormHandlers();
});

// Loading Screen - Enhanced
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Enhanced loading simulation with multiple stages
    const stages = [
        "Initializing Development Environment",
        "Loading Course Content",
        "Setting Up Learning Paths",
        "Preparing Interactive Tools",
        "Almost Ready..."
    ];
    
    let currentStage = 0;
    const loadingText = document.querySelector('.loading-text');
    const loadingDots = document.querySelector('.loading-dots');
    
    const stageInterval = setInterval(() => {
        if (currentStage < stages.length - 1) {
            currentStage++;
            loadingText.textContent = stages[currentStage];
            
            // Add visual feedback for stage progress
            loadingDots.style.opacity = '0.7';
            setTimeout(() => {
                loadingDots.style.opacity = '1';
            }, 200);
        } else {
            clearInterval(stageInterval);
            
            // Final loading completion
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    // Initialize GSAP animations after loading
                    initializeGSAPAnimations();
                }, 500);
            }, 1000);
        }
    }, 800);
}

// Navigation
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Smooth scrolling for anchor links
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
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Animations
function initializeAnimations() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
}

function initializeGSAPAnimations() {
    // Hero section animations
    gsap.from('.hero-badge', {
        duration: 1,
        y: -50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-title', {
        duration: 1.2,
        y: 50,
        opacity: 0,
        delay: 0.3,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-description', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.6,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-stats', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 0.8,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-actions', {
        duration: 1,
        y: 30,
        opacity: 0,
        delay: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    gsap.from('.code-terminal', {
        duration: 1.5,
        x: 50,
        opacity: 0,
        delay: 0.8,
        ease: 'power3.out'
    });
    
    // Terminal typing animation
    const terminalLines = document.querySelectorAll('.terminal-line');
    terminalLines.forEach((line, index) => {
        gsap.from(line, {
            duration: 0.8,
            x: -20,
            opacity: 0,
            delay: 1.5 + (index * 0.3),
            ease: 'power3.out'
        });
    });
    
    // Floating shapes animation
    gsap.to('.shape', {
        y: 'random(-30, 30)',
        rotation: 'random(-10, 10)',
        duration: 'random(3, 6)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
            each: 0.2,
            from: 'random'
        }
    });
}

// Typed.js
function initializeTypedJS() {
    const typed = new Typed('.typed-text', {
        strings: ['Programming', 'Web Development', 'JavaScript', 'Python', 'React', 'AI'],
        typeSpeed: 70,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|',
        smartBackspace: true
    });
}

// Swipers
function initializeSwipers() {
    // Courses Swiper
    const coursesSwiper = new Swiper('.courses-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
            1280: {
                slidesPerView: 3,
            }
        }
    });
    
    // Testimonials Swiper
    const testimonialsSwiper = new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });
}

// Modals
function initializeModals() {
    const loginModal = document.getElementById('loginModal');
    const courseModal = document.getElementById('courseModal');
    const videoModal = document.getElementById('videoModal');
    const featureModal = document.getElementById('featureModal');
    
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const closeCourseModal = document.getElementById('closeCourseModal');
    const closeVideoModal = document.getElementById('closeVideoModal');
    const closeFeatureModal = document.getElementById('closeFeatureModal');
    
    const enrollButtons = document.querySelectorAll('.btn-enroll');
    const exploreCoursesBtn = document.getElementById('exploreCoursesBtn');
    const viewAllCoursesBtn = document.getElementById('viewAllCoursesBtn');
    const ctaSignupBtn = document.getElementById('ctaSignupBtn');
    const watchDemoBtn = document.getElementById('watchDemoBtn');
    const scheduleCallBtn = document.getElementById('scheduleCallBtn');
    const featureLinks = document.querySelectorAll('.feature-link');
    const pricingButtons = document.querySelectorAll('.btn-pricing');
    const finalEnrollBtn = document.getElementById('finalEnrollBtn');
    
    // Login modal
    [loginBtn, signupBtn, ctaSignupBtn].forEach(btn => {
        btn.addEventListener('click', () => {
            openModal(loginModal);
        });
    });
    
    // Course enrollment modal
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const course = this.getAttribute('data-course');
            openCourseModal(course);
        });
    });
    
    // View all courses buttons
    [exploreCoursesBtn, viewAllCoursesBtn].forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Watch demo button
    watchDemoBtn.addEventListener('click', () => {
        openModal(videoModal);
    });
    
    // Schedule call button
    scheduleCallBtn.addEventListener('click', () => {
        showNotification('Our team will contact you shortly to schedule a call!', 'success');
    });
    
    // Feature links
    featureLinks.forEach(link => {
        link.addEventListener('click', function() {
            const feature = this.getAttribute('data-feature');
            openFeatureModal(feature);
        });
    });
    
    // Pricing buttons
    pricingButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            showNotification(`Selected ${plan} plan. Redirecting to checkout...`, 'success');
            // In a real app, this would redirect to checkout
            setTimeout(() => {
                showNotification('Checkout page would open here!', 'info');
            }, 1500);
        });
    });
    
    // Final enroll button
    finalEnrollBtn.addEventListener('click', () => {
        const courseName = document.getElementById('selectedCourseName').textContent;
        showNotification(`Enrolling in ${courseName}...`, 'success');
        setTimeout(() => {
            closeModal(courseModal);
            showNotification(`Successfully enrolled in ${courseName}!`, 'success');
        }, 2000);
    });
    
    // Close modals
    closeLoginModal.addEventListener('click', () => closeModal(loginModal));
    closeCourseModal.addEventListener('click', () => closeModal(courseModal));
    closeVideoModal.addEventListener('click', () => closeModal(videoModal));
    closeFeatureModal.addEventListener('click', () => closeModal(featureModal));
    
    // Close modal when clicking outside
    [loginModal, courseModal, videoModal, featureModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });
}

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openCourseModal(courseType) {
    const modal = document.getElementById('courseModal');
    const courseData = getCourseData(courseType);
    
    document.getElementById('courseModalTitle').textContent = `Enroll in ${courseData.name}`;
    document.getElementById('selectedCourseName').textContent = courseData.name;
    document.getElementById('selectedCourseDescription').textContent = courseData.description;
    document.getElementById('courseDuration').textContent = courseData.duration;
    document.getElementById('courseLevel').textContent = courseData.level;
    document.getElementById('courseStudents').textContent = courseData.students;
    document.getElementById('coursePrice').textContent = courseData.price;
    document.getElementById('courseOriginalPrice').textContent = courseData.originalPrice;
    
    openModal(modal);
}

function openFeatureModal(featureType) {
    const modal = document.getElementById('featureModal');
    const featureData = getFeatureData(featureType);
    
    document.getElementById('featureModalTitle').textContent = featureData.title;
    document.getElementById('featureModalContent').innerHTML = featureData.content;
    
    openModal(modal);
}

function getCourseData(courseType) {
    const courses = {
        javascript: {
            name: 'Advanced JavaScript',
            description: 'Master modern JavaScript with ES6+, async/await, and advanced patterns.',
            duration: '12 weeks',
            level: 'Advanced',
            students: '2,400+ students',
            price: '$149',
            originalPrice: '$199'
        },
        python: {
            name: 'Python & AI Mastery',
            description: 'Build AI applications with Python, TensorFlow, and machine learning.',
            duration: '16 weeks',
            level: 'Intermediate',
            students: '1,800+ students',
            price: '$179',
            originalPrice: '$229'
        },
        react: {
            name: 'React Pro',
            description: 'Build modern web applications with React, Redux, and advanced hooks.',
            duration: '10 weeks',
            level: 'Intermediate',
            students: '3,200+ students',
            price: '$129',
            originalPrice: '$169'
        },
        vue: {
            name: 'Vue.js Complete Guide',
            description: 'Learn Vue.js from basics to advanced concepts with real projects.',
            duration: '8 weeks',
            level: 'Beginner',
            students: '1,500+ students',
            price: '$119',
            originalPrice: '$159'
        },
        node: {
            name: 'Node.js Backend Mastery',
            description: 'Build scalable backend systems with Node.js, Express, and MongoDB.',
            duration: '14 weeks',
            level: 'Intermediate',
            students: '2,100+ students',
            price: '$159',
            originalPrice: '$209'
        },
        sql: {
            name: 'SQL & Database Design',
            description: 'Master SQL queries, database design, and optimization techniques.',
            duration: '6 weeks',
            level: 'Beginner',
            students: '3,500+ students',
            price: '$99',
            originalPrice: '$129'
        },
        aws: {
            name: 'AWS Cloud Practitioner',
            description: 'Learn AWS services and prepare for the Cloud Practitioner certification.',
            duration: '8 weeks',
            level: 'Intermediate',
            students: '1,200+ students',
            price: '$189',
            originalPrice: '$249'
        },
        docker: {
            name: 'Docker & Kubernetes',
            description: 'Containerize applications and manage them with Kubernetes.',
            duration: '7 weeks',
            level: 'Advanced',
            students: '900+ students',
            price: '$139',
            originalPrice: '$179'
        },
        'react-native': {
            name: 'React Native Mobile Dev',
            description: 'Build cross-platform mobile apps with React Native and Expo.',
            duration: '10 weeks',
            level: 'Intermediate',
            students: '1,700+ students',
            price: '$149',
            originalPrice: '$199'
        },
        ml: {
            name: 'Machine Learning Fundamentals',
            description: 'Introduction to ML algorithms and practical implementation with Python.',
            duration: '12 weeks',
            level: 'Advanced',
            students: '800+ students',
            price: '$199',
            originalPrice: '$259'
        }
    };
    
    return courses[courseType] || courses.javascript;
}

function getFeatureData(featureType) {
    const features = {
        'ai-mentor': {
            title: 'AI-Powered Mentorship',
            content: `
                <h4>Personalized Learning Experience</h4>
                <p>Our AI mentor adapts to your unique learning style, pace, and goals to provide personalized guidance throughout your coding journey.</p>
                
                <h4>Key Features:</h4>
                <ul>
                    <li>24/7 availability for code reviews and questions</li>
                    <li>Personalized learning path recommendations</li>
                    <li>Real-time feedback on your code</li>
                    <li>Progress tracking and milestone celebrations</li>
                    <li>Adaptive difficulty adjustment</li>
                </ul>
                
                <p>The AI mentor analyzes your coding patterns, identifies knowledge gaps, and provides targeted exercises to help you improve faster.</p>
            `
        },
        'projects': {
            title: 'Real-World Projects',
            content: `
                <h4>Build Portfolio-Worthy Applications</h4>
                <p>Learn by doing with projects that solve real problems and showcase your skills to potential employers.</p>
                
                <h4>Project Categories:</h4>
                <ul>
                    <li>E-commerce applications</li>
                    <li>Social media platforms</li>
                    <li>Data visualization dashboards</li>
                    <li>Machine learning models</li>
                    <li>Mobile applications</li>
                    <li>API development</li>
                </ul>
                
                <h4>What You'll Gain:</h4>
                <ul>
                    <li>Professional-grade portfolio pieces</li>
                    <li>Experience with industry-standard tools</li>
                    <li>Collaboration experience through team projects</li>
                    <li>Code review from senior developers</li>
                    <li>Deployment experience to cloud platforms</li>
                </ul>
            `
        },
        'career': {
            title: 'Career Acceleration',
            content: `
                <h4>Land Your Dream Tech Job</h4>
                <p>Our comprehensive career services help you transition into the tech industry with confidence.</p>
                
                <h4>Career Services Include:</h4>
                <ul>
                    <li>Resume and portfolio review</li>
                    <li>Technical interview preparation</li>
                    <li>Mock interviews with industry professionals</li>
                    <li>Salary negotiation guidance</li>
                    <li>Direct introductions to hiring partners</li>
                    <li>Career coaching and mentorship</li>
                </ul>
                
                <h4>Success Metrics:</h4>
                <ul>
                    <li>98% job placement rate within 6 months</li>
                    <li>Average salary increase of 45%</li>
                    <li>Partnerships with 200+ tech companies</li>
                    <li>Lifetime career support</li>
                </ul>
            `
        }
    };
    
    return features[featureType] || features['ai-mentor'];
}

// Form Handlers
function initializeFormHandlers() {
    // Name form for login/signup
    const nameForm = document.getElementById('nameForm');
    nameForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        handleNameSubmission(this);
    });
    
    // Footer links
    document.querySelectorAll('.footer-link[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showNotification(`Loading ${page.replace('-', ' ')} page...`, 'info');
        });
    });
    
    // Social media links
    document.querySelectorAll('.social-link[data-social]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.getAttribute('data-social');
            showNotification(`Opening our ${platform} page...`, 'info');
        });
    });
    
    // Legal links
    document.querySelectorAll('.footer-link[data-page="privacy"], .footer-link[data-page="terms"], .footer-link[data-page="cookies"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showNotification(`Loading ${page} page...`, 'info');
        });
    });
}

function handleNameSubmission(form) {
    const submitBtn = form.querySelector('.btn-auth');
    const userNameInput = document.getElementById('userNameInput');
    const userName = userNameInput.value.trim();
    
    if (!userName) {
        showNotification('Please enter your name to continue.', 'error');
        return;
    }
    
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.textContent = 'Welcome...';
    submitBtn.disabled = true;
    
    // Simulate processing
    setTimeout(() => {
        // Update UI with user's name
        updateUserWelcome(userName);
        
        // Show success and close modal
        submitBtn.textContent = 'Welcome!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        
        setTimeout(() => {
            const modal = form.closest('.modal');
            closeModal(modal);
            
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = 'linear-gradient(135deg, var(--primary), var(--primary-dark))';
            
            // Show welcome message
            showNotification(`Welcome to CodeCraft, ${userName}!`, 'success');
            
            // Reset form
            form.reset();
        }, 1000);
    }, 1500);
}

function updateUserWelcome(userName) {
    const userWelcome = document.getElementById('userWelcome');
    const userNameElement = document.getElementById('userName');
    
    // Update the user name in welcome area
    userNameElement.textContent = userName;
    userWelcome.style.display = 'flex';
    
    // Hide login button and show welcome message
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.style.display = 'none';
}

// Scroll Effects
function initializeScrollEffects() {
    // Parallax effect for hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollToTopBtn);
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
}

// Button Interactions
function initializeButtonInteractions() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.feature-card, .course-card, .testimonial-card, .pricing-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('button:not(.modal-close):not(.notification-close)');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Add some interactive terminal effects
document.addEventListener('DOMContentLoaded', function() {
    const terminal = document.querySelector('.terminal-content');
    if (terminal) {
        // Make terminal content selectable (for the code)
        terminal.style.userSelect = 'text';
        
        // Add click to focus effect
        terminal.addEventListener('click', function() {
            this.style.boxShadow = '0 0 0 2px var(--primary)';
            setTimeout(() => {
                this.style.boxShadow = 'none';
            }, 500);
        });
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC key to close modals
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal.active');
        if (openModal) {
            closeModal(openModal);
        }
    }
    
    // Ctrl/Cmd + K to focus search (simulated)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        showNotification('Press Enter to search our courses...', 'info');
    }
});

// Add performance optimization
window.addEventListener('load', function() {
    // Lazy load images (for future implementation)
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});