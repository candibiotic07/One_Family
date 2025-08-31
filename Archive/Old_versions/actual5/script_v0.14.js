/*
===========================================
FAMILY WEBSITE V0.14 - JAVASCRIPT FUNCTIONALITY
===========================================

This file contains all the JavaScript code for our family website V0.14.
It handles:
1. Login and Signup functionality (from V0.10)
2. User data storage (using browser's local storage)
3. Page navigation
4. Form validation
5. Services dropdown and navigation (V0.11 feature)
6. Version-based feature access
7. Family tree, gallery and all advanced features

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

// Version configuration for progressive feature rollout
const VERSION_CONFIG = {
    current: '0.14',
    familyTree: '0.13'
};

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
// VERSION CONTROL FUNCTIONS
// ===========================================

/**
 * Checks if a feature is available in the current version
 */
function isFeatureAvailable(featureName) {
    const requiredVersion = VERSION_CONFIG.features[featureName];
    if (!requiredVersion) return true; // Feature has no version requirement
    
    return compareVersions(VERSION_CONFIG.current, requiredVersion) >= 0;
}

/**
 * Compares two version strings (e.g., "0.11" vs "0.13")
 */
function compareVersions(current, required) {
    const currentParts = current.split('.').map(Number);
    const requiredParts = required.split('.').map(Number);
    
    for (let i = 0; i < Math.max(currentParts.length, requiredParts.length); i++) {
        const currentPart = currentParts[i] || 0;
        const requiredPart = requiredParts[i] || 0;
        
        if (currentPart > requiredPart) return 1;
        if (currentPart < requiredPart) return -1;
    }
    return 0;
}

// ===========================================
// SERVICES DROPDOWN FUNCTIONS
// ===========================================

/**
 * Toggles the services dropdown menu
 */
function toggleServicesDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    
    // Find any services dropdown on the current page (works with any ID)
    const dropdown = document.querySelector('.dropdown-content[id*="servicesDropdown"]');
    const isVisible = dropdown && dropdown.style.display === 'block';
    
    // Close all services dropdowns first
    const allDropdowns = document.querySelectorAll('.dropdown-content[id*="servicesDropdown"]');
    allDropdowns.forEach(dd => dd.style.display = 'none');
    
    // Toggle the current services dropdown
    if (dropdown && !isVisible) {
        dropdown.style.display = 'block';
    }
}

/**
 * Shows a specific service page - V0.14: ALL services work including Family Tree
 */
function showServicePage(pageId) {
    // In v0.14, ALL service pages work (same as v0.13)
    if (pageId === 'familyTreePage') {
        // Family Tree works - show the actual page
        showPage('familyTreePage');
        const dropdowns = document.querySelectorAll('[id^="servicesDropdown"]');
        dropdowns.forEach(dropdown => {
            dropdown.style.display = 'none';
        });
        return;
    }
    
    // For other service pages, show the recommendations page filtered by category
    const serviceCategories = {
        'homeServicesPage': 'services',
        'restaurantsPage': 'restaurants', 
        'healthcarePage': 'healthcare',
        'educationPage': 'education',
        'financePage': 'finance',
        'realEstatePage': 'realestate'
    };
    
    const category = serviceCategories[pageId];
    if (category) {
        // Show recommendations page filtered by this category
        showRecommendationsPage();
        setTimeout(() => {
            filterRecommendations(category);
        }, 100);
    }
    
    // Close the dropdown
    const dropdowns = document.querySelectorAll('.dropdown-content[id*="servicesDropdown"]');
    dropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
    });
}

/**
 * Shows the recommendations page (existing functionality)
 */
function showRecommendationsPage() {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show recommendations page
    const recPage = document.getElementById('recommendationsPage');
    if (recPage) {
        recPage.style.display = 'block';
        loadRecommendations();
    }
}

/**
 * Loads Family Tree data
 */
function loadFamilyTreeData() {
    // This would load actual family tree data in a real implementation
    console.log('Loading family tree data...');
}

