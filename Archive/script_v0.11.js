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

// Current sub-category filter for service pages
let currentSubFilter = 'all';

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
    
    // Restore background scrolling based on current page
    const landingPage = document.getElementById('landingPage');
    const appContainer = document.getElementById('appContainer');
    
    if (landingPage && landingPage.style.display === 'block') {
        // We're on the landing page, keep overflow hidden to prevent scrolling
        document.body.style.overflow = 'hidden';
    } else if (appContainer && appContainer.style.display === 'block') {
        // We're on app pages, allow normal scrolling
        document.body.style.overflow = 'auto';
    } else {
        // Default case - if landing page is visible, no scrolling
        document.body.style.overflow = 'hidden';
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
    const appContainer = document.getElementById('appContainer');
    
    if (landingPage && landingPage.style.display === 'block') {
        // We're on the landing page, keep overflow hidden to prevent scrolling
        document.body.style.overflow = 'hidden';
    } else if (appContainer && appContainer.style.display === 'block') {
        // We're on app pages, allow normal scrolling
        document.body.style.overflow = 'auto';
    } else {
        // Default case - if landing page is visible, no scrolling
        document.body.style.overflow = 'hidden';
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
    
    // Ensure landing page has proper overflow setting
    document.body.style.overflow = 'hidden';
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
    // Hide app container
    document.getElementById('appContainer').style.display = 'none';
    
    // Show landing page
    document.getElementById('landingPage').style.display = 'block';
    
    // Ensure landing page has proper overflow setting (no scrolling)
    document.body.style.overflow = 'hidden';
}

/**
 * Shows the home page after successful login
 */
function showHomePage() {
    // Hide landing page
    document.getElementById('landingPage').style.display = 'none';
    
    // Show app container
    document.getElementById('appContainer').style.display = 'block';
    
    // Load home content
    loadHomeContent();
    
    // Ensure body overflow is set to auto to allow interaction
    document.body.style.overflow = 'auto';
    
    // Update navigation active state
    updateNavigationActive('homePage');
}

/**
 * Shows a specific page by ID - Updated for dynamic content loading
 */
function showPage(pageId) {
    // Make sure app container is visible
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('appContainer').style.display = 'block';
    
    // Load content based on page ID
    switch(pageId) {
        case 'homePage':
            loadHomeContent();
            break;
        case 'aboutPage':
            alert('About Us is coming soon! This will be implemented in the next version.');
        return;
        case 'recommendationsPage':
            loadRecommendationsContent();
            break;
        default:
            loadHomeContent();
    }
        
        // Ensure body overflow is set to auto to allow interaction
        document.body.style.overflow = 'auto';
        
        // Update navigation active state
        updateNavigationActive(pageId);
}

/**
 * Services dropdown toggle functionality
 */
function toggleServicesDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    
    // Find the services dropdown
    const dropdown = document.getElementById('servicesDropdown');
    const isVisible = dropdown && dropdown.style.display === 'block';
    
    // Close all dropdowns first
    closeAllDropdowns();
    
    // Toggle the services dropdown
    if (dropdown && !isVisible) {
        dropdown.style.display = 'block';
    }
}

/**
 * Closes all dropdowns on the page
 */
function closeAllDropdowns() {
    const allDropdowns = document.querySelectorAll('.dropdown-content');
    allDropdowns.forEach(dd => dd.style.display = 'none');
}

/**
 * Shows a specific service page - Updated for dynamic content loading
 */
function showServicePage(pageId) {
    // In v0.11, only Family Tree shows popup, others have dedicated pages
    if (pageId === 'familyTreePage') {
        alert('Family Tree is coming soon! This will be implemented in the next version.');
        closeAllDropdowns();
        return;
    }
    
    // Make sure app container is visible
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('appContainer').style.display = 'block';
    
    // Load service content
    loadServiceContent(pageId);
        
        // Ensure body overflow is set to auto to allow interaction
        document.body.style.overflow = 'auto';
    
    // Close all dropdowns
    closeAllDropdowns();
}



/**
 * Updates the active state in navigation
 */
