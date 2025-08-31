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
    
    // Clear any previous form data
    document.getElementById('signupForm').reset();
}

/**
 * Opens the login modal when "Login" button is clicked
 */
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'block';
    
    // Clear any previous form data
    document.getElementById('loginForm').reset();
}

/**
 * Closes a modal by its ID
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
}

/**
 * Opens the contact modal
 */
function openContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'block';
}

/**
 * Closes the contact modal
 */
function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'none';
}

/**
 * Switches from login modal to signup modal
 */
function switchToSignup() {
    closeModal('loginModal');
    openSignupModal();
}

/**
 * Switches from signup modal to login modal
 */
function switchToLogin() {
    closeModal('signupModal');
    openLoginModal();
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
function toggleUserMenu(event) {
    // Hide all dropdowns first
    const allDropdowns = document.querySelectorAll('.user-dropdown');
    allDropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
    });
    
    // Find the dropdown relative to the clicked SVG
    const userMenu = event.target.closest('.user-menu');
    if (userMenu) {
        const dropdown = userMenu.querySelector('.user-dropdown');
        if (dropdown) {
            dropdown.style.display = 'block';
        }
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
}

/**
 * Generic function to show any page
 * This will be useful when we add more pages later
 */
function showPage(pageId) {
    // Hide all pages first
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('homePage').style.display = 'none';
    
    // Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
    } else {
        // If the page doesn't exist yet, show a placeholder
        alert(`${pageId} is coming soon! This will be implemented in the next version.`);
        // For now, just show the home page
        showHomePage();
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
        
        // Close user dropdowns when clicking outside of them
        const allDropdowns = document.querySelectorAll('.user-dropdown');
        const allUserMenus = document.querySelectorAll('.user-menu');
        
        let clickedInsideUserMenu = false;
        allUserMenus.forEach(userMenu => {
            if (userMenu.contains(event.target)) {
                clickedInsideUserMenu = true;
            }
        });
        
        if (!clickedInsideUserMenu) {
            allDropdowns.forEach(dropdown => {
                dropdown.style.display = 'none';
            });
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