/**
 * Updates active state for services navigation
 */
function updateServicesNavigationActive(activePageId) {
    // Remove active class from all navigation links
    const navLinks = document.querySelectorAll('.main-nav a, .dropdown-content a');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to services dropdown
    const servicesLink = document.querySelector('.services-link');
    if (servicesLink) {
        servicesLink.classList.add('active');
    }
    
    // Add active class to specific service in dropdown
    const activeLink = document.querySelector(`[onclick="showServicePage('${activePageId}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

/**
 * Loads recommendations for a specific service category
 */
function loadServiceRecommendations(category) {
    const recommendations = getRecommendations();
    const categoryData = recommendations.filter(rec => rec.category === category);
    
    const gridId = category + 'Grid';
    const emptyId = category + 'Empty';
    
    const grid = document.getElementById(gridId);
    const emptyState = document.getElementById(emptyId);
    
    if (grid) {
        if (categoryData.length === 0) {
            grid.innerHTML = '';
            if (emptyState) emptyState.style.display = 'block';
        } else {
            if (emptyState) emptyState.style.display = 'none';
            grid.innerHTML = categoryData.map(rec => createRecommendationCard(rec)).join('');
        }
    }
}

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
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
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
function toggleUserDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    
    // Close all user dropdowns first
    const allDropdowns = document.querySelectorAll('.user-dropdown');
    allDropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
    });
    
    // Find the dropdown relative to the clicked SVG
    const userMenuContainer = event.target.closest('.user-menu-dropdown');
    if (userMenuContainer) {
        const dropdown = userMenuContainer.querySelector('.user-dropdown');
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
    
    // Ensure no scrolling on landing page
    document.body.style.overflow = 'hidden';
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
    
    // Allow scrolling on internal pages
    document.body.style.overflow = 'auto';
    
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
    // In v0.14, ALL pages work: Home + Recommendations + About Us + Family Tree (same as v0.13)
    const implementedPages = ['homePage', 'recommendationsPage', 'aboutPage', 'familyTreePage'];
    
    if (!implementedPages.includes(pageId)) {
        // Show "Coming Soon" popup for any unimplemented pages (none in v0.14)
        const pageNames = {};
        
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
        
        // Load specific page data
        if (pageId === 'recommendationsPage') {
            loadRecommendations();
        }
        if (pageId === 'aboutPage') {
            loadFamilyData();
        }
        if (pageId === 'familyTreePage') {
            loadFamilyTreeData();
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
    
    // Setup drag and drop functionality (V0.12)
    setupDragAndDrop();
});

// ===========================================
// ABOUT US PAGE FUNCTIONALITY (V0.12)
// ===========================================

// Global variable to store selected images for upload
let selectedImages = [];

/**
 * Loads family data when About Us page is shown
 */
function loadFamilyData() {
    loadFamilyStory();
    loadFamilyGallery();
}

/**
 * Loads and displays the family story
 */
function loadFamilyStory() {
    const savedStory = loadUserData('familyStory');
    const storyTextElement = document.getElementById('familyStoryText');
    
    if (savedStory && storyTextElement) {
        storyTextElement.innerHTML = savedStory.content;
    }
}

/**
 * Opens the edit story modal
 */
function editFamilyStory() {
    const modal = document.getElementById('editStoryModal');
    const storyTitle = document.getElementById('storyTitle');
    const storyContent = document.getElementById('storyContent');
    
    // Load current story data
    const savedStory = loadUserData('familyStory') || {
        title: 'Our Family Story',
        content: `<p>Every family has a unique story to tell. This is ours...</p>
        <p>Welcome to our family website! We are a close-knit family who believes in the power of connection, love, and shared experiences. Our journey together has been filled with countless memories, traditions that span generations, and values that guide us every day.</p>
        <p>Through this website, we want to share our story with you, connect with relatives near and far, and preserve our family legacy for future generations. Whether you're a family member, friend, or visitor, we're glad you're here to be part of our digital family space.</p>`
    };
    
    storyTitle.value = savedStory.title;
    storyContent.value = savedStory.content.replace(/<p>/g, '').replace(/<\/p>/g, '\n\n').trim();
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

/**
 * Saves the edited family story
 */
function saveFamilyStory() {
    const storyTitle = document.getElementById('storyTitle').value;
    const storyContent = document.getElementById('storyContent').value;
    
    if (!storyContent.trim()) {
        alert('Please enter your family story!');
        return;
    }
    
    // Convert line breaks to paragraphs
    const formattedContent = storyContent
        .split('\n\n')
        .filter(paragraph => paragraph.trim())
        .map(paragraph => `<p>${paragraph.trim()}</p>`)
        .join('\n        ');
    
    const storyData = {
        title: storyTitle,
        content: formattedContent,
        lastUpdated: new Date().toISOString()
    };
    
    // Save to localStorage
    saveUserData('familyStory', storyData);
    
    // Update the display
    loadFamilyStory();
    
    // Close modal
    closeModal('editStoryModal');
    
    alert('Family story updated successfully!');
}

/**
 * Opens the image upload modal
 */
function openImageUploadModal() {
    const modal = document.getElementById('imageUploadModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Reset upload state
    selectedImages = [];
    updateUploadPreview();
    showUploadArea();
}

/**
 * Handles file input change
 */
function handleImageSelection(event) {
    const files = Array.from(event.target.files);
    processSelectedFiles(files);
}

/**
 * Processes selected image files
 */
function processSelectedFiles(files) {
    if (files.length === 0) return;
    
    // Validate file types and sizes
    const validFiles = files.filter(file => {
        if (!file.type.startsWith('image/')) {
            alert(`${file.name} is not a valid image file.`);
            return false;
        }
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert(`${file.name} is too large. Please choose files under 5MB.`);
            return false;
        }
        return true;
    });
    
    // Limit to 5 images total
    const remainingSlots = 5 - selectedImages.length;
    if (validFiles.length > remainingSlots) {
        alert(`You can only upload ${remainingSlots} more image(s). Maximum 5 images total.`);
        validFiles.splice(remainingSlots);
    }
    
    // Process each valid file
    validFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            selectedImages.push({
                id: Date.now() + Math.random(),
                file: file,
                url: e.target.result,
                caption: file.name.replace(/\.[^/.]+$/, "") // Remove extension
            });
            updateUploadPreview();
        };
        reader.readAsDataURL(file);
    });
}

