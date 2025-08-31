/*
===========================================
FAMILY WEBSITE V0.11 - JAVASCRIPT FUNCTIONALITY
===========================================

This file contains all the JavaScript code for our family website V0.11.
It handles:
1. Login and Signup functionality (from V0.10)
2. User data storage (using browser's local storage)
3. Page navigation
4. Form validation
5. NEW: Recommendations management (V0.11 feature)
6. NEW: Filtering and data display

This is written in simple JavaScript so students can easily understand
how each part works.
*/

// ===========================================
// GLOBAL VARIABLES
// ===========================================

// This variable will store information about the currently logged-in user
let currentUser = null;

// Current filter for recommendations
let currentFilter = 'all';

// Sample recommendations data for demonstration
const sampleRecommendations = [
    {
        id: 1,
        name: "Mario's Italian Restaurant",
        category: "restaurants",
        rating: 5,
        location: "123 Main Street, Downtown",
        description: "Amazing authentic Italian food! The pasta is handmade and the atmosphere is perfect for family dinners. We've been going here for years!",
        contact: "(555) 123-4567",
        price: "$$",
        addedBy: "Family Admin",
        dateAdded: new Date('2024-01-15').toISOString()
    },
    {
        id: 2,
        name: "Sunny Elementary School",
        category: "education",
        rating: 4,
        location: "456 Education Ave, Suburbs",
        description: "Excellent elementary school with caring teachers and great programs. Our kids loved going here and made lifelong friends.",
        contact: "www.sunnyelementary.edu",
        price: "",
        addedBy: "Family Admin",
        dateAdded: new Date('2024-01-20').toISOString()
    },
    {
        id: 3,
        name: "Dr. Smith Family Practice",
        category: "healthcare",
        rating: 5,
        location: "789 Health Blvd, Medical District",
        description: "Wonderful family doctor who takes time to listen and provides excellent care. Great with kids and adults alike.",
        contact: "(555) 987-6543",
        price: "$$$",
        addedBy: "Family Admin",
        dateAdded: new Date('2024-02-01').toISOString()
    }
];

// ===========================================
// AUTHENTICATION FUNCTIONS (FROM V0.10)
// ===========================================

/**
 * Opens the signup modal when "Sign Up" button is clicked
 */
function openSignupModal() {
    const modal = document.getElementById('signupModal');
    modal.style.display = 'block';
    
    // Clear any previous form data
    document.getElementById('signupForm').reset();
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

/**
 * Opens the login modal when "Login" button is clicked
 */
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'block';
    
    // Clear any previous form data
    document.getElementById('loginForm').reset();
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

/**
 * Closes a modal by its ID
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
    
    // Restore background scrolling
    document.body.style.overflow = 'auto';
}

/**
 * Opens the contact modal
 */
function openContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'block';
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the contact modal
 */
function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'none';
    
    // Restore background scrolling
    document.body.style.overflow = 'auto';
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
// PAGE NAVIGATION FUNCTIONS (FROM V0.10)
// ===========================================

/**
 * Shows the landing page (login/signup page)
 */
function showLandingPage() {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show landing page
    document.getElementById('landingPage').style.display = 'block';
}

/**
 * Shows the home page after successful login
 */
function showHomePage() {
    // Hide landing page
    document.getElementById('landingPage').style.display = 'none';
    
    // Hide all other pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show home page
    document.getElementById('homePage').style.display = 'block';
    
    // Update welcome message with user's name
    const welcomeElement = document.getElementById('userWelcome');
    if (currentUser && welcomeElement) {
        welcomeElement.textContent = `Hello ${currentUser.name}! Welcome to your family website.`;
    }
    
    // Update navigation active state
    updateNavigationActive('homePage');
}

/**
 * Shows a specific page by ID
 */
function showPage(pageId) {
    // Check if the page is implemented
    const implementedPages = ['homePage', 'recommendationsPage'];
    
    if (!implementedPages.includes(pageId)) {
        // Show "Coming Soon" popup for unimplemented pages
        const pageNames = {
            'familyTreePage': 'Family Tree',
            'contactPage': 'Contact Us',
            'aboutPage': 'About Us'
        };
        
        const pageName = pageNames[pageId] || 'This page';
        alert(`${pageName} is coming soon! This will be implemented in the next version.`);
        return;
    }
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        
        // Update navigation active state
        updateNavigationActive(pageId);
        
        // If showing recommendations page, load recommendations
        if (pageId === 'recommendationsPage') {
            loadRecommendations();
        }
    }
}

