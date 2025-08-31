// Family Tree with Supabase Authentication
// This version adds secure login/logout functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔒 Secure Family Tree loading...');
    
    // ⚠️ IMPORTANT: Replace these with your actual Supabase credentials!
    const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
    const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';
    
    // Initialize Supabase client
    let supabase;
    
    // Check if credentials are configured
    if (SUPABASE_URL === 'YOUR_SUPABASE_URL_HERE' || SUPABASE_ANON_KEY === 'YOUR_SUPABASE_ANON_KEY_HERE') {
        console.warn('⚠️ Supabase credentials not configured! Using demo mode.');
        showAuthError('Supabase credentials not configured. Please update family-tree-auth.js with your project details.');
        return;
    }
    
    try {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase client initialized');
    } catch (error) {
        console.error('❌ Failed to initialize Supabase:', error);
        showAuthError('Failed to connect to Supabase. Please check your configuration.');
        return;
    }
    
    // Application state
    let currentUser = null;
    let allFamilyMembers = [];
    let isLoading = false;
    let currentEditingMember = null;
    
    // UI Elements
    const loginSection = document.getElementById('login-section');
    const appContent = document.getElementById('app-content');
    const loginForm = document.getElementById('login-form');
    const authError = document.getElementById('auth-error');
    const loadingSection = document.getElementById('loading-section');
    const errorSection = document.getElementById('error-section');
    const mainControls = document.getElementById('main-controls');
    const mainIntro = document.getElementById('main-intro');
    const mainTree = document.getElementById('main-tree');
    const mainStats = document.getElementById('main-stats');
    const memberModal = document.getElementById('member-modal');
    const messageDisplay = document.getElementById('message-display');
    
    // Initialize the application
    initializeApp();
    
    async function initializeApp() {
        console.log('🚀 Initializing secure family tree application...');
        
        // Check if user is already logged in
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
            console.log('✅ User already authenticated');
            handleAuthSuccess(session.user);
        } else {
            console.log('🔓 No active session, showing login');
            showLogin();
        }
        
        // Listen for auth state changes
        supabase.auth.onAuthStateChange((event, session) => {
            console.log('🔄 Auth state changed:', event);
            
            if (event === 'SIGNED_IN' && session) {
                handleAuthSuccess(session.user);
            } else if (event === 'SIGNED_OUT') {
                handleSignOut();
            }
        });
        
        // Set up login form
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }
    }
    
    // Show login interface
    function showLogin() {
        loginSection.style.display = 'block';
        appContent.style.display = 'none';
        hideAuthError();
    }
    
    // Show main application
    function showApp() {
        loginSection.style.display = 'none';
        appContent.style.display = 'block';
    }
    
    // Handle login form submission
    async function handleLogin(event) {
        event.preventDefault();
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        const loginBtn = document.getElementById('login-btn');
        const btnText = loginBtn.querySelector('.btn-text');
        const btnLoading = loginBtn.querySelector('.btn-loading');
        
        // Validation
        if (!email || !password) {
            showAuthError('Please enter both email and password.');
            return;
        }
        
        // Show loading state
        loginBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        hideAuthError();
        
        try {
            console.log('🔐 Attempting to sign in user:', email);
            
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            });
            
            if (error) {
                throw error;
            }
            
            console.log('✅ Sign in successful');
            // handleAuthSuccess will be called by the auth state change listener
            
        } catch (error) {
            console.error('❌ Sign in failed:', error);
            
            let errorMessage = 'Sign in failed. Please check your credentials.';
            
            if (error.message.includes('Invalid login credentials')) {
                errorMessage = 'Invalid email or password. Please try again.';
            } else if (error.message.includes('Email not confirmed')) {
                errorMessage = 'Please check your email and confirm your account.';
            } else if (error.message.includes('Too many requests')) {
                errorMessage = 'Too many login attempts. Please wait a moment and try again.';
            }
            
            showAuthError(errorMessage);
            
        } finally {
            // Reset button state
            loginBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    }
    
    // Handle successful authentication
    async function handleAuthSuccess(user) {
        console.log('🎉 Authentication successful for:', user.email);
        
        currentUser = user;
        
        // Update UI with user info
        updateUserInfo(user);
        
        // Show main application
        showApp();
        
        // Load family data
        await fetchFamilyMembers();
    }
    
    // Handle sign out
    function handleSignOut() {
        console.log('👋 User signed out');
        
        currentUser = null;
        allFamilyMembers = [];
        
        // Reset UI
        showLogin();
        
        // Clear any cached data
        hideMainContent();
    }
    
    // Update user information in UI
    function updateUserInfo(user) {
        const userEmailElements = document.querySelectorAll('#user-email, #current-user, #footer-user');
        userEmailElements.forEach(element => {
            if (element) {
                element.textContent = user.email;
            }
        });
    }
    
    // Show authentication error
    function showAuthError(message) {
        if (authError) {
            const errorText = authError.querySelector('.error-text');
            if (errorText) {
                errorText.textContent = message;
            } else {
                authError.textContent = message;
            }
            authError.style.display = 'block';
        }
        console.error('🔴 Auth Error:', message);
    }
    
    // Hide authentication error
    function hideAuthError() {
        if (authError) {
            authError.style.display = 'none';
        }
    }
    
    // Global sign out function
    window.signOut = async function() {
        try {
            console.log('🚪 Signing out user...');
            
            const { error } = await supabase.auth.signOut();
            
            if (error) {
                throw error;
            }
            
            console.log('✅ Sign out successful');
            // handleSignOut will be called by the auth state change listener
            
        } catch (error) {
            console.error('❌ Sign out failed:', error);
            showMessage('Failed to sign out. Please try again.', 'error');
        }
    };
    
    // Show loading state
    function showLoading() {
        isLoading = true;
        if (loadingSection) loadingSection.style.display = 'block';
        if (errorSection) errorSection.style.display = 'none';
        hideMainContent();
        updateConnectionStatus('loading');
    }
    
    // Show error state
    function showError(message) {
        isLoading = false;
        if (loadingSection) loadingSection.style.display = 'none';
        if (errorSection) {
            errorSection.style.display = 'block';
            const errorMessage = document.getElementById('error-message');
            if (errorMessage) errorMessage.textContent = message;
        }
        hideMainContent();
        updateConnectionStatus('error');
    }
    
    // Show main content
    function showMainContent() {
        isLoading = false;
        if (loadingSection) loadingSection.style.display = 'none';
        if (errorSection) errorSection.style.display = 'none';
        if (mainControls) mainControls.style.display = 'block';
        if (mainIntro) mainIntro.style.display = 'block';
        if (mainTree) mainTree.style.display = 'block';
        if (mainStats) mainStats.style.display = 'block';
        updateConnectionStatus('connected');
        updateLastUpdated();
    }
    
    // Hide main content
    function hideMainContent() {
        if (mainControls) mainControls.style.display = 'none';
        if (mainIntro) mainIntro.style.display = 'none';
        if (mainTree) mainTree.style.display = 'none';
        if (mainStats) mainStats.style.display = 'none';
    }
    
    // Update connection status indicator
    function updateConnectionStatus(status) {
        const statusIndicator = document.getElementById('connection-status');
        if (statusIndicator) {
            switch (status) {
                case 'connected':
                    statusIndicator.textContent = '🟢';
                    statusIndicator.title = 'Secure connection active';
                    break;
                case 'loading':
                    statusIndicator.textContent = '🟡';
                    statusIndicator.title = 'Connecting securely...';
                    break;
                case 'error':
                    statusIndicator.textContent = '🔴';
                    statusIndicator.title = 'Connection error';
                    break;
            }
        }
    }
    
    // Update last updated timestamp
    function updateLastUpdated() {
        const lastUpdatedElement = document.getElementById('last-updated');
        if (lastUpdatedElement) {
            lastUpdatedElement.textContent = `${new Date().toLocaleString()}`;
        }
    }
    
    // Fetch family members from Supabase (authenticated)
    async function fetchFamilyMembers() {
        if (!currentUser) {
            showError('Authentication required to access family data.');
            return;
        }
        
        try {
            showLoading();
            console.log('📡 Fetching authenticated family data...');
            
            const { data, error } = await supabase
                .from('family_members')
                .select('*')
                .order('created_at', { ascending: true });
            
            if (error) {
                throw error;
            }
            
            allFamilyMembers = data || [];
            console.log(`✅ Loaded ${allFamilyMembers.length} family members (authenticated)`);
            
            // If no members exist, create some default ones
            if (allFamilyMembers.length === 0) {
                console.log('📝 No family members found. Creating default members...');
                await createDefaultMembers();
                return;
            }
            
            displayFamilyMembers();
            showMainContent();
            
        } catch (error) {
            console.error('❌ Error fetching family data:', error);
            
            if (error.message.includes('JWT')) {
                showError('Session expired. Please sign in again.');
                await supabase.auth.signOut();
            } else {
                showError(`Failed to load family data: ${error.message}`);
            }
        }
    }
    
    // Create default family members if none exist (authenticated)
    async function createDefaultMembers() {
        const defaultMembers = [
            {
                name: 'John Smith',
                relationship: 'Father',
                generation: 'parents',
                details: 'Born: 1970 | Engineer',
                description: 'Loves hiking and photography. Built this family website!',
                is_default: true,
                created_by: currentUser.id
            },
            {
                name: 'Mary Smith',
                relationship: 'Mother',
                generation: 'parents',
                details: 'Born: 1972 | Teacher',
                description: 'Passionate about education and gardening. Family historian.',
                is_default: true,
                created_by: currentUser.id
            },
            {
                name: 'Sarah Smith',
                relationship: 'Daughter',
                generation: 'children',
                details: 'Born: 2005 | Student',
                description: 'High school student who loves art and music.',
                is_default: true,
                created_by: currentUser.id
            }
        ];
        
        try {
            const { data, error } = await supabase
                .from('family_members')
                .insert(defaultMembers)
                .select();
            
            if (error) {
                throw error;
            }
            
            console.log('✅ Default family members created (authenticated)');
            await fetchFamilyMembers();
            
        } catch (error) {
            console.error('❌ Error creating default members:', error);
            showError(`Failed to create default family members: ${error.message}`);
        }
    }
    
    // Create HTML for a family member card (with auth info)
    function createMemberCard(member) {
        const isPrimary = member.generation === 'parents' ? 'primary-member' : '';
        const cloudBadge = member.is_default ? '🏠' : '🔒';
        const badgeTitle = member.is_default ? 'Core Family Member' : 'Secure Cloud Member';
        
        return `
            <div class="family-member ${isPrimary}" data-member-id="${member.id}">
                <div class="member-header">
                    <h4>${member.name}</h4>
                    <span class="cloud-badge" title="${badgeTitle}">${cloudBadge}</span>
                </div>
                <p class="member-relationship">${member.relationship}</p>
                <p class="member-details">${member.details || 'Details to be added'}</p>
                <p class="member-description">${member.description || 'Description to be added'}</p>
                
                <div class="member-actions">
                    <button class="edit-btn" onclick="editMember(${member.id})" title="Edit member">
                        ✏️ Edit
                    </button>
                    ${!member.is_default ? `
                        <button class="delete-btn" onclick="deleteMember(${member.id})" title="Delete member">
                            🗑️ Delete
                        </button>
                    ` : `
                        <span class="core-member-badge" title="Core family members cannot be deleted">
                            🔒 Core Member
                        </span>
                    `}
                </div>
                
                <div class="member-meta">
                    <small>Added: ${new Date(member.created_at).toLocaleDateString()}</small>
                    ${member.created_by ? `<br><small>By: ${member.created_by}</small>` : ''}
                </div>
            </div>
        `;
    }
    
    // Display all family members
    function displayFamilyMembers() {
        console.log('🎨 Displaying authenticated family members...');
        
        // Group members by generation
        const generations = {
            grandparents: allFamilyMembers.filter(m => m.generation === 'grandparents'),
            parents: allFamilyMembers.filter(m => m.generation === 'parents'),
            children: allFamilyMembers.filter(m => m.generation === 'children'),
            extended: allFamilyMembers.filter(m => m.generation === 'extended')
        };
        
        // Update each generation section
        Object.keys(generations).forEach(genKey => {
            const container = document.querySelector(`[data-generation="${genKey}"]`);
            if (container) {
                if (generations[genKey].length === 0) {
                    container.innerHTML = `
                        <div class="empty-generation">
                            <p>No family members in this generation yet.</p>
                            <button onclick="addFamilyMember('${genKey}')" class="add-member-btn">
                                🔒 Add ${genKey.charAt(0).toUpperCase() + genKey.slice(1)}
                            </button>
                        </div>
                    `;
                } else {
                    container.innerHTML = generations[genKey]
                        .map(member => createMemberCard(member))
                        .join('');
                }
            }
        });
        
        // Update statistics
        updateStatistics();
    }
    
    // Update family statistics
    function updateStatistics() {
        const totalMembers = allFamilyMembers.length;
        const generations = new Set(allFamilyMembers.map(m => m.generation)).size;
        
        // Update stat displays with animation
        animateStatUpdate('total-members', totalMembers);
        animateStatUpdate('total-generations', generations);
        
        console.log(`📊 Secure stats updated: ${totalMembers} total, ${generations} generations`);
    }
    
    // Animate stat number updates
    function animateStatUpdate(elementId, newValue) {
        const element = document.getElementById(elementId);
        if (element && element.textContent !== newValue.toString()) {
            element.style.transform = 'scale(1.2)';
            element.textContent = newValue;
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    // Global functions for HTML onclick handlers
    
    // Retry connection
    window.retryConnection = async function() {
        console.log('🔄 Retrying secure connection...');
        await fetchFamilyMembers();
    };
    
    // Refresh data
    window.refreshData = async function() {
        console.log('🔄 Refreshing secure family data...');
        showMessage('Refreshing data from secure cloud...', 'info');
        await fetchFamilyMembers();
        showMessage('Secure data refreshed successfully!', 'success');
    };
    
    // Add family member
    window.addFamilyMember = function(generation = '') {
        if (!currentUser) {
            showMessage('Please sign in to add family members.', 'error');
            return;
        }
        
        currentEditingMember = null;
        document.getElementById('modal-title').textContent = 'Add Family Member';
        
        // Reset form
        document.getElementById('member-form').reset();
        
        // Pre-select generation if provided
        if (generation) {
            document.getElementById('member-generation').value = generation;
        }
        
        // Show modal
        memberModal.style.display = 'block';
    };
    
    // Edit family member
    window.editMember = function(memberId) {
        if (!currentUser) {
            showMessage('Please sign in to edit family members.', 'error');
            return;
        }
        
        const member = allFamilyMembers.find(m => m.id === memberId);
        if (!member) {
            showMessage('Family member not found.', 'error');
            return;
        }
        
        currentEditingMember = member;
        document.getElementById('modal-title').textContent = `Edit ${member.name}`;
        
        // Populate form
        document.getElementById('member-name').value = member.name;
        document.getElementById('member-relationship').value = member.relationship;
        document.getElementById('member-generation').value = member.generation;
        document.getElementById('member-details').value = member.details || '';
        document.getElementById('member-description').value = member.description || '';
        
        // Show modal
        memberModal.style.display = 'block';
    };
    
    // Delete family member
    window.deleteMember = async function(memberId) {
        if (!currentUser) {
            showMessage('Please sign in to delete family members.', 'error');
            return;
        }
        
        const member = allFamilyMembers.find(m => m.id === memberId);
        
        if (!member) {
            showMessage('Family member not found.', 'error');
            return;
        }
        
        if (member.is_default) {
            showMessage('Core family members cannot be deleted.', 'error');
            return;
        }
        
        const confirmMessage = `Are you sure you want to remove ${member.name} from the family tree?\n\nThis will permanently delete them from the secure database.\nThis action will be tracked under your account.`;
        
        if (confirm(confirmMessage)) {
            try {
                showMessage('Securely removing family member...', 'info');
                
                const { error } = await supabase
                    .from('family_members')
                    .delete()
                    .eq('id', memberId);
                
                if (error) {
                    throw error;
                }
                
                console.log(`✅ Securely deleted member: ${member.name}`);
                await fetchFamilyMembers();
                showMessage(`${member.name} has been securely removed from the family tree.`, 'success');
                
            } catch (error) {
                console.error('❌ Error removing family member:', error);
                showMessage(`Failed to remove family member: ${error.message}`, 'error');
            }
        }
    };
    
    // Save family member (add or edit) - authenticated
    window.saveFamilyMember = async function(event) {
        event.preventDefault();
        
        if (!currentUser) {
            showMessage('Please sign in to save family members.', 'error');
            return;
        }
        
        const formData = {
            name: document.getElementById('member-name').value.trim(),
            relationship: document.getElementById('member-relationship').value,
            generation: document.getElementById('member-generation').value,
            details: document.getElementById('member-details').value.trim(),
            description: document.getElementById('member-description').value.trim()
        };
        
        // Validation
        if (!formData.name || !formData.relationship || !formData.generation) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        try {
            if (currentEditingMember) {
                // Update existing member
                showMessage('Securely updating family member...', 'info');
                
                const { error } = await supabase
                    .from('family_members')
                    .update({
                        name: formData.name,
                        relationship: formData.relationship,
                        generation: formData.generation,
                        details: formData.details || null,
                        description: formData.description || null,
                        updated_by: currentUser.id,
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', currentEditingMember.id);
                
                if (error) throw error;
                
                console.log(`✅ Securely updated member: ${formData.name}`);
                showMessage(`${formData.name} has been securely updated!`, 'success');
                
            } else {
                // Add new member
                showMessage('Securely adding family member...', 'info');
                
                const newMember = {
                    ...formData,
                    details: formData.details || null,
                    description: formData.description || null,
                    is_default: false,
                    created_by: currentUser.id
                };
                
                const { error } = await supabase
                    .from('family_members')
                    .insert([newMember]);
                
                if (error) throw error;
                
                console.log(`✅ Securely added new member: ${formData.name}`);
                showMessage(`${formData.name} has been securely added to the family tree!`, 'success');
            }
            
            // Refresh display and close modal
            await fetchFamilyMembers();
            closeModal();
            
        } catch (error) {
            console.error('❌ Error saving family member:', error);
            showMessage(`Failed to save family member: ${error.message}`, 'error');
        }
    };
    
    // Close modal
    window.closeModal = function() {
        if (memberModal) memberModal.style.display = 'none';
        currentEditingMember = null;
    };
    
    // Export family data (authenticated)
    window.exportFamilyData = function() {
        if (!currentUser) {
            showMessage('Please sign in to export family data.', 'error');
            return;
        }
        
        const exportData = {
            exported_by: currentUser.email,
            exported_at: new Date().toISOString(),
            family_members: allFamilyMembers
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `secure-family-tree-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        showMessage('Secure family data exported successfully!', 'success');
    };
    
    // Show status messages
    function showMessage(message, type = 'success') {
        const messageText = document.getElementById('message-text');
        const messageDisplay = document.getElementById('message-display');
        
        if (messageText && messageDisplay) {
            messageText.textContent = message;
            messageDisplay.className = `message ${type}-message`;
            messageDisplay.style.display = 'block';
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                messageDisplay.style.display = 'none';
            }, 5000);
        }
        
        console.log(`💬 ${type.toUpperCase()}: ${message}`);
    }
    
    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target === memberModal) {
            closeModal();
        }
    };
    
    console.log('✅ Secure Family Tree authentication loaded successfully!');
}); 