function updateNavigationActive(activePageId) {
    // Remove active class from all navigation links
    const navLinks = document.querySelectorAll('.header-nav a');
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
 * Opens the Service-Specific Recommendation modal
 */
function openServiceRecommendationModal(serviceType) {
    const modal = document.getElementById('serviceRecommendationModal');
    const modalTitle = document.getElementById('serviceModalTitle');
    const serviceCategory = document.getElementById('serviceCategory');
    
    // Set the modal title and category based on service type
    const serviceInfo = {
        'homeServices': { title: 'Add Home Service Recommendation', category: 'homeServices' },
        'restaurants': { title: 'Add Restaurant Recommendation', category: 'restaurants' },
        'healthcare': { title: 'Add Healthcare Recommendation', category: 'healthcare' },
        'education': { title: 'Add Education Recommendation', category: 'education' },
        'finance': { title: 'Add Finance Recommendation', category: 'finance' },
        'realEstate': { title: 'Add Real Estate Recommendation', category: 'realEstate' },
        'shopping': { title: 'Add Shopping Recommendation', category: 'shopping' },
        'miscellaneous': { title: 'Add Miscellaneous Recommendation', category: 'miscellaneous' }
    };
    
    const info = serviceInfo[serviceType];
    if (info) {
        modalTitle.textContent = info.title;
        serviceCategory.value = info.category;
    }
    
    // Populate sub-category dropdown
    populateSubCategoryDropdown(serviceType);
    
    modal.style.display = 'block';
    
    // Clear any previous form data
    document.getElementById('serviceRecommendationForm').reset();
    serviceCategory.value = info ? info.category : serviceType;
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

/**
 * Populates the sub-category dropdown based on service type
 */
function populateSubCategoryDropdown(serviceType) {
    const subCategorySelect = document.getElementById('serviceSubCategory');
    if (!subCategorySelect) return;
    
    const configs = getServiceConfigs();
    let subCategories = [];
    
    // Find the config for this service type
    for (const config of Object.values(configs)) {
        if (config.serviceType === serviceType && config.subCategories) {
            subCategories = config.subCategories.filter(cat => cat.id !== 'all'); // Exclude 'All' option
            break;
        }
    }
    
    // Clear existing options
    subCategorySelect.innerHTML = '<option value="">Select Sub-Category</option>';
    
    // Add new options
    subCategories.forEach(subCat => {
        const option = document.createElement('option');
        option.value = subCat.id;
        option.textContent = `${subCat.icon} ${subCat.name}`;
        subCategorySelect.appendChild(option);
    });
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
    
    const serviceRecommendationForm = document.getElementById('serviceRecommendationForm');
    if (serviceRecommendationForm) {
        serviceRecommendationForm.addEventListener('submit', handleServiceRecommendation);
    }
    
    // Close modals when clicking outside them
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
                // Restore background scrolling based on current page
                const landingPage = document.getElementById('landingPage');
                const appContainer = document.getElementById('appContainer');
                
                if (landingPage && landingPage.style.display === 'block') {
                    // We're on the landing page, keep overflow hidden to prevent scrolling
                    document.body.style.overflow = 'hidden';
                } else if (appContainer && appContainer.style.display === 'block') {
                    // We're on app pages, allow normal scrolling
                    document.body.style.overflow = 'auto';
                } else {
                    // Default case - if landing page is visible, no scrolling
                    document.body.style.overflow = 'hidden';
                }
            }
        });
        
        // Close services dropdown when clicking outside of it
        const servicesDropdowns = document.querySelectorAll('[id^="servicesDropdown"]');
        const servicesContainers = document.querySelectorAll('.services-dropdown');
        
        let clickedInsideServicesMenu = false;
        servicesContainers.forEach(container => {
            if (container.contains(event.target)) {
                clickedInsideServicesMenu = true;
            }
        });
        
        if (!clickedInsideServicesMenu) {
            servicesDropdowns.forEach(dropdown => {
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
            // Restore background scrolling based on current page
            const landingPage = document.getElementById('landingPage');
            const appContainer = document.getElementById('appContainer');
            
            if (landingPage && landingPage.style.display === 'block') {
                // We're on the landing page, keep overflow hidden to prevent scrolling
                document.body.style.overflow = 'hidden';
            } else if (appContainer && appContainer.style.display === 'block') {
                // We're on app pages, allow normal scrolling
                document.body.style.overflow = 'auto';
            } else {
                // Default case - if landing page is visible, no scrolling
                document.body.style.overflow = 'hidden';
            }
        }
    });
    
    // Handle select element changes for floating labels
    document.addEventListener('change', function(event) {
        if (event.target.tagName === 'SELECT') {
            const label = event.target.nextElementSibling;
            if (label && label.tagName === 'LABEL') {
                if (event.target.value !== '') {
                    label.style.top = '-8px';
                    label.style.left = '10px';
                    label.style.fontSize = '12px';
                    label.style.color = '#3498db';
                    label.style.fontWeight = '500';
                } else {
                    label.style.top = '12px';
                    label.style.left = '15px';
                    label.style.fontSize = '14px';
                    label.style.color = '#7f8c8d';
                    label.style.fontWeight = '400';
                }
            }
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(event) {
        // Close services dropdown if clicking outside
        const servicesDropdown = document.querySelector('.services-dropdown');
        const servicesDropdownElement = document.getElementById('servicesDropdown');
        
        if (servicesDropdown && !servicesDropdown.contains(event.target) && servicesDropdownElement) {
            servicesDropdownElement.style.display = 'none';
        }
        
        // Close user dropdown if clicking outside
        if (!event.target.closest('.user-menu-dropdown')) {
            const userDropdown = document.getElementById('userDropdown');
            if (userDropdown) {
                userDropdown.style.display = 'none';
            }
        }
    });
});

/**
 * Filters service recommendations by sub-category
 */