/**
 * Updates the active state in navigation
 */
function updateNavigationActive(activePageId) {
    // Remove active class from all navigation links
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to current page link
    const activeLink = document.querySelector(`[onclick="showPage('${activePageId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

/**
 * Checks if user is already logged in when page loads
 */
function checkExistingLogin() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showHomePage();
    }
}

// ===========================================
// RECOMMENDATIONS FUNCTIONS (NEW IN V0.11)
// ===========================================

/**
 * Opens the Add Recommendation modal
 */
function openAddRecommendationModal() {
    const modal = document.getElementById('addRecommendationModal');
    modal.style.display = 'block';
    
    // Clear any previous form data
    document.getElementById('recommendationForm').reset();
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

/**
 * Handles adding a new recommendation
 */
function handleAddRecommendation(event) {
    // Prevent the form from submitting normally
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const recommendation = {
        id: Date.now(), // Simple ID generation
        name: formData.get('name'),
        category: formData.get('category'),
        rating: parseInt(formData.get('rating')),
        location: formData.get('location'),
        description: formData.get('description'),
        contact: formData.get('contact') || '',
        price: formData.get('price') || '',
        addedBy: currentUser ? currentUser.name : 'Anonymous',
        dateAdded: new Date().toISOString()
    };
    
    // Validate required fields
    if (!recommendation.name || !recommendation.category || !recommendation.rating || 
        !recommendation.location || !recommendation.description) {
        alert('Please fill in all required fields!');
        return;
    }
    
    // Get existing recommendations
    const recommendations = getRecommendations();
    
    // Add new recommendation
    recommendations.push(recommendation);
    
    // Save to localStorage
    localStorage.setItem('familyRecommendations', JSON.stringify(recommendations));
    
    // Close modal
    closeModal('addRecommendationModal');
    
    // Refresh recommendations display
    loadRecommendations();
    
    // Show success message
    alert('Recommendation added successfully!');
}

/**
 * Gets all recommendations from localStorage
 */
function getRecommendations() {
    const stored = localStorage.getItem('familyRecommendations');
    if (stored) {
        return JSON.parse(stored);
    } else {
        // If no recommendations exist, use sample data
        localStorage.setItem('familyRecommendations', JSON.stringify(sampleRecommendations));
        return sampleRecommendations;
    }
}

/**
 * Loads and displays recommendations
 */
function loadRecommendations() {
    const recommendations = getRecommendations();
    const filteredRecommendations = filterRecommendationsByCategory(recommendations, currentFilter);
    
    displayRecommendations(filteredRecommendations);
}

/**
 * Filters recommendations by category
 */
function filterRecommendationsByCategory(recommendations, category) {
    if (category === 'all') {
        return recommendations;
    }
    return recommendations.filter(rec => rec.category === category);
}

/**
 * Displays recommendations in the grid
 */
function displayRecommendations(recommendations) {
    const grid = document.getElementById('recommendationsGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (recommendations.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        grid.innerHTML = recommendations.map(rec => createRecommendationCard(rec)).join('');
    }
}

/**
 * Creates HTML for a recommendation card
 */
function createRecommendationCard(recommendation) {
    const categoryEmojis = {
        restaurants: '🍽️',
        education: '🎓',
        healthcare: '🏥',
        services: '🛠️',
        entertainment: '🎪'
    };
    
    const categoryNames = {
        restaurants: 'Restaurants',
        education: 'Education',
        healthcare: 'Healthcare',
        services: 'Services',
        entertainment: 'Entertainment'
    };
    
    const stars = '⭐'.repeat(recommendation.rating);
    const dateAdded = new Date(recommendation.dateAdded).toLocaleDateString();
    
    return `
        <div class="recommendation-card" data-category="${recommendation.category}">
            <div class="card-header">
                <div class="card-title">
                    <h3>${recommendation.name}</h3>
                    <div class="card-category">${categoryEmojis[recommendation.category]} ${categoryNames[recommendation.category]}</div>
                </div>
                <div class="card-rating">${stars}</div>
            </div>
            
            <div class="card-content">
                <div class="card-location">${recommendation.location}</div>
                <div class="card-description">${recommendation.description}</div>
            </div>
            
            <div class="card-footer">
                <div class="card-info">
                    ${recommendation.price ? `<div class="card-price">${recommendation.price}</div>` : ''}
                    ${recommendation.contact ? `<div class="card-contact">${recommendation.contact}</div>` : ''}
                </div>
                <div class="card-meta">
                    Added by ${recommendation.addedBy}<br>
                    ${dateAdded}
                </div>
            </div>
        </div>
    `;
}

/**
 * Filters recommendations by category when filter button is clicked
 */
function filterRecommendations(category) {
    currentFilter = category;
    
    // Update active filter button
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    const activeButton = document.querySelector(`[onclick="filterRecommendations('${category}')"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
    
    // Load filtered recommendations
    loadRecommendations();
}

// ===========================================
// UTILITY FUNCTIONS
// ===========================================

/**
 * Gets the current logged-in user
 */
function getCurrentUser() {
    return currentUser;
}

/**
 * Saves user-specific data to localStorage
 */
function saveUserData(key, data) {
    if (currentUser) {
        const userDataKey = `${currentUser.id}_${key}`;
        localStorage.setItem(userDataKey, JSON.stringify(data));
    }
}

/**
 * Loads user-specific data from localStorage
 */
function loadUserData(key) {
    if (currentUser) {
        const userDataKey = `${currentUser.id}_${key}`;
        const data = localStorage.getItem(userDataKey);
        return data ? JSON.parse(data) : null;
    }
    return null;
}

// ===========================================
// EVENT LISTENERS AND INITIALIZATION
// ===========================================

/**
 * Initialize the website when the page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    checkExistingLogin();
    
    // Add event listeners for forms
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const recommendationForm = document.getElementById('recommendationForm');
    if (recommendationForm) {
        recommendationForm.addEventListener('submit', handleAddRecommendation);
    }
    
    // Close modals when clicking outside them
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
                // Restore background scrolling
                document.body.style.overflow = 'auto';
            }
        });
        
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
    
    // Handle escape key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style*="display: block"]');
            openModals.forEach(modal => {
                modal.style.display = 'none';
            });
            // Restore background scrolling
            document.body.style.overflow = 'auto';
        }
    });
});

/*
===========================================
STUDENT LEARNING NOTES - V0.11 NEW FEATURES
===========================================

NEW CONCEPTS INTRODUCED IN V0.11:

1. DATA MANAGEMENT:
   - localStorage for persistent data storage
   - JSON data structure for recommendations
   - Data filtering and searching

2. DYNAMIC CONTENT GENERATION:
   - Creating HTML elements with JavaScript
   - Template strings for dynamic content
   - DOM manipulation for real-time updates

3. FORM HANDLING:
   - Complex form with multiple input types
   - Form validation and data processing
   - FormData API for form data extraction

4. USER INTERFACE PATTERNS:
   - Filter buttons with active states
   - Card-based layout for data display
   - Modal dialogs for data entry
   - Empty states for better UX

5. EVENT-DRIVEN PROGRAMMING:
   - Event listeners for user interactions
   - Form submission handling
   - Click events for navigation and actions

These concepts build upon V0.10's authentication system and
provide a foundation for building more complex web applications.
*/ 