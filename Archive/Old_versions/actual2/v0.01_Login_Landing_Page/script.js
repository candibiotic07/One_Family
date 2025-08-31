// Modern Family Website - Login Landing Page JavaScript

// Global variables
let isAuthenticated = false;
let currentUser = null;

// DOM Elements
const getStartedBtn = document.getElementById('getStartedBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const authSection = document.getElementById('auth-section');
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const authSuccessMessage = document.getElementById('authSuccessMessage');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check if user is already logged in
    checkAuthStatus();
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup smooth scrolling
    setupSmoothScrolling();
}

function checkAuthStatus() {
    // Check localStorage for authentication status
    const authData = localStorage.getItem('familyWebsiteAuth');
    if (authData) {
        try {
            const userData = JSON.parse(authData);
            if (userData.isAuthenticated && userData.user) {
                isAuthenticated = true;
                currentUser = userData.user;
                // Redirect to main application
                redirectToMainApp();
            }
        } catch (error) {
            console.error('Error parsing auth data:', error);
            localStorage.removeItem('familyWebsiteAuth');
        }
    }
}

function setupEventListeners() {
    // Hero buttons
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', showAuthSection);
    }
    
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', () => {
            scrollToSection('features');
        });
    }
    
    // Auth tabs
    authTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            switchAuthTab(e.target.dataset.tab);
        });
    });
    
    // Auth forms
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Social auth buttons
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', handleSocialAuth);
    });
}