function filterServiceRecommendations(serviceType, subCategory) {
    currentSubFilter = subCategory;
    
    // Update active filter button
    const filterButtons = document.querySelectorAll('.service-categories .filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Find and activate the correct button
    const activeButton = document.querySelector(`[onclick="filterServiceRecommendations('${serviceType}', '${subCategory}')"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
    
    // Get stored recommendations for this service type
    const storageKey = `${serviceType}Recommendations`;
    const storedRecommendations = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Get service config to access sample data
    const allConfigs = getServiceConfigs();
    
    // Find current config
    let currentConfig = null;
    for (const [pageId, config] of Object.entries(allConfigs)) {
        if (config.serviceType === serviceType) {
            currentConfig = config;
            break;
        }
    }
    
    if (currentConfig) {
        const allRecommendations = [...currentConfig.sampleData, ...storedRecommendations];
        displayServiceRecommendations(serviceType, allRecommendations, currentConfig);
    }
}

/**
 * Displays filtered service recommendations
 */
function displayServiceRecommendations(serviceType, recommendations, config) {
    const grid = document.getElementById(`${serviceType}Grid`);
    
    // Filter recommendations by sub-category
    const filteredRecommendations = currentSubFilter === 'all' 
        ? recommendations 
        : recommendations.filter(rec => rec.subCategory === currentSubFilter);
    
    if (filteredRecommendations.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📝</div>
                <h3>No Recommendations Yet</h3>
                <p>Be the first to add a recommendation for ${config.title.toLowerCase()}!</p>
                <button class="btn-primary" onclick="openServiceRecommendationModal('${config.serviceType}')">Add First Recommendation</button>
            </div>
        `;
    } else {
        grid.innerHTML = filteredRecommendations.map(service => `
            <div class="service-card" data-subcategory="${service.subCategory || 'all'}">
                <h3>${service.name}</h3>
                <div class="service-rating">${'⭐'.repeat(service.rating)}</div>
                <p class="service-location">📍 ${service.location}</p>
                <p class="service-description">${service.description}</p>
                ${service.contact ? `<p class="service-contact">${service.contact.includes('@') || service.contact.includes('www') ? '🌐' : '📞'} ${service.contact}</p>` : ''}
                ${service.price ? `<p class="service-price">💰 ${service.price}</p>` : ''}
                <p class="service-added-by">Added by: ${service.addedBy}</p>
            </div>
        `).join('');
    }
}

/**
 * Helper function to get service configs - returns the main serviceConfigs
 */
function getServiceConfigs() {
    // Return the actual serviceConfigs from loadServiceContent function
    return {
        'homeServicesPage': {
            title: '🛠️ Home Services',
            description: 'Trusted home service providers recommended by our family members',
            serviceType: 'homeServices',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'plumber', name: 'Plumber', icon: '🔧' },
                { id: 'electrician', name: 'Electrician', icon: '⚡' },
                { id: 'gardener', name: 'Gardener', icon: '🌱' },
                { id: 'painter', name: 'Painter', icon: '🎨' },
                { id: 'maintenance', name: 'Maintenance', icon: '🔨' }
            ],
            sampleData: [
                {
                    name: 'ABC Plumbing Services',
                    rating: 5,
                    location: 'Downtown Area',
                    description: 'Excellent plumbing service! Fixed our kitchen sink leak quickly and professionally. Fair pricing and very reliable.',
                    contact: '(555) 123-4567',
                    price: '$$',
                    addedBy: 'Dad',
                    subCategory: 'plumber'
                },
                {
                    name: 'Green Thumb Landscaping',
                    rating: 4,
                    location: 'Suburban Area',
                    description: 'Great landscaping work! They transformed our backyard into a beautiful garden space. Very professional team.',
                    contact: '(555) 987-6543',
                    price: '$$$',
                    addedBy: 'Mom',
                    subCategory: 'gardener'
                },
                {
                    name: 'QuickFix Handyman',
                    rating: 5,
                    location: 'City Wide',
                    description: 'Amazing handyman service! Fixed multiple issues around the house in one visit. Highly recommended for any home repairs.',
                    contact: '(555) 456-7890',
                    price: '$$',
                    addedBy: 'Uncle John',
                    subCategory: 'maintenance'
                }
            ]
        },
        'restaurantsPage': {
            title: '🍽️ Restaurants',
            description: 'Delicious dining experiences recommended by our family',
            serviceType: 'restaurants',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'italian', name: 'Italian', icon: '🍝' },
                { id: 'asian', name: 'Asian', icon: '🍜' },
                { id: 'american', name: 'American', icon: '🍔' },
                { id: 'mexican', name: 'Mexican', icon: '🌮' },
                { id: 'fine-dining', name: 'Fine Dining', icon: '🍷' }
            ],
            sampleData: [
                {
                    name: "Mario's Italian Restaurant",
                    rating: 5,
                    location: '123 Main Street, Downtown',
                    description: "Amazing authentic Italian food! The pasta is handmade and the atmosphere is perfect for family dinners. We've been going here for years!",
                    contact: '(555) 123-4567',
                    price: '$$',
                    addedBy: 'Family Admin',
                    subCategory: 'italian'
                },
                {
                    name: 'Sakura Sushi House',
                    rating: 4,
                    location: '456 Food Plaza, Midtown',
                    description: "Fresh sushi and great service! The chef's special rolls are incredible. Perfect for date nights or special occasions.",
                    contact: '(555) 234-5678',
                    price: '$$$',
                    addedBy: 'Sister',
                    subCategory: 'asian'
                },
                {
                    name: 'The Burger Joint',
                    rating: 4,
                    location: '789 College Ave, University District',
                    description: 'Best burgers in town! Huge portions, great prices, and the milkshakes are amazing. Perfect for casual family meals.',
                    contact: '(555) 345-6789',
                    price: '$',
                    addedBy: 'Cousin Mike',
                    subCategory: 'american'
                }
            ]
        },
        'healthcarePage': {
            title: '🏥 Healthcare',
            description: 'Trusted healthcare providers recommended by our family',
            serviceType: 'healthcare',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'general', name: 'General Practice', icon: '👩‍⚕️' },
                { id: 'dental', name: 'Dental', icon: '🦷' },
                { id: 'vision', name: 'Vision', icon: '👓' },
                { id: 'specialist', name: 'Specialist', icon: '🔬' },
                { id: 'pharmacy', name: 'Pharmacy', icon: '💊' }
            ],
            sampleData: [
                {
                    name: 'Dr. Smith Family Practice',
                    rating: 5,
                    location: '789 Health Blvd, Medical District',
                    description: 'Wonderful family doctor who takes time to listen and provides excellent care. Great with kids and adults alike.',
                    contact: '(555) 987-6543',
                    price: '$$$',
                    addedBy: 'Family Admin',
                    subCategory: 'general'
                },
                {
                    name: 'Bright Smile Dental',
                    rating: 4,
                    location: '456 Dental Plaza, Downtown',
                    description: 'Excellent dental care with modern equipment. The staff is very friendly and makes visits comfortable. Great for the whole family.',
                    contact: '(555) 234-5678',
                    price: '$$',
                    addedBy: 'Mom',
                    subCategory: 'dental'
                },
                {
                    name: 'Clear Vision Eye Care',
                    rating: 5,
                    location: '123 Vision Center, Medical Plaza',
                    description: 'Outstanding eye care services! Dr. Johnson is thorough and professional. Great selection of frames and competitive pricing.',
                    contact: '(555) 345-6789',
                    price: '$$',
                    addedBy: 'Grandpa',
                    subCategory: 'vision'
                }
            ]
        },
        'educationPage': {
            title: '🎓 Education',
            description: 'Educational institutions and services recommended by our family',
            serviceType: 'education',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'elementary', name: 'Elementary', icon: '🏫' },
                { id: 'middle-school', name: 'Middle School', icon: '🎒' },
                { id: 'high-school', name: 'High School', icon: '📚' },
                { id: 'tutoring', name: 'Tutoring', icon: '📝' },
                { id: 'arts', name: 'Arts & Music', icon: '🎨' }
            ],
            sampleData: [
                {
                    name: 'Sunny Elementary School',
                    rating: 4,
                    location: '456 Education Ave, Suburbs',
                    description: 'Excellent elementary school with caring teachers and great programs. Our kids loved going here and made lifelong friends.',
                    contact: 'www.sunnyelementary.edu',
                    price: 'Public School',
                    addedBy: 'Family Admin',
                    subCategory: 'elementary'
                },
                {
                    name: 'Math Tutoring Center',
                    rating: 5,
                    location: '789 Learning Lane, Downtown',
                    description: "Amazing math tutoring services! My daughter improved from C's to A's in just one semester. Patient and skilled tutors.",
                    contact: '(555) 678-9012',
                    price: '$$',
                    addedBy: 'Sister',
                    subCategory: 'tutoring'
                },
                {
                    name: 'Music Academy',
                    rating: 4,
                    location: '321 Harmony Street, Arts District',
                    description: 'Great music school for kids and adults. Excellent piano and guitar instructors. Flexible scheduling and reasonable rates.',
                    contact: '(555) 789-0123',
                    price: '$$',
                    addedBy: 'Cousin Sarah',
                    subCategory: 'arts'
                }
            ]
        },
        'financePage': {
            title: '💰 Finance',
            description: 'Financial services and advisors recommended by our family',
            serviceType: 'finance',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'banking', name: 'Banking', icon: '🏦' },
                { id: 'investment', name: 'Investment', icon: '📈' },
                { id: 'tax', name: 'Tax Services', icon: '📄' },
                { id: 'insurance', name: 'Insurance', icon: '🛡️' },
                { id: 'planning', name: 'Financial Planning', icon: '💼' }
            ],
            sampleData: [
                {
                    name: 'Johnson Financial Planning',
                    rating: 5,
                    location: '123 Money Street, Financial District',
                    description: "Excellent financial advisor who helped us plan for retirement and our children's college funds. Very knowledgeable and trustworthy.",
                    contact: '(555) 890-1234',
                    price: '$$',
                    addedBy: 'Dad',
                    subCategory: 'planning'
                },
                {
                    name: 'Community Credit Union',
                    rating: 4,
                    location: '456 Banking Ave, Downtown',
                    description: 'Great local credit union with competitive rates on loans and savings. Excellent customer service and community-focused.',
                    contact: '(555) 901-2345',
                    price: 'Low Fees',
                    addedBy: 'Mom',
                    subCategory: 'banking'
                },
                {
                    name: 'TaxPro Accounting',
                    rating: 5,
                    location: '789 Tax Plaza, Business District',
                    description: 'Professional tax preparation services. They found deductions we never knew about and saved us hundreds. Highly recommended!',
                    contact: '(555) 012-3456',
                    price: '$$',
                    addedBy: 'Uncle Bob',
                    subCategory: 'tax'
                }
            ]
        },
        'realEstatePage': {
            title: '🏠 Real Estate',
            description: 'Real estate agents and services recommended by our family',
            serviceType: 'realEstate',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'buying', name: 'Buying Agent', icon: '🏡' },
                { id: 'selling', name: 'Selling Agent', icon: '🏷️' },
                { id: 'rental', name: 'Rental', icon: '🔑' },
                { id: 'inspection', name: 'Inspection', icon: '🔍' },
                { id: 'mortgage', name: 'Mortgage', icon: '💳' }
            ],
            sampleData: [
                {
                    name: 'Sarah Martinez Realty',
                    rating: 5,
                    location: '123 Property Lane, Real Estate District',
                    description: 'Outstanding real estate agent! Sarah helped us find our dream home and negotiated a great price. Very professional and responsive.',
                    contact: '(555) 123-4567',
                    price: 'Standard Commission',
                    addedBy: 'Family Admin',
                    subCategory: 'buying'
                },
                {
                    name: 'Premier Home Inspections',
                    rating: 4,
                    location: '456 Inspection Ave, Service Area',
                    description: 'Thorough home inspection service. They caught several issues that could have been costly later. Very detailed report and fair pricing.',
                    contact: '(555) 234-5678',
                    price: '$$',
                    addedBy: 'Brother Tom',
                    subCategory: 'inspection'
                },
                {
                    name: 'City Mortgage Company',
                    rating: 4,
                    location: '789 Lending Street, Financial District',
                    description: 'Great mortgage company with competitive rates and excellent service. Made the home buying process smooth and stress-free.',
                    contact: '(555) 345-6789',
                    price: 'Competitive Rates',
                    addedBy: 'Aunt Lisa',
                    subCategory: 'mortgage'
                }
            ]
        },
        'shoppingPage': {
            title: '🛍️ Shopping',
            description: 'Shopping destinations and retailers recommended by our family',
            serviceType: 'shopping',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'clothing', name: 'Clothing', icon: '👕' },
                { id: 'electronics', name: 'Electronics', icon: '📱' },
                { id: 'groceries', name: 'Groceries', icon: '🛒' },
                { id: 'home-decor', name: 'Home & Decor', icon: '🏠' },
                { id: 'books', name: 'Books & Media', icon: '📚' }
            ],
            sampleData: [
                {
                    name: 'Family Boutique',
                    rating: 5,
                    location: '123 Fashion Avenue, Downtown Mall',
                    description: 'Wonderful boutique with unique clothing for the whole family. Great quality items and excellent customer service. They often have special discounts for regular customers.',
                    contact: '(555) 123-4567',
                    price: '$$$',
                    addedBy: 'Mom',
                    subCategory: 'clothing'
                },
                {
                    name: 'Tech Haven',
                    rating: 4,
                    location: '456 Electronics Boulevard, Tech District',
                    description: "Best electronics store in town! Knowledgeable staff who don't push for sales. They price match and have great warranty options. Perfect for all your tech needs.",
                    contact: 'www.techhaven.com',
                    price: '$$',
                    addedBy: 'Brother',
                    subCategory: 'electronics'
                },
                {
                    name: 'Farmers Market',
                    rating: 5,
                    location: '789 Fresh Produce Lane, City Center',
                    description: 'Amazing fresh produce and local goods! Open every Saturday morning. The organic vegetables are incredible and the artisanal bread is a must-try. Great community atmosphere.',
                    contact: '(555) 987-6543',
                    price: '$',
                    addedBy: 'Grandma',
                    subCategory: 'groceries'
                }
            ]
        },
        'miscellaneousPage': {
            title: '🔍 Miscellaneous',
            description: 'Other useful services and recommendations from our family',
            serviceType: 'miscellaneous',
            sampleData: [
                {
                    name: 'City Library',
                    rating: 5,
                    location: '123 Knowledge Street, Downtown',
                    description: "Excellent public library with a vast collection of books, audiobooks, and digital resources. They also host great community events and children's reading programs.",
                    contact: 'www.citylibrary.org',
                    price: 'Free',
                    addedBy: 'Dad'
                },
                {
                    name: 'Community Park',
                    rating: 4,
                    location: '456 Recreation Boulevard, North Side',
                    description: 'Beautiful park with walking trails, playgrounds, and picnic areas. Perfect for family outings and weekend activities. The new dog park section is great too!',
                    contact: '(555) 234-5678',
                    price: 'Free',
                    addedBy: 'Sister'
                },
                {
                    name: 'Paws Pet Sitting',
                    rating: 5,
                    location: '789 Animal Care Lane, Suburbs',
                    description: 'Reliable and loving pet sitting service. They take great care of our pets when we travel. In-home visits or boarding options available. Our dog loves them!',
                    contact: '(555) 345-6789',
                    price: '$$',
                    addedBy: 'Cousin Alex'
                }
            ]
        }
    };
}