/**
 * Updates the upload preview display
 */
function updateUploadPreview() {
    const uploadArea = document.getElementById('uploadArea');
    const uploadPreview = document.getElementById('uploadPreview');
    const previewGrid = document.getElementById('previewGrid');
    
    if (selectedImages.length > 0) {
        uploadArea.style.display = 'none';
        uploadPreview.style.display = 'block';
        
        previewGrid.innerHTML = selectedImages.map(image => `
            <div class="preview-item">
                <img src="${image.url}" alt="${image.caption}">
                <button class="preview-remove" onclick="removeSelectedImage('${image.id}')">×</button>
            </div>
        `).join('');
    } else {
        showUploadArea();
    }
}

/**
 * Shows the upload area
 */
function showUploadArea() {
    const uploadArea = document.getElementById('uploadArea');
    const uploadPreview = document.getElementById('uploadPreview');
    
    uploadArea.style.display = 'block';
    uploadPreview.style.display = 'none';
}

/**
 * Removes a selected image from the preview
 */
function removeSelectedImage(imageId) {
    selectedImages = selectedImages.filter(image => image.id !== imageId);
    updateUploadPreview();
}

/**
 * Clears all selected images
 */
function clearImageSelection() {
    selectedImages = [];
    updateUploadPreview();
    closeModal('imageUploadModal');
}

/**
 * Uploads the selected images
 */
