/*
===========================================
FAMILY WEBSITE - JAVASCRIPT FUNCTIONALITY
===========================================

This file contains all the JavaScript code for our family website.
It handles:
1. Login and Signup functionality
2. User data storage (using browser's local storage)
3. Page navigation
4. Form validation

This is written in simple JavaScript so students can easily understand
how each part works.
*/

// ===========================================
// GLOBAL VARIABLES
// ===========================================

// This variable will store information about the currently logged-in user
let currentUser = null;

// ===========================================
// AUTHENTICATION FUNCTIONS
// ===========================================

/**
 * Opens the signup modal when "Sign Up" button is clicked
 */
function openSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    
    // Clear any previous form data
    document.getElementById('signupForm').reset();
}

/**
 * Opens the login modal when "Login" button is clicked
 */
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    
    // Clear any previous form data
    document.getElementById('loginForm').reset();
}

/**
 * Closes a modal by its ID
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    
    // Restore background scrolling based on current page
    const landingPage = document.getElementById('landingPage');
    if (landingPage && landingPage.style.display !== 'none') {
        // We're on the landing page, keep overflow hidden to prevent scrolling
        document.body.style.overflow = 'hidden';
    } else {
        // We're on other pages, allow normal scrolling
        document.body.style.overflow = 'auto';
    }
}

/**
 * Opens the contact modal
 */
function openContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

/**
 * Closes the contact modal
 */
function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'none';
    
    // Restore background scrolling based on current page
    const landingPage = document.getElementById('landingPage');
    if (landingPage && landingPage.style.display !== 'none') {
        // We're on the landing page, keep overflow hidden to prevent scrolling
        document.body.style.overflow = 'hidden';
    } else {
        // We're on other pages, allow normal scrolling
        document.body.style.overflow = 'auto';
    }
}

/**
 * Switches from login modal to signup modal
 */
function switchToSignup() {
    closeModal('loginModal');
    setTimeout(() => {
        openSignupModal();
    }, 100);
}

/**
 * Switches from signup modal to login modal
 */
function switchToLogin() {
    closeModal('signupModal');
    setTimeout(() => {
        openLoginModal();
    }, 100);
}

/**
 * Handles user signup
 */
function handleSignup(event) {
    // Prevent the form from submitting normally
    event.preventDefault();
    
    // Get form data
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Basic form validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }
    
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('familyWebsiteUsers') || '[]');
    const userExists = existingUsers.find(user => user.email === email);
    
    if (userExists) {
        alert('An account with this email already exists!');
        return;
    }
    
    // Create new user object
    const newUser = {
        id: Date.now(), // Simple ID generation using timestamp
        name: name,
        email: email,
        password: password, // In real applications, never store passwords as plain text!
        joinDate: new Date().toISOString()
    };
    
    // Add user to the list and save to localStorage
    existingUsers.push(newUser);
    localStorage.setItem('familyWebsiteUsers', JSON.stringify(existingUsers));
    
    // Show success message
    alert('Account created successfully! You can now login.');
    
    // Close signup modal and open login modal
    closeModal('signupModal');
    openLoginModal();
}

/**
 * Handles user login
 */
function handleLogin(event) {
    // Prevent the form from submitting normally
    event.preventDefault();
    
    // Get form data
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Get all users from localStorage
    const users = JSON.parse(localStorage.getItem('familyWebsiteUsers') || '[]');
    
    // Find user with matching email and password
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Login successful
        currentUser = user;
        
        // Save current user to localStorage for future visits
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Close login modal
        closeModal('loginModal');
        
        // Show the home page
        showHomePage();
        
    } else {
        // Login failed
        alert('Invalid email or password!');
    }
}

/**
 * Logs out the current user
 */
function logout() {
    // Clear current user
    currentUser = null;
    
    // Remove from localStorage
    localStorage.removeItem('currentUser');
    
    // Hide all user dropdowns if open
    const allDropdowns = document.querySelectorAll('.user-dropdown');
    allDropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
    });
    
    // Show landing page again
    showLandingPage();
}