/**
 * Handles adding a new service-specific recommendation
 */
function handleServiceRecommendation(event) {
    // Prevent the form from submitting normally
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const serviceCategory = formData.get('serviceCategory');
    const recommendation = {
        id: Date.now(), // Simple ID generation
        name: formData.get('name'),
        category: serviceCategory,
        subCategory: formData.get('subCategory'),
        rating: parseInt(formData.get('rating')),
        location: formData.get('location'),
        description: formData.get('description'),
        contact: formData.get('contact') || '',
        price: formData.get('price') || '',
        addedBy: currentUser ? currentUser.name : 'Anonymous',
        dateAdded: new Date().toISOString()
    };
    
    // Validate required fields
    if (!recommendation.name || !recommendation.rating || 
        !recommendation.location || !recommendation.description) {
        alert('Please fill in all required fields!');
        return;
    }
    
    // Get existing service recommendations
    const storageKey = `${serviceCategory}Recommendations`;
    const recommendations = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Add new recommendation
    recommendations.push(recommendation);
    
    // Save to localStorage
    localStorage.setItem(storageKey, JSON.stringify(recommendations));
    
    // Close modal
    closeModal('serviceRecommendationModal');
    
    // Refresh the current service page display
    const mainContent = document.getElementById('mainContent');
    if (mainContent && mainContent.innerHTML.includes('service-content')) {
        // We're currently on a service page, reload it
        const serviceTypeMap = {
            'homeServices': 'homeServicesPage',
            'restaurants': 'restaurantsPage', 
            'healthcare': 'healthcarePage',
            'education': 'educationPage',
            'finance': 'financePage',
            'realEstate': 'realEstatePage',
            'shopping': 'shoppingPage',
            'miscellaneous': 'miscellaneousPage'
        };
        
        const pageId = serviceTypeMap[serviceCategory];
        if (pageId) {
            loadServiceContent(pageId);
        }
    }
    
    // Show success message
    alert('Service recommendation added successfully!');
}