function setupSmoothScrolling() {
    // Add smooth scrolling to all navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

function showAuthSection() {
    if (authSection) {
        authSection.classList.remove('hidden');
        authSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
        
        // Focus on the first input
        setTimeout(() => {
            const firstInput = authSection.querySelector('input');
            if (firstInput) {
                firstInput.focus();
            }
        }, 500);
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function switchAuthTab(tabName) {
    // Update tab appearance
    authTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        }
    });
    
    // Show corresponding form
    authForms.forEach(form => {
        form.classList.remove('active');
        if (form.id === tabName + 'Form') {
            form.classList.add('active');
        }
    });
    
    // Focus on first input of active form
    setTimeout(() => {
        const activeForm = document.querySelector('.auth-form.active');
        const firstInput = activeForm.querySelector('input');
        if (firstInput) {
            firstInput.focus();
        }
    }, 100);
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Basic validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('.auth-button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Signing In...';
    submitBtn.disabled = true;
    
    // Simulate authentication (replace with actual authentication)
    setTimeout(() => {
        // For demo purposes, accept any email/password combination
        const userData = {
            id: generateUserId(),
            name: extractNameFromEmail(email),
            email: email,
            avatar: generateAvatar(email),
            loginTime: new Date().toISOString()
        };
        
        // Store authentication data
        const authData = {
            isAuthenticated: true,
            user: userData,
            rememberMe: rememberMe,
            expiresAt: rememberMe ? 
                new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : // 30 days
                new Date(Date.now() + 24 * 60 * 60 * 1000) // 1 day
        };
        
        localStorage.setItem('familyWebsiteAuth', JSON.stringify(authData));
        
        // Update global state
        isAuthenticated = true;
        currentUser = userData;
        
        // Show success message
        showSuccessMessage('Login successful! Redirecting...');
        
        // Reset form
        loginForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Redirect after a short delay
        setTimeout(() => {
            redirectToMainApp();
        }, 2000);
        
    }, 1500); // Simulate network delay
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showMessage('Please agree to the Terms of Service', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('.auth-button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating Account...';
    submitBtn.disabled = true;
    
    // Simulate account creation
    setTimeout(() => {
        const userData = {
            id: generateUserId(),
            name: name,
            email: email,
            avatar: generateAvatar(email),
            signupTime: new Date().toISOString()
        };
        
        // Store authentication data
        const authData = {
            isAuthenticated: true,
            user: userData,
            rememberMe: true,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
        };
        
        localStorage.setItem('familyWebsiteAuth', JSON.stringify(authData));
        
        // Update global state
        isAuthenticated = true;
        currentUser = userData;
        
        // Show success message
        showSuccessMessage('Account created successfully! Redirecting...');
        
        // Reset form
        signupForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Redirect after a short delay
        setTimeout(() => {
            redirectToMainApp();
        }, 2000);
        
    }, 2000); // Simulate network delay
}

function handleSocialAuth(e) {
    const provider = e.currentTarget.classList.contains('google-btn') ? 'Google' : 'GitHub';
    
    // Show loading state
    const originalContent = e.currentTarget.innerHTML;
    e.currentTarget.innerHTML = `<span class="loading-spinner"></span> Connecting...`;
    e.currentTarget.disabled = true;
    
    // Simulate social authentication
    setTimeout(() => {
        const userData = {
            id: generateUserId(),
            name: `Demo User (${provider})`,
            email: `demo@${provider.toLowerCase()}.com`,
            avatar: generateAvatar(`demo@${provider.toLowerCase()}.com`),
            provider: provider,
            loginTime: new Date().toISOString()
        };
        
        // Store authentication data
        const authData = {
            isAuthenticated: true,
            user: userData,
            rememberMe: true,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
        };
        
        localStorage.setItem('familyWebsiteAuth', JSON.stringify(authData));
        
        // Update global state
        isAuthenticated = true;
        currentUser = userData;
        
        // Show success message
        showSuccessMessage(`Signed in with ${provider}! Redirecting...`);
        
        // Reset button
        e.currentTarget.innerHTML = originalContent;
        e.currentTarget.disabled = false;
        
        // Redirect after a short delay
        setTimeout(() => {
            redirectToMainApp();
        }, 2000);
        
    }, 1500);
}

function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    if (!name || !email || !message) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showMessage('Message sent successfully! We\'ll get back to you soon.', 'success');
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1000);
}

function redirectToMainApp() {
    // Determine which version to redirect to based on course progress
    // Redirect to the homepage basics
    const targetPage = '../v0.02_Homepage_Basics/index.html';
    
    showMessage('Redirecting to your family website...', 'info');
    
    setTimeout(() => {
        window.location.href = targetPage;
    }, 1500);
}

function showSuccessMessage(text) {
    if (authSuccessMessage) {
        const messageText = authSuccessMessage.querySelector('.message-text');
        if (messageText) {
            messageText.textContent = text;
        }
        
        authSuccessMessage.classList.remove('hidden');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            authSuccessMessage.classList.add('hidden');
        }, 5000);
    }
}

function showMessage(text, type = 'info') {
    // Create a temporary message element
    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}`;
    messageEl.innerHTML = `
        <div class="message-content">
            <span class="message-icon">${getMessageIcon(type)}</span>
            <span class="message-text">${text}</span>
        </div>
    `;
    
    document.body.appendChild(messageEl);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.parentNode.removeChild(messageEl);
        }
    }, 4000);
}

function getMessageIcon(type) {
    switch (type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'warning': return '⚠️';
        case 'info': return 'ℹ️';
        default: return 'ℹ️';
    }
}

// Utility functions
function generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9);
}

function extractNameFromEmail(email) {
    const username = email.split('@')[0];
    return username.charAt(0).toUpperCase() + username.slice(1).replace(/[._-]/g, ' ');
}

function generateAvatar(email) {
    // Simple avatar generation based on email
    const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#16a34a', '#f59e0b', '#dc2626'];
    const colorIndex = email.charCodeAt(0) % colors.length;
    return colors[colorIndex];
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key to close auth section
    if (e.key === 'Escape' && !authSection.classList.contains('hidden')) {
        authSection.classList.add('hidden');
    }
    
    // Enter key to submit forms
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        const form = e.target.closest('form');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// Add loading spinner CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 0.8s ease-in-out infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleLogin,
        handleSignup,
        showMessage,
        generateUserId,
        extractNameFromEmail
    };
} 