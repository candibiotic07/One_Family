// Shared Authentication Utilities for Family Website Course
// This script provides authentication checking and user management across all course versions

// Global authentication state
window.FamilyAuth = {
    isAuthenticated: false,
    currentUser: null,
    
    // Check if user is authenticated
    checkAuth: function() {
        const authData = localStorage.getItem('familyWebsiteAuth');
        
        if (authData) {
            try {
                const userData = JSON.parse(authData);
                const now = new Date();
                const expiresAt = new Date(userData.expiresAt);
                
                if (userData.isAuthenticated && userData.user && now < expiresAt) {
                    this.isAuthenticated = true;
                    this.currentUser = userData.user;
                    return true;
                }
            } catch (error) {
                console.error('Error parsing auth data:', error);
            }
            
            // Clear invalid auth data
            localStorage.removeItem('familyWebsiteAuth');
        }
        
        this.isAuthenticated = false;
        this.currentUser = null;
        return false;
    },
    
    // Require authentication - redirect to login if not authenticated
    requireAuth: function() {
        if (!this.checkAuth()) {
            this.redirectToLogin();
            return false;
        }
        return true;
    },
    
    // Redirect to login page
    redirectToLogin: function() {
        window.location.href = '../v0.01_Login_Landing_Page/index.html';
    },
    
    // Logout user
    logout: function() {
        localStorage.removeItem('familyWebsiteAuth');
        this.isAuthenticated = false;
        this.currentUser = null;
        this.showMessage('Logged out successfully. Redirecting...', 'info');
        
        setTimeout(() => {
            this.redirectToLogin();
        }, 1500);
    },
    
    // Get user info
    getUser: function() {
        this.checkAuth();
        return this.currentUser;
    },
    
    // Add user navigation to a page
    addUserNavigation: function(navSelector = 'nav .nav-container') {
        const navContainer = document.querySelector(navSelector);
        if (!navContainer || !this.isAuthenticated) return;
        
        // Check if user nav already exists
        if (navContainer.querySelector('.user-nav')) return;
        
        const userNav = document.createElement('div');
        userNav.className = 'user-nav';
        userNav.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">${this.currentUser.name.charAt(0).toUpperCase()}</div>
                <span class="user-name">${this.currentUser.name}</span>
            </div>
            <button class="logout-button" onclick="FamilyAuth.logout()">Logout</button>
        `;
        
        navContainer.appendChild(userNav);
        
        // Set avatar color
        const avatar = userNav.querySelector('.user-avatar');
        if (avatar && this.currentUser.avatar) {
            avatar.style.backgroundColor = this.currentUser.avatar;
        }
    },
    
    // Add authentication styles
    addAuthStyles: function() {
        if (document.getElementById('auth-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'auth-styles';
        style.textContent = `
            .user-nav {
                display: flex;
                align-items: center;
                gap: 1rem;
                margin-left: auto;
            }
            
            .user-info {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem 1rem;
                background: rgba(22, 163, 74, 0.1);
                border-radius: 20px;
                font-size: 0.9rem;
                color: #16a34a;
            }
            
            .user-avatar {
                width: 32px;
                height: 32px;
                background: #16a34a;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: 600;
                font-size: 0.9rem;
            }
            
            .user-name {
                font-weight: 500;
            }
            
            .logout-button {
                background: #dc2626;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.9rem;
                font-weight: 500;
                transition: all 0.3s ease;
            }
            
            .logout-button:hover {
                background: #b91c1c;
                transform: translateY(-1px);
            }
            
            .auth-required-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
            }
            
            .auth-prompt {
                background: white;
                padding: 3rem;
                border-radius: 16px;
                box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);
                text-align: center;
                max-width: 400px;
                border: 1px solid #e5e7eb;
            }
            
            .auth-prompt h2 {
                color: #6366f1;
                margin-bottom: 1rem;
                font-size: 1.5rem;
            }
            
            .auth-prompt p {
                color: #6b7280;
                margin-bottom: 2rem;
                line-height: 1.6;
            }
            
            .auth-button {
                background: #6366f1;
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1rem;
                font-weight: 600;
                transition: all 0.3s ease;
            }
            
            .auth-button:hover {
                background: #8b5cf6;
                transform: translateY(-2px);
            }
            
            .auth-message {
                position: fixed;
                top: 2rem;
                right: 2rem;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                z-index: 1001;
                animation: slideIn 0.3s ease;
                max-width: 300px;
            }
            
            .auth-message.info {
                border-left: 4px solid #6366f1;
            }
            
            .auth-message.success {
                border-left: 4px solid #16a34a;
            }
            
            .auth-message.error {
                border-left: 4px solid #dc2626;
            }
            
            @keyframes slideIn {
                from { opacity: 0; transform: translateX(100%); }
                to { opacity: 1; transform: translateX(0); }
            }
            
            @media (max-width: 768px) {
                .user-nav {
                    flex-direction: column;
                    align-items: stretch;
                    gap: 0.5rem;
                }
                
                .user-info {
                    justify-content: center;
                }
                
                .auth-prompt {
                    margin: 1rem;
                    padding: 2rem;
                }
                
                .auth-message {
                    top: 1rem;
                    right: 1rem;
                    left: 1rem;
                }
            }
        `;
        document.head.appendChild(style);
    },
    
    // Show authentication required overlay
    showAuthRequired: function() {
        const overlay = document.createElement('div');
        overlay.className = 'auth-required-overlay';
        overlay.innerHTML = `
            <div class="auth-prompt">
                <h2>🔒 Authentication Required</h2>
                <p>Please log in to access this page of the family website.</p>
                <button class="auth-button" onclick="FamilyAuth.redirectToLogin()">Go to Login</button>
            </div>
        `;
        document.body.appendChild(overlay);
    },
    
    // Show message
    showMessage: function(text, type = 'info') {
        const messageEl = document.createElement('div');
        messageEl.className = `auth-message ${type}`;
        
        const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
        
        messageEl.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <span>${icon}</span>
                <span style="color: #1f2937; font-weight: 500;">${text}</span>
            </div>
        `;
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 4000);
    },
    
    // Initialize authentication for a page
    init: function(options = {}) {
        this.addAuthStyles();
        
        // Check authentication
        if (!this.checkAuth()) {
            if (options.required !== false) {
                this.showAuthRequired();
                return false;
            }
        } else {
            // Add user navigation if authenticated
            if (options.addUserNav !== false) {
                // Wait for DOM to be ready
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', () => {
                        this.addUserNavigation();
                    });
                } else {
                    this.addUserNavigation();
                }
            }
        }
        
        return this.isAuthenticated;
    }
};

// Auto-initialize if script is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        // Only auto-init if not on login page
        if (!window.location.pathname.includes('v0.01_Login_Landing_Page')) {
            window.FamilyAuth.init();
        }
    });
} else {
    // Only auto-init if not on login page
    if (!window.location.pathname.includes('v0.01_Login_Landing_Page')) {
        window.FamilyAuth.init();
    }
} 