// ===========================================
// CONTENT LOADING FUNCTIONS (NEW)
// ===========================================

/**
 * Loads the home page content into the main content area
 */
function loadHomeContent() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="home-content">
            <div class="welcome-section">
                <h1>Welcome to Your Family Website!</h1>
                <p id="userWelcome">Hello! Start exploring your family website.</p>
                
                <div class="family-content">
                    <div class="family-intro">
                        <h2>Building Connections, Sharing Memories</h2>
                        <p>Family is where life begins and love never ends. This website is your digital space to celebrate the bonds that make us who we are, preserve precious memories, and stay connected across generations.</p>
                    </div>
                    
                    <div class="family-highlights">
                        <div class="highlight-item">
                            <div class="highlight-icon">💝</div>
                            <h3>Cherished Memories</h3>
                            <p>Every family has a story worth telling. From childhood adventures to milestone celebrations, our shared experiences create the tapestry of our family legacy.</p>
                        </div>
                        
                        <div class="highlight-item">
                            <div class="highlight-icon">🏡</div>
                            <h3>Home & Heritage</h3>
                            <p>Home isn't just a place—it's where our hearts belong. Discover the traditions, values, and stories that have shaped our family through the years.</p>
                        </div>
                        
                        <div class="highlight-item">
                            <div class="highlight-icon">🌟</div>
                            <h3>Growing Together</h3>
                            <p>As we grow and change, our family bond remains constant. This space celebrates both our individual journeys and our collective strength.</p>
                        </div>
                    </div>
                    
                    <div class="family-quote">
                        <blockquote>
                            "Family isn't always blood. It's the people in your life who want you in theirs; the ones who accept you for who you are."
                        </blockquote>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Update welcome message with user's name
    const welcomeElement = document.getElementById('userWelcome');
    if (currentUser && welcomeElement) {
        welcomeElement.textContent = `Hello ${currentUser.name}! Welcome to your family website.`;
    }
}