function uploadImages() {
    if (selectedImages.length === 0) {
        alert('Please select at least one image to upload.');
        return;
    }
    
    // Get existing family images
    let familyImages = loadUserData('familyImages') || [];
    
    // Add new images
    selectedImages.forEach(image => {
        familyImages.push({
            id: Date.now() + Math.random(),
            url: image.url,
            caption: image.caption,
            uploadDate: new Date().toISOString(),
            uploadedBy: currentUser.name
        });
    });
    
    // Save to localStorage
    saveUserData('familyImages', familyImages);
    
    // Get count before clearing
    const uploadCount = selectedImages.length;
    
    // Clear selection and close modal
    selectedImages = [];
    closeModal('imageUploadModal');
    
    // Reload gallery
    loadFamilyGallery();
    
    alert(`${uploadCount > 1 ? 'Images' : 'Image'} uploaded successfully!`);
}

/**
 * Loads and displays the family gallery
 */
function loadFamilyGallery() {
    const gallery = document.getElementById('familyGallery');
    const emptyState = document.getElementById('galleryEmpty');
    const familyImages = loadUserData('familyImages') || [];
    
    if (!gallery) return;
    
    // Hide empty state if we have any images (sample or user uploaded)
    const sampleImages = gallery.querySelectorAll('.sample-image');
    const hasImages = familyImages.length > 0 || sampleImages.length > 0;
    
    if (emptyState) {
        emptyState.style.display = hasImages ? 'none' : 'block';
    }
    
    // If no user images, we're done (sample images remain visible)
    if (familyImages.length === 0) {
        return;
    }
    
    // Remove any previously added user images to avoid duplicates
    const existingUserImages = gallery.querySelectorAll('.gallery-item:not(.sample-image)');
    existingUserImages.forEach(img => img.remove());
    
    // Add user uploaded images
    const userImages = familyImages.map(image => `
        <div class="gallery-item" data-id="${image.id}">
            <img src="${image.url}" alt="${image.caption}">
            <div class="image-overlay">
                <span class="image-caption">${image.caption}</span>
                <div class="image-meta">
                    <small>Uploaded by ${image.uploadedBy}</small><br>
                    <small>${new Date(image.uploadDate).toLocaleDateString()}</small>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add the new images to the gallery (after the sample images)
    gallery.insertAdjacentHTML('beforeend', userImages);
}

/**
 * Sets up drag and drop functionality for image upload
 */
function setupDragAndDrop() {
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('imageInput');
    
    if (!uploadArea || !imageInput) return;
    
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    // Highlight drop area when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight() {
        uploadArea.classList.add('drag-over');
    }
    
    function unhighlight() {
        uploadArea.classList.remove('drag-over');
    }
    
    // Handle dropped files
    uploadArea.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = Array.from(dt.files);
        processSelectedFiles(files);
    }
    
    // Make upload area clickable
    uploadArea.addEventListener('click', () => {
        imageInput.click();
    });
    
    // Handle file input change
    imageInput.addEventListener('change', handleImageSelection);
}

/*
===========================================
STUDENT LEARNING NOTES - V0.12 NEW FEATURES
===========================================

NEW CONCEPTS INTRODUCED IN V0.12:

1. FILE HANDLING:
   - File input and FileReader API
   - Image file validation and processing
   - Base64 encoding for image storage
   - File size and type validation

2. DRAG AND DROP:
   - HTML5 drag and drop events
   - Visual feedback for drag operations
   - File drop handling and processing

3. DYNAMIC CONTENT EDITING:
   - Inline content editing functionality
   - Rich text processing and formatting
   - Content persistence across sessions

4. IMAGE GALLERY:
   - Dynamic image display and management
   - Responsive image grid layout
   - Image overlay effects and metadata

5. DATA PERSISTENCE:
   - Complex data structures in localStorage
   - User-specific data management
   - Data validation and error handling

6. USER EXPERIENCE ENHANCEMENTS:
   - Preview functionality before actions
   - Progress feedback and confirmations
   - Graceful error handling and user feedback

These concepts build upon V0.11's data management and introduce
file handling and media management capabilities essential for
modern web applications.
*/

// ===========================================
// INITIALIZATION AND EVENT LISTENERS
// ===========================================

/**
 * Initialize the application when the page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    // Set up form event listeners
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const recommendationForm = document.getElementById('recommendationForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    if (recommendationForm) {
        recommendationForm.addEventListener('submit', handleAddRecommendation);
    }
    
    // Set up drag and drop for image uploads
    setupDragAndDrop();
    
    // Check if user is already logged in
    checkExistingLogin();
    
    // Ensure proper body overflow for landing page
    const landingPage = document.getElementById('landingPage');
    if (landingPage && landingPage.style.display !== 'none') {
        document.body.style.overflow = 'hidden';
    }
    
    // Handle clicks outside modals to close them
    window.onclick = function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                const modalId = modal.getAttribute('id');
                if (modalId === 'contactModal') {
                    closeContactModal();
                } else {
                    closeModal(modalId);
                }
            }
        });
    };
});

// ===========================================
// FAMILY TREE FUNCTIONALITY (V0.13)
// ===========================================

// Family Tree Data Structure
const familyData = {
    // Root ancestors (can be single person or couple)
    name: "Eleanor Vance & George Roth",
    type: "couple",
    members: [
        {
            name: "Eleanor Vance",
            gender: "female",
            born: "March 15, 1925",
            died: "August 12, 2018",
            description: "The matriarch of the family. Known for her wisdom and kindness.",
            image: "images/1.jpg"
        },
        {
            name: "George Roth",
            gender: "male",
            born: "July 8, 1922",
            died: "December 3, 2020",
            description: "The patriarch of the family. A skilled carpenter and storyteller.",
            image: "images/2.jpg"
        }
    ],
    children: [
        {
            name: "James Roth & Maria Lopez",
            type: "couple",
            members: [
                {
                    name: "James Roth (Son)",
                    gender: "male",
                    born: "November 22, 1950",
                    description: "Eldest son. Took over the family bakery and expanded it.",
                    image: "images/3.jpg"
                },
                {
                    name: "Maria Lopez",
                    gender: "female",
                    born: "April 14, 1953",
                    description: "James's wife. A passionate gardener and community organizer.",
                    image: "images/4.jpg"
                }
            ],
            children: [
                {
                    name: "Anna Roth",
                    type: "single",
                    members: [
                        {
                            name: "Anna Roth",
                            gender: "female",
                            born: "September 5, 1978",
                            description: "A talented artist and designer. Loves to travel.",
                            image: "images/5.jpg"
                        }
                    ]
                },
                {
                    name: "Ben Roth & Sarah Chen",
                    type: "couple",
                    members: [
                        {
                            name: "Ben Roth",
                            gender: "male",
                            born: "January 18, 1980",
                            description: "A doctor specializing in pediatrics.",
                            image: "images/6.jpg"
                        },
                        {
                            name: "Sarah Chen",
                            gender: "female",
                            born: "June 11, 1982",
                            description: "Ben's wife. A teacher who loves hiking and nature.",
                            image: "images/7.jpg"
                        }
                    ],
                    children: [
                        {
                            name: "Liam Roth",
                            type: "single",
                            members: [
                                {
                                    name: "Liam Roth",
                                    gender: "male",
                                    born: "October 7, 2010",
                                    description: "Loves playing soccer and is the captain of his school team.",
                                    image: "images/8.jpg"
                                }
                            ]
                        },
                        {
                            name: "Olivia Roth",
                            type: "single",
                            members: [
                                {
                                    name: "Olivia Roth",
                                    gender: "female",
                                    born: "February 28, 2013",
                                    description: "An aspiring musician who plays the violin and piano.",
                                    image: "images/9.jpg"
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            name: "Michael Roth & Linda Thompson",
            type: "couple",
            members: [
                {
                    name: "Michael Roth",
                    gender: "male",
                    born: "August 3, 1952",
                    description: "Middle son. A mechanical engineer who worked on aircraft designs."
                },
                {
                    name: "Linda Thompson",
                    gender: "female",
                    born: "December 20, 1954",
                    description: "Michael's wife. A nurse and volunteer at the local animal shelter."
                }
            ],
            children: [
                {
                    name: "Kevin Roth & Jessica Park",
                    type: "couple",
                    members: [
                        {
                            name: "Kevin Roth",
                            gender: "male",
                            born: "March 22, 1982",
                            description: "A software developer who loves rock climbing and photography."
                        },
                        {
                            name: "Jessica Park",
                            gender: "female",
                            born: "July 15, 1984",
                            description: "Kevin's wife. A marketing manager who enjoys cooking and yoga."
                        }
                    ],
                    children: [
                        {
                            name: "Emma Roth",
                            type: "single",
                            members: [
                                {
                                    name: "Emma Roth",
                                    gender: "female",
                                    born: "November 12, 2012",
                                    description: "A bright student who loves science experiments and reading mystery novels."
                                }
                            ]
                        },
                        {
                            name: "Noah Roth",
                            type: "single",
                            members: [
                                {
                                    name: "Noah Roth",
                                    gender: "male",
                                    born: "April 8, 2015",
                                    description: "An energetic boy who loves building with Legos and playing basketball."
                                }
                            ]
                        }
                    ]
                },
                {
                    name: "Tyler Roth",
                    type: "single",
                    members: [
                        {
                            name: "Tyler Roth",
                            gender: "male",
                            born: "September 14, 1985",
                            description: "A firefighter and paramedic who volunteers at youth sports leagues."
                        }
                    ]
                }
            ]
        },
        {
            name: "Sophia Hill (Vance)",
            type: "single",
            members: [
                {
                    name: "Sophia Hill (Vance)",
                    gender: "female",
                    born: "May 30, 1955",
                    description: "A writer and historian, she has documented the family's history."
                }
            ],
            children: [
                {
                    name: "Chloe Hill",
                    type: "single",
                    members: [
                        {
                            name: "Chloe Hill",
                            gender: "female",
                            born: "August 9, 1985",
                            description: "A passionate environmental scientist."
                        }
                    ]
                },
                {
                    name: "David Hill",
                    type: "single",
                    members: [
                        {
                            name: "David Hill",
                            gender: "male",
                            born: "December 16, 1987",
                            description: "An architect known for sustainable design."
                        }
                    ]
                }
            ]
        }
    ]
};

// Function to create a person HTML element
function createPersonElement(person) {
    const genderClass = person.gender === 'male' ? 'male' : 'female';
    const diedInfo = person.died ? `
        <div class="info-row">
            <span class="label">Died:</span>
            <span class="value">${person.died}</span>
        </div>` : '';
    
    // Use provided image or default to images/default.jpg
    const imageUrl = person.image || 'images/default.jpg';
    
    return `
        <a href="#" class="gender-${person.gender}">
            <img src="${imageUrl}" alt="${person.name}" onerror="this.src='images/default.jpg'">
            <span>${person.name}</span>
            <div class="tooltip">
                <div class="name">${person.name}</div>
                <div class="info-row">
                    <span class="label">Gender:</span>
                    <span class="gender ${genderClass}">${person.gender.charAt(0).toUpperCase() + person.gender.slice(1)}</span>
                </div>
                <div class="info-row">
                    <span class="label">Born:</span>
                    <span class="value">${person.born}</span>
                </div>
                ${diedInfo}
                <div class="description">${person.description}</div>
            </div>
        </a>`;
}

// Function to create a couple or single person group
function createCoupleElement(node) {
    const membersHtml = node.members.map(person => createPersonElement(person)).join('');
    return `<div class="couple">${membersHtml}</div>`;
}

// Recursive function to build the family tree HTML
function buildFamilyTree(node) {
    let html = '<li>';
    
    // Add the current node (couple or single person)
    html += createCoupleElement(node);
    
    // If this node has children, create a nested list
    if (node.children && node.children.length > 0) {
        html += '<ul>';
        node.children.forEach(child => {
            html += buildFamilyTree(child);
        });
        html += '</ul>';
    }
    
    html += '</li>';
    return html;
}

// Function to adjust tooltip position based on viewport boundaries
function adjustTooltipPosition(node, tooltip) {
    const nodeRect = node.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Reset any previous positioning classes
    tooltip.classList.remove('tooltip-left', 'tooltip-right', 'tooltip-bottom', 'tooltip-top');
    
    // Check horizontal boundaries
    if (nodeRect.left + tooltipRect.width / 2 > viewportWidth - 20) {
        // Too far right, position tooltip to the left
        tooltip.classList.add('tooltip-left');
    } else if (nodeRect.right - tooltipRect.width / 2 < 20) {
        // Too far left, position tooltip to the right
        tooltip.classList.add('tooltip-right');
    }
    
    // Check vertical boundaries
    if (nodeRect.top < tooltipRect.height + 20) {
        // Too close to top, position tooltip below
        tooltip.classList.add('tooltip-bottom');
    } else if (nodeRect.bottom + tooltipRect.height > viewportHeight - 20) {
        // Too close to bottom, position tooltip above (this is default)
        tooltip.classList.add('tooltip-top');
    }
}

// Function to highlight descendants of a hovered node
function highlightDescendants(hoveredNode, highlight = true) {
    // Find the parent li element
    const parentLi = hoveredNode.closest('li');
    if (!parentLi) return;
    
    // Find all descendant ul elements (children, grandchildren, etc.)
    const descendantUls = parentLi.querySelectorAll('ul');
    
    descendantUls.forEach(ul => {
        const descendantNodes = ul.querySelectorAll('li a');
        const descendantLis = ul.querySelectorAll('li');
        
        if (highlight) {
            // Highlight descendant nodes
            descendantNodes.forEach(node => {
                node.classList.add('highlight-descendant');
            });
            
            // Highlight connecting lines
            descendantLis.forEach(li => {
                li.classList.add('highlight-connections');
            });
            ul.classList.add('highlight-connections');
        } else {
            // Remove highlighting
            descendantNodes.forEach(node => {
                node.classList.remove('highlight-descendant');
            });
            
            descendantLis.forEach(li => {
                li.classList.remove('highlight-connections');
            });
            ul.classList.remove('highlight-connections');
        }
    });
}

// Function to setup tooltip positioning and hover effects for all nodes
function setupTooltipPositioning() {
    const nodes = document.querySelectorAll('.tree li a');
    
    nodes.forEach(node => {
        const tooltip = node.querySelector('.tooltip');
        
        // Add mouseenter event to adjust tooltip position and highlight descendants
        node.addEventListener('mouseenter', () => {
            // Small delay to ensure tooltip is visible before calculating position
            setTimeout(() => {
                adjustTooltipPosition(node, tooltip);
            }, 10);
            
            // Highlight descendants
            highlightDescendants(node, true);
        });
        
        // Reset positioning and highlighting on mouse leave
        node.addEventListener('mouseleave', () => {
            tooltip.classList.remove('tooltip-left', 'tooltip-right', 'tooltip-bottom', 'tooltip-top');
            
            // Remove descendant highlighting
            highlightDescendants(node, false);
        });
    });
}

// Function to render the entire family tree
function renderFamilyTree() {
    const treeContainer = document.querySelector('.tree');
    
    // Only render if we're on the family tree page and container exists
    if (!treeContainer) return;
    
    const treeHtml = `<ul>${buildFamilyTree(familyData)}</ul>`;
    treeContainer.innerHTML = treeHtml;
    
    // Setup tooltip positioning after tree is rendered
    setTimeout(() => {
        setupTooltipPositioning();
    }, 100);
}

 