/**
 * Toggles the user menu dropdown
 */
function toggleUserDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropdown = document.getElementById('userDropdown');
    const isVisible = dropdown.style.display === 'block';
    
    // Close all dropdowns first
    closeAllDropdowns();
    
    if (!isVisible) {
        dropdown.style.display = 'block';
    }
}

// ===========================================
// PAGE NAVIGATION FUNCTIONS
// ===========================================

/**
 * Shows the landing page (login/signup page)
 */
function showLandingPage() {
    document.getElementById('landingPage').style.display = 'block';
    document.getElementById('homePage').style.display = 'none';
    
    // Hide any other pages that might be added later
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => page.style.display = 'none');
    
    // Ensure proper body overflow behavior for landing page
    document.body.style.overflow = 'hidden';
}

/**
 * Shows the home page after successful login
 */
function showHomePage() {
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('homePage').style.display = 'block';
    
    // Update welcome message with user's name
    const welcomeElement = document.getElementById('userWelcome');
    if (currentUser && welcomeElement) {
        welcomeElement.textContent = `Hello ${currentUser.name}! Welcome to your family website.`;
    }
    
    // Ensure proper body overflow behavior for home page
    document.body.style.overflow = 'auto';
}

/**
 * Generic function to show any page
 * V0.10: Only Home page is implemented
 */
function showPage(pageId) {
    // In v0.10, only homePage is implemented
    if (pageId === 'homePage') {
        showHomePage();
        return;
    }
    
    // All other pages show "coming soon" message
    const pageNames = {
        'aboutPage': 'About Us',
        'servicesPage': 'Services'
    };
    
    const pageName = pageNames[pageId] || 'This page';
    alert(`${pageName} is coming soon! This will be implemented in the next version.`);
}

/**
 * Services dropdown toggle functionality
 */
function toggleServicesDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropdown = document.getElementById('servicesDropdown');
    const isVisible = dropdown.style.display === 'block';
    
    // Close all dropdowns first
    closeAllDropdowns();
    
    if (!isVisible) {
        dropdown.style.display = 'block';
    }
}

/**
 * Shows a specific service page (all show "coming soon" in v0.10)
 */
function showServicePage(pageId) {
    const featureNames = {
        'familyTreePage': 'Family Tree',
        'homeServicesPage': 'Home Services',
        'restaurantsPage': 'Restaurant Recommendations',
        'healthcarePage': 'Healthcare Providers',
        'educationPage': 'Education Services',
        'financePage': 'Financial Services',
        'realEstatePage': 'Real Estate Services',
        'shoppingPage': 'Shopping Services',
        'miscellaneousPage': 'Miscellaneous Services'
    };
    
    const featureName = featureNames[pageId] || 'This feature';
    alert(`${featureName} is coming soon! This will be implemented in the next version.`);
    
    // Close the dropdown
    const dropdown = document.getElementById('servicesDropdown');
    if (dropdown) {
        dropdown.style.display = 'none';
    }
}

// ===========================================
// UTILITY FUNCTIONS
// ===========================================

/**
 * Checks if a user is already logged in when the page loads
 */
function checkExistingLogin() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showHomePage();
    } else {
        showLandingPage();
    }
}

// ===========================================
// EVENT LISTENERS
// ===========================================