/**
 * Loads the recommendations page content
 */
function loadRecommendationsContent() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="recommendations-content">
            <div class="recommendations-header">
                <h1>Family Recommendations</h1>
                <p>Discover our favorite places and trusted services - recommendations from our family to yours!</p>
                <button class="btn-add-recommendation" onclick="openAddRecommendationModal()">+ Add Recommendation</button>
            </div>
            
            <div class="recommendations-categories">
                <div class="category-filters">
                    <button class="filter-btn active" onclick="filterRecommendations('all')">All</button>
                    <button class="filter-btn" onclick="filterRecommendations('restaurants')">🍽️ Restaurants</button>
                    <button class="filter-btn" onclick="filterRecommendations('education')">🎓 Education</button>
                    <button class="filter-btn" onclick="filterRecommendations('healthcare')">🏥 Healthcare</button>
                    <button class="filter-btn" onclick="filterRecommendations('services')">🛠️ Services</button>
                    <button class="filter-btn" onclick="filterRecommendations('entertainment')">🎪 Entertainment</button>
                </div>
            </div>
            
            <div class="recommendations-grid" id="recommendationsGrid">
                <!-- Sample recommendations will be loaded here -->
            </div>
            
            <div class="empty-state" id="emptyState" style="display: none;">
                <div class="empty-icon">📝</div>
                <h3>No Recommendations Yet</h3>
                <p>Be the first to add a recommendation for your family and visitors!</p>
                <button class="btn-primary" onclick="openAddRecommendationModal()">Add First Recommendation</button>
            </div>
        </div>
    `;
    
    // Load recommendations data
    loadRecommendations();
}

/**
 * Loads service-specific content based on page ID
 */
function loadServiceContent(pageId) {
    const serviceConfigs = {
        'homeServicesPage': {
            title: '🛠️ Home Services',
            description: 'Trusted home service providers recommended by our family members',
            serviceType: 'homeServices',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'plumber', name: 'Plumber', icon: '🔧' },
                { id: 'electrician', name: 'Electrician', icon: '⚡' },
                { id: 'gardener', name: 'Gardener', icon: '🌱' },
                { id: 'painter', name: 'Painter', icon: '🎨' },
                { id: 'maintenance', name: 'Maintenance', icon: '🔨' }
            ],
            sampleData: [
                {
                    name: 'ABC Plumbing Services',
                    rating: 5,
                    location: 'Downtown Area',
                    description: 'Excellent plumbing service! Fixed our kitchen sink leak quickly and professionally. Fair pricing and very reliable.',
                    contact: '(555) 123-4567',
                    price: '$$',
                    addedBy: 'Dad',
                    subCategory: 'plumber'
                },
                {
                    name: 'Green Thumb Landscaping',
                    rating: 4,
                    location: 'Suburban Area',
                    description: 'Great landscaping work! They transformed our backyard into a beautiful garden space. Very professional team.',
                    contact: '(555) 987-6543',
                    price: '$$$',
                    addedBy: 'Mom',
                    subCategory: 'gardener'
                },
                {
                    name: 'QuickFix Handyman',
                    rating: 5,
                    location: 'City Wide',
                    description: 'Amazing handyman service! Fixed multiple issues around the house in one visit. Highly recommended for any home repairs.',
                    contact: '(555) 456-7890',
                    price: '$$',
                    addedBy: 'Uncle John',
                    subCategory: 'maintenance'
                }
            ]
        },
        'restaurantsPage': {
            title: '🍽️ Restaurants',
            description: 'Delicious dining experiences recommended by our family',
            serviceType: 'restaurants',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'italian', name: 'Italian', icon: '🍝' },
                { id: 'asian', name: 'Asian', icon: '🍜' },
                { id: 'american', name: 'American', icon: '🍔' },
                { id: 'mexican', name: 'Mexican', icon: '🌮' },
                { id: 'fine-dining', name: 'Fine Dining', icon: '🍷' }
            ],
            sampleData: [
                {
                    name: "Mario's Italian Restaurant",
                    rating: 5,
                    location: '123 Main Street, Downtown',
                    description: "Amazing authentic Italian food! The pasta is handmade and the atmosphere is perfect for family dinners. We've been going here for years!",
                    contact: '(555) 123-4567',
                    price: '$$',
                    addedBy: 'Family Admin',
                    subCategory: 'italian'
                },
                {
                    name: 'Sakura Sushi House',
                    rating: 4,
                    location: '456 Food Plaza, Midtown',
                    description: "Fresh sushi and great service! The chef's special rolls are incredible. Perfect for date nights or special occasions.",
                    contact: '(555) 234-5678',
                    price: '$$$',
                    addedBy: 'Sister',
                    subCategory: 'asian'
                },
                {
                    name: 'The Burger Joint',
                    rating: 4,
                    location: '789 College Ave, University District',
                    description: 'Best burgers in town! Huge portions, great prices, and the milkshakes are amazing. Perfect for casual family meals.',
                    contact: '(555) 345-6789',
                    price: '$',
                    addedBy: 'Cousin Mike',
                    subCategory: 'american'
                }
            ]
        },
        'healthcarePage': {
            title: '🏥 Healthcare',
            description: 'Trusted healthcare providers recommended by our family',
            serviceType: 'healthcare',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'general', name: 'General Practice', icon: '👩‍⚕️' },
                { id: 'dental', name: 'Dental', icon: '🦷' },
                { id: 'vision', name: 'Vision', icon: '👓' },
                { id: 'specialist', name: 'Specialist', icon: '🔬' },
                { id: 'pharmacy', name: 'Pharmacy', icon: '💊' }
            ],
            sampleData: [
                {
                    name: 'Dr. Smith Family Practice',
                    rating: 5,
                    location: '789 Health Blvd, Medical District',
                    description: 'Wonderful family doctor who takes time to listen and provides excellent care. Great with kids and adults alike.',
                    contact: '(555) 987-6543',
                    price: '$$$',
                    addedBy: 'Family Admin',
                    subCategory: 'general'
                },
                {
                    name: 'Bright Smile Dental',
                    rating: 4,
                    location: '456 Dental Plaza, Downtown',
                    description: 'Excellent dental care with modern equipment. The staff is very friendly and makes visits comfortable. Great for the whole family.',
                    contact: '(555) 234-5678',
                    price: '$$',
                    addedBy: 'Mom',
                    subCategory: 'dental'
                },
                {
                    name: 'Clear Vision Eye Care',
                    rating: 5,
                    location: '123 Vision Center, Medical Plaza',
                    description: 'Outstanding eye care services! Dr. Johnson is thorough and professional. Great selection of frames and competitive pricing.',
                    contact: '(555) 345-6789',
                    price: '$$',
                    addedBy: 'Grandpa',
                    subCategory: 'vision'
                }
            ]
        },
        'educationPage': {
            title: '🎓 Education',
            description: 'Educational institutions and services recommended by our family',
            serviceType: 'education',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'elementary', name: 'Elementary', icon: '🏫' },
                { id: 'middle-school', name: 'Middle School', icon: '🎒' },
                { id: 'high-school', name: 'High School', icon: '📚' },
                { id: 'tutoring', name: 'Tutoring', icon: '📝' },
                { id: 'arts', name: 'Arts & Music', icon: '🎨' }
            ],
            sampleData: [
                {
                    name: 'Sunny Elementary School',
                    rating: 4,
                    location: '456 Education Ave, Suburbs',
                    description: 'Excellent elementary school with caring teachers and great programs. Our kids loved going here and made lifelong friends.',
                    contact: 'www.sunnyelementary.edu',
                    price: 'Public School',
                    addedBy: 'Family Admin',
                    subCategory: 'elementary'
                },
                {
                    name: 'Math Tutoring Center',
                    rating: 5,
                    location: '789 Learning Lane, Downtown',
                    description: "Amazing math tutoring services! My daughter improved from C's to A's in just one semester. Patient and skilled tutors.",
                    contact: '(555) 678-9012',
                    price: '$$',
                    addedBy: 'Sister',
                    subCategory: 'tutoring'
                },
                {
                    name: 'Music Academy',
                    rating: 4,
                    location: '321 Harmony Street, Arts District',
                    description: 'Great music school for kids and adults. Excellent piano and guitar instructors. Flexible scheduling and reasonable rates.',
                    contact: '(555) 789-0123',
                    price: '$$',
                    addedBy: 'Cousin Sarah',
                    subCategory: 'arts'
                }
            ]
        },
        'financePage': {
            title: '💰 Finance',
            description: 'Financial services and advisors recommended by our family',
            serviceType: 'finance',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'banking', name: 'Banking', icon: '🏦' },
                { id: 'investment', name: 'Investment', icon: '📈' },
                { id: 'tax', name: 'Tax Services', icon: '📄' },
                { id: 'insurance', name: 'Insurance', icon: '🛡️' },
                { id: 'planning', name: 'Financial Planning', icon: '💼' }
            ],
            sampleData: [
                {
                    name: 'Johnson Financial Planning',
                    rating: 5,
                    location: '123 Money Street, Financial District',
                    description: "Excellent financial advisor who helped us plan for retirement and our children's college funds. Very knowledgeable and trustworthy.",
                    contact: '(555) 890-1234',
                    price: '$$',
                    addedBy: 'Dad',
                    subCategory: 'planning'
                },
                {
                    name: 'Community Credit Union',
                    rating: 4,
                    location: '456 Banking Ave, Downtown',
                    description: 'Great local credit union with competitive rates on loans and savings. Excellent customer service and community-focused.',
                    contact: '(555) 901-2345',
                    price: 'Low Fees',
                    addedBy: 'Mom',
                    subCategory: 'banking'
                },
                {
                    name: 'TaxPro Accounting',
                    rating: 5,
                    location: '789 Tax Plaza, Business District',
                    description: 'Professional tax preparation services. They found deductions we never knew about and saved us hundreds. Highly recommended!',
                    contact: '(555) 012-3456',
                    price: '$$',
                    addedBy: 'Uncle Bob',
                    subCategory: 'tax'
                }
            ]
        },
        'realEstatePage': {
            title: '🏠 Real Estate',
            description: 'Real estate agents and services recommended by our family',
            serviceType: 'realEstate',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'buying', name: 'Buying Agent', icon: '🏡' },
                { id: 'selling', name: 'Selling Agent', icon: '🏷️' },
                { id: 'rental', name: 'Rental', icon: '🔑' },
                { id: 'inspection', name: 'Inspection', icon: '🔍' },
                { id: 'mortgage', name: 'Mortgage', icon: '💳' }
            ],
            sampleData: [
                {
                    name: 'Sarah Martinez Realty',
                    rating: 5,
                    location: '123 Property Lane, Real Estate District',
                    description: 'Outstanding real estate agent! Sarah helped us find our dream home and negotiated a great price. Very professional and responsive.',
                    contact: '(555) 123-4567',
                    price: 'Standard Commission',
                    addedBy: 'Family Admin',
                    subCategory: 'buying'
                },
                {
                    name: 'Premier Home Inspections',
                    rating: 4,
                    location: '456 Inspection Ave, Service Area',
                    description: 'Thorough home inspection service. They caught several issues that could have been costly later. Very detailed report and fair pricing.',
                    contact: '(555) 234-5678',
                    price: '$$',
                    addedBy: 'Brother Tom',
                    subCategory: 'inspection'
                },
                {
                    name: 'City Mortgage Company',
                    rating: 4,
                    location: '789 Lending Street, Financial District',
                    description: 'Great mortgage company with competitive rates and excellent service. Made the home buying process smooth and stress-free.',
                    contact: '(555) 345-6789',
                    price: 'Competitive Rates',
                    addedBy: 'Aunt Lisa',
                    subCategory: 'mortgage'
                }
            ]
        },
        'shoppingPage': {
            title: '🛍️ Shopping',
            description: 'Shopping destinations and retailers recommended by our family',
            serviceType: 'shopping',
            subCategories: [
                { id: 'all', name: 'All', icon: '' },
                { id: 'clothing', name: 'Clothing', icon: '👕' },
                { id: 'electronics', name: 'Electronics', icon: '📱' },
                { id: 'groceries', name: 'Groceries', icon: '🛒' },
                { id: 'home-decor', name: 'Home & Decor', icon: '🏠' },
                { id: 'books', name: 'Books & Media', icon: '📚' }
            ],
            sampleData: [
                {
                    name: 'Family Boutique',
                    rating: 5,
                    location: '123 Fashion Avenue, Downtown Mall',
                    description: 'Wonderful boutique with unique clothing for the whole family. Great quality items and excellent customer service. They often have special discounts for regular customers.',
                    contact: '(555) 123-4567',
                    price: '$$$',
                    addedBy: 'Mom',
                    subCategory: 'clothing'
                },
                {
                    name: 'Tech Haven',
                    rating: 4,
                    location: '456 Electronics Boulevard, Tech District',
                    description: "Best electronics store in town! Knowledgeable staff who don't push for sales. They price match and have great warranty options. Perfect for all your tech needs.",
                    contact: 'www.techhaven.com',
                    price: '$$',
                    addedBy: 'Brother',
                    subCategory: 'electronics'
                },
                {
                    name: 'Farmers Market',
                    rating: 5,
                    location: '789 Fresh Produce Lane, City Center',
                    description: 'Amazing fresh produce and local goods! Open every Saturday morning. The organic vegetables are incredible and the artisanal bread is a must-try. Great community atmosphere.',
                    contact: '(555) 987-6543',
                    price: '$',
                    addedBy: 'Grandma',
                    subCategory: 'groceries'
                }
            ]
        },
        'miscellaneousPage': {
            title: '🔍 Miscellaneous',
            description: 'Other useful services and recommendations from our family',
            serviceType: 'miscellaneous',
            sampleData: [
                {
                    name: 'City Library',
                    rating: 5,
                    location: '123 Knowledge Street, Downtown',
                    description: "Excellent public library with a vast collection of books, audiobooks, and digital resources. They also host great community events and children's reading programs.",
                    contact: 'www.citylibrary.org',
                    price: 'Free',
                    addedBy: 'Dad'
                },
                {
                    name: 'Community Park',
                    rating: 4,
                    location: '456 Recreation Boulevard, North Side',
                    description: 'Beautiful park with walking trails, playgrounds, and picnic areas. Perfect for family outings and weekend activities. The new dog park section is great too!',
                    contact: '(555) 234-5678',
                    price: 'Free',
                    addedBy: 'Sister'
                },
                {
                    name: 'Paws Pet Sitting',
                    rating: 5,
                    location: '789 Animal Care Lane, Suburbs',
                    description: 'Reliable and loving pet sitting service. They take great care of our pets when we travel. In-home visits or boarding options available. Our dog loves them!',
                    contact: '(555) 345-6789',
                    price: '$$',
                    addedBy: 'Cousin Alex'
                }
            ]
        }
    };
    
    const config = serviceConfigs[pageId];
    if (!config) return;
    
    // Get stored recommendations for this service type
    const storageKey = `${config.serviceType}Recommendations`;
    const storedRecommendations = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Combine sample data with stored recommendations
    const allRecommendations = [...config.sampleData, ...storedRecommendations];
    
    // Generate sub-category filter buttons
    const subCategoryButtons = config.subCategories ? config.subCategories.map(subCat => 
        `<button class="filter-btn ${subCat.id === 'all' ? 'active' : ''}" onclick="filterServiceRecommendations('${config.serviceType}', '${subCat.id}')">${subCat.icon} ${subCat.name}</button>`
    ).join('') : '';
    
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="service-content">
            <div class="service-header">
                <h1>${config.title}</h1>
                <p>${config.description}</p>
                <button class="btn-add-recommendation" onclick="openServiceRecommendationModal('${config.serviceType}')">+ Add ${config.title} Recommendation</button>
            </div>
            
            ${config.subCategories ? `
            <div class="service-categories">
                <div class="category-filters">
                    ${subCategoryButtons}
                </div>
            </div>
            ` : ''}
            
            <div class="service-grid" id="${config.serviceType}Grid">
                <!-- Content will be loaded by displayServiceRecommendations -->
            </div>
        </div>
    `;
    
    // Reset sub-filter and display recommendations
    currentSubFilter = 'all';
    displayServiceRecommendations(config.serviceType, allRecommendations, config);
}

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

6. SINGLE PAGE APPLICATION (SPA) CONCEPTS:
   - Dynamic content loading
   - Persistent navigation header
   - Content switching without page refresh
   - Centralized state management

These concepts build upon V0.10's authentication system and
provide a foundation for building more complex web applications.
*/ 