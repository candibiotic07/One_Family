// Modern Family Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Smith Family Website - Modern Edition Ready! 🏠');
    
    // Initialize visit counter
    initializeVisitCounter();
    
    // Initialize theme system
    initializeTheme();
    
    // Add smooth scrolling to navigation links
    initializeSmoothScrolling();
    
    // Initialize floating animations
    initializeFloatingAnimations();
});

// Visit counter functionality
function initializeVisitCounter() {
    let visitCount = localStorage.getItem('smithFamilyVisits') || 0;
    visitCount = parseInt(visitCount) + 1;
    localStorage.setItem('smithFamilyVisits', visitCount);
    
    const visitCountElement = document.getElementById('visit-count');
    if (visitCountElement) {
        visitCountElement.textContent = visitCount;
    }
}

// Welcome message functionality
function showWelcomeMessage() {
    const messages = [
        "👋 Hello there! Welcome to our family's digital home!",
        "🏠 Thanks for visiting! We're so glad you're here!",
        "💝 Welcome to the Smith family website - make yourself at home!",
        "🌟 Greetings! You've just made our day by visiting!",
        "🎉 Welcome! We hope you enjoy exploring our family stories!"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showMessage(randomMessage, 'welcome');
}

// Family stats functionality
function showFamilyStats() {
    const statsDisplay = document.getElementById('stats-display');
    const messageDisplay = document.getElementById('message-display');
    
    if (messageDisplay && messageDisplay.style.display !== 'none') {
        messageDisplay.style.display = 'none';
    }
    
    if (statsDisplay) {
        if (statsDisplay.style.display === 'none' || !statsDisplay.style.display) {
            statsDisplay.style.display = 'grid';
            animateStats();
        } else {
            statsDisplay.style.display = 'none';
        }
    }
}

// Animate stats with counting effect
function animateStats() {
    const familyCount = document.getElementById('family-count');
    const visitCount = document.getElementById('visit-count');
    const daysSince = document.getElementById('days-since');
    
    // Animate family count
    if (familyCount) {
        animateNumber(familyCount, 0, 4, 1000);
    }
    
    // Animate visit count
    if (visitCount) {
        const visits = parseInt(localStorage.getItem('smithFamilyVisits') || 0);
        animateNumber(visitCount, 0, visits, 1500);
    }
    
    // Animate days since launch
    if (daysSince) {
        const launchDate = new Date('2024-10-01');
        const today = new Date();
        const diffTime = Math.abs(today - launchDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        animateNumber(daysSince, 0, diffDays, 2000);
    }
}

// Number animation helper
function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Random family fact functionality
function showRandomFact() {
    const facts = [
        "🎂 The Smith family has celebrated over 50 birthdays together!",
        "🏖️ We've taken family vacations to 8 different states!",
        "📸 Our family photo collection has over 2,000 pictures!",
        "🍕 Pizza night happens every Friday - it's a sacred tradition!",
        "🎮 We hold monthly family game tournaments (very competitive!)",
        "🌳 Our family tree spans 4 generations and 3 countries!",
        "🎵 Someone in our family is always humming or singing!",
        "📚 We have a family book club that meets monthly!",
        "🏃‍♀️ The family has completed 3 charity runs together!",
        "🎨 We have a family art wall with everyone's creations!"
    ];
    
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    showMessage(randomFact, 'fact');
}

// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('smithFamilyTheme', 'light');
        showMessage('🌞 Switched to light theme!', 'theme');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('smithFamilyTheme', 'dark');
        showMessage('🌙 Switched to dark theme!', 'theme');
    }
}

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('smithFamilyTheme');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }
    
    // Add dark theme CSS variables
    const style = document.createElement('style');
    style.textContent = `
        [data-theme="dark"] {
            --text-primary: #f9fafb;
            --text-secondary: #d1d5db;
            --text-light: #9ca3af;
            --background-white: #1f2937;
            --background-light: #374151;
            --border-light: #4b5563;
        }
        
        [data-theme="dark"] .hero-section {
            background: linear-gradient(135deg, rgba(31, 41, 55, 0.9), rgba(55, 65, 81, 0.8));
        }
        
        [data-theme="dark"] .features-section,
        [data-theme="dark"] .news-section {
            background: rgba(31, 41, 55, 0.8);
        }
        
        [data-theme="dark"] .interactive-section {
            background: rgba(55, 65, 81, 0.8);
        }
        
        [data-theme="dark"] .modern-nav {
            background: rgba(31, 41, 55, 0.95);
        }
    `;
    document.head.appendChild(style);
}

// Message display functionality
function showMessage(message, type = 'info') {
    const messageDisplay = document.getElementById('message-display');
    const messageText = document.getElementById('message-text');
    const statsDisplay = document.getElementById('stats-display');
    
    if (statsDisplay && statsDisplay.style.display !== 'none') {
        statsDisplay.style.display = 'none';
    }
    
    if (messageDisplay && messageText) {
        messageText.textContent = message;
        messageDisplay.style.display = 'block';
        
        // Add type-specific styling
        messageDisplay.className = `message-box ${type}-message`;
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            messageDisplay.style.display = 'none';
        }, 5000);
    }
}

// Smooth scrolling for navigation
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Floating animations for hero shapes
function initializeFloatingAnimations() {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            
            shape.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${Math.random() * 10}deg)`;
        }, 3000 + index * 1000);
    });
}

// Intersection Observer for scroll animations
function initializeScrollAnimations() {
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
    
    // Observe feature cards and news items
    const animatedElements = document.querySelectorAll('.feature-card, .news-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Mobile menu functionality (if needed)
function initializeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.querySelector('.nav-toggle');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Add some fun Easter eggs
function initializeEasterEggs() {
    let clickCount = 0;
    const brandIcon = document.querySelector('.brand-icon');
    
    if (brandIcon) {
        brandIcon.addEventListener('click', () => {
            clickCount++;
            if (clickCount === 5) {
                showMessage('🎉 You found the secret! The Smith family loves curious visitors!', 'secret');
                clickCount = 0;
            }
        });
    }
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeScrollAnimations();
    initializeMobileMenu();
    initializeEasterEggs();
});

// Export functions for global access
window.showWelcomeMessage = showWelcomeMessage;
window.showFamilyStats = showFamilyStats;
window.showRandomFact = showRandomFact;
window.toggleTheme = toggleTheme; 