/**
 * This function runs when the page is fully loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // Check if user is already logged in
    checkExistingLogin();
    
    // Add event listeners to forms
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Close modals when clicking outside them
    window.addEventListener('click', function(event) {
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const contactModal = document.getElementById('contactModal');

        
        if (event.target === loginModal) {
            closeModal('loginModal');
        }
        if (event.target === signupModal) {
            closeModal('signupModal');
        }
        if (event.target === contactModal) {
            closeContactModal();
        }
        
        // Close services dropdown when clicking outside of it
        const servicesDropdown = document.getElementById('servicesDropdown');
        const servicesContainer = document.querySelector('.services-dropdown');
        
        if (servicesDropdown && servicesContainer && !servicesContainer.contains(event.target)) {
            servicesDropdown.style.display = 'none';
        }
    });
    
    // Close modals when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal('loginModal');
            closeModal('signupModal');
            closeContactModal();
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(event) {
        const servicesDropdown = document.querySelector('.services-dropdown');
        const servicesDropdownElement = document.getElementById('servicesDropdown');
        
        const userMenuDropdown = document.querySelector('.user-menu-dropdown');
        
        if (servicesDropdownElement && servicesDropdown && !servicesDropdown.contains(event.target)) {
            servicesDropdownElement.style.display = 'none';
        }
        
        // Close all user dropdowns if clicking outside any user menu
        if (userMenuDropdown && !event.target.closest('.user-menu-dropdown')) {
            const allUserDropdowns = document.querySelectorAll('.user-dropdown');
            allUserDropdowns.forEach(dropdown => {
                dropdown.style.display = 'none';
            });
        }
    });
});

// ===========================================
// HELPER FUNCTIONS FOR FUTURE FEATURES
// ===========================================

/**
 * This function will be useful for future features
 * Returns the current user's information
 */
function getCurrentUser() {
    return currentUser;
}

/**
 * This function will be useful for future features
 * Saves user preferences or data
 */
function saveUserData(key, data) {
    if (currentUser) {
        const userDataKey = `userData_${currentUser.id}_${key}`;
        localStorage.setItem(userDataKey, JSON.stringify(data));
    }
}

/**
 * This function will be useful for future features
 * Loads user preferences or data
 */
function loadUserData(key) {
    if (currentUser) {
        const userDataKey = `userData_${currentUser.id}_${key}`;
        const data = localStorage.getItem(userDataKey);
        return data ? JSON.parse(data) : null;
    }
    return null;
}

// ========================================
// V0.10 - UPDATED TO MATCH V0.14 FUNCTIONALITY
// Learning Goal: Match v0.14 JavaScript Features
// ========================================

// ========================================
// DROPDOWN FUNCTIONALITY
// ========================================

// Close all dropdowns
function closeAllDropdowns() {
    const dropdowns = document.querySelectorAll('[id$="Dropdown"]');
    dropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
    });
    
    // Ensure body overflow is set correctly
    const landingPage = document.getElementById('landingPage');
    if (landingPage && landingPage.style.display !== 'none') {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// ========================================
// RESPONSIVE MENU HANDLING
// ========================================

// Handle mobile menu if needed (placeholder for future enhancement)
function toggleMobileMenu() {
    // Implementation for mobile menu toggle
    console.log('Mobile menu toggle - to be implemented if needed');
}

// ========================================
// FORM VALIDATION ENHANCEMENTS
// ========================================

// Real-time validation for forms
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '';
        }
        
        // Email validation
        if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
            isValid = false;
            input.style.borderColor = '#e74c3c';
        }
    });
    
    return isValid;
}

// Add input event listeners for real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const allInputs = document.querySelectorAll('input');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(231, 76, 60)') {
                this.style.borderColor = '';
            }
        });
    });
});

console.log('V0.10 JavaScript loaded successfully - Matching V0.14 functionality');

/*
===========================================
HOW THIS CODE WORKS - FOR LEARNING
===========================================

1. LOCAL STORAGE:
   - We use browser's localStorage to save user accounts
   - This means data persists even after closing the browser
   - In real websites, this data would be stored on a server

2. EVENT LISTENERS:
   - We listen for form submissions and button clicks
   - preventDefault() stops the form from refreshing the page

3. FUNCTIONS:
   - Each function has a specific purpose (login, signup, navigation)
   - Functions are reusable and organized logically

4. USER AUTHENTICATION:
   - We check email/password combinations
   - Store current user information in memory and localStorage

5. PAGE NAVIGATION:
   - Hide/show different sections of the website
   - Update content based on who's logged in

NEXT STEPS:
- Add the remaining pages (Recommendations, Family Tree, etc.)
- Add more form validation
- Improve the user interface
- Add profile management features
*/ 