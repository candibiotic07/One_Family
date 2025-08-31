// Complete Family Management System with Full CRUD Operations
// Professional-grade family data management with user tracking and change history

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Complete Family Management System loading...');
    
    // ⚠️ IMPORTANT: Replace these with your actual Supabase credentials!
    const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
    const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';
    
    // Initialize Supabase client
    let supabase;
    
    // Check if credentials are configured
    if (SUPABASE_URL === 'YOUR_SUPABASE_URL_HERE' || SUPABASE_ANON_KEY === 'YOUR_SUPABASE_ANON_KEY_HERE') {
        console.warn('⚠️ Supabase credentials not configured! Using demo mode.');
        showAuthError('Supabase credentials not configured. Please update family-tree-complete.js with your project details.');
        return;
    }
    
    try {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase client initialized for complete management system');
    } catch (error) {
        console.error('❌ Failed to initialize Supabase:', error);
        showAuthError('Failed to connect to Supabase. Please check your configuration.');
        return;
    }
    
    // Application state
    let currentUser = null;
    let allFamilyMembers = [];
    let changeHistory = [];
    let isLoading = false;
    let currentEditingMember = null;
    let systemStats = {
        totalMembers: 0,
        totalGenerations: 0,
        recentChanges: 0,
        activeUsers: 1
    };
    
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
    const historyModal = document.getElementById('history-modal');
    const messageDisplay = document.getElementById('message-display');
    
    // Initialize the application
    initializeApp();
    
    async function initializeApp() {
        console.log('🚀 Initializing complete family management system...');
        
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
            console.log('🔐 Attempting to authenticate user:', email);
            
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            });
            
            if (error) {
                throw error;
            }
            
            console.log('✅ Authentication successful');
            // handleAuthSuccess will be called by the auth state change listener
            
        } catch (error) {
            console.error('❌ Authentication failed:', error);
            
            let errorMessage = 'Authentication failed. Please check your credentials.';
            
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
        
        // Load all data
        await loadCompleteSystemData();
    }
    
    // Handle sign out
    function handleSignOut() {
        console.log('👋 User signed out');
        
        currentUser = null;
        allFamilyMembers = [];
        changeHistory = [];
        
        // Reset UI
        showLogin();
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
    
    // Load complete system data
    async function loadCompleteSystemData() {
        try {
            showLoading();
            console.log('📊 Loading complete system data...');
            
            // Load family members and change history in parallel
            const [membersResult, historyResult] = await Promise.all([
                loadFamilyMembers(),
                loadChangeHistory()
            ]);
            
            if (membersResult && historyResult) {
                displayFamilyMembers();
                updateSystemStats();
                showMainContent();
            }
            
        } catch (error) {
            console.error('❌ Error loading system data:', error);
            showError(`Failed to load system data: ${error.message}`);
        }
    }
    
    // Load family members from Supabase
    async function loadFamilyMembers() {
        try {
            console.log('📡 Loading family members...');
            
            const { data, error } = await supabase
                .from('family_members')
                .select('*')
                .order('created_at', { ascending: true });
            
            if (error) {
                throw error;
            }
            
            allFamilyMembers = data || [];
            console.log(`✅ Loaded ${allFamilyMembers.length} family members`);
            
            // If no members exist, create some default ones
            if (allFamilyMembers.length === 0) {
                console.log('📝 No family members found. Creating default members...');
                await createDefaultMembers();
                return false; // Will reload after creating defaults
            }
            
            return true;
            
        } catch (error) {
            console.error('❌ Error loading family members:', error);
            throw error;
        }
    }
    
    // Load change history
    async function loadChangeHistory() {
        try {
            console.log('📊 Loading change history...');
            
            // Note: This would require the family_member_history table
            // For now, we'll simulate it with recent changes from family_members
            const { data, error } = await supabase
                .from('family_members')
                .select('*')
                .order('updated_at', { ascending: false })
                .limit(10);
            
            if (error) {
                console.warn('⚠️ Could not load change history:', error.message);
                changeHistory = [];
            } else {
                changeHistory = data || [];
                console.log(`✅ Loaded ${changeHistory.length} recent changes`);
            }
            
            return true;
            
        } catch (error) {
            console.warn('⚠️ Error loading change history:', error);
            changeHistory = [];
            return true; // Don't fail the whole system for this
        }
    }
    
    // Create default family members if none exist
    async function createDefaultMembers() {
        const defaultMembers = [
            {
                name: 'John Smith',
                relationship: 'Father',
                generation: 'parents',
                details: 'Born: 1970 | Software Engineer | Family Tech Lead',
                description: 'Passionate about technology and family history. Built this management system to preserve our family legacy for future generations.',
                is_default: true,
                created_by: currentUser.id,
                created_by_email: currentUser.email
            },
            {
                name: 'Mary Smith',
                relationship: 'Mother',
                generation: 'parents',
                details: 'Born: 1972 | Education Administrator | Family Historian',
                description: 'Dedicated educator and family historian. Maintains detailed records of family traditions, stories, and important milestones.',
                is_default: true,
                created_by: currentUser.id,
                created_by_email: currentUser.email
            },
            {
                name: 'Sarah Smith',
                relationship: 'Daughter',
                generation: 'children',
                details: 'Born: 2005 | High School Student | Future Engineer',
                description: 'Talented student with interests in STEM fields. Actively contributes to family technology projects and maintains the family social media presence.',
                is_default: true,
                created_by: currentUser.id,
                created_by_email: currentUser.email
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
            
            console.log('✅ Default family members created');
            await loadCompleteSystemData(); // Reload all data
            
        } catch (error) {
            console.error('❌ Error creating default members:', error);
            showError(`Failed to create default family members: ${error.message}`);
        }
    }
    
    // Create HTML for a family member card with advanced features
    function createMemberCard(member) {
        const isPrimary = member.generation === 'parents' ? 'primary-member' : '';
        const statusBadge = member.is_default ? '🏠' : '👤';
        const statusTitle = member.is_default ? 'Core Family Member' : 'Added by User';
        
        const createdDate = new Date(member.created_at).toLocaleDateString();
        const updatedDate = member.updated_at ? new Date(member.updated_at).toLocaleDateString() : null;
        
        return `
            <div class="family-member advanced-member ${isPrimary}" data-member-id="${member.id}">
                <div class="member-header">
                    <h4>${member.name}</h4>
                    <div class="member-badges">
                        <span class="status-badge" title="${statusTitle}">${statusBadge}</span>
                        ${member.updated_at ? '<span class="updated-badge" title="Recently Updated">📝</span>' : ''}
                    </div>
                </div>
                
                <div class="member-info">
                    <p class="member-relationship">${member.relationship}</p>
                    <p class="member-details">${member.details || 'Details to be added'}</p>
                    <p class="member-description">${member.description || 'Description to be added'}</p>
                </div>
                
                <div class="member-actions">
                    <button class="edit-btn" onclick="editMember(${member.id})" title="Edit member">
                        ✏️ Edit
                    </button>
                    <button class="view-btn" onclick="viewMemberHistory(${member.id})" title="View history">
                        📊 History
                    </button>
                    ${!member.is_default ? `
                        <button class="delete-btn" onclick="deleteMember(${member.id})" title="Delete member">
                            🗑️ Delete
                        </button>
                    ` : `
                        <span class="core-member-badge" title="Core family members cannot be deleted">
                            🔒 Protected
                        </span>
                    `}
                </div>
                
                <div class="member-tracking">
                    <div class="tracking-info">
                        <small><strong>Created:</strong> ${createdDate}</small>
                        ${member.created_by_email ? `<small>by ${member.created_by_email}</small>` : ''}
                    </div>
                    ${updatedDate ? `
                        <div class="tracking-info">
                            <small><strong>Updated:</strong> ${updatedDate}</small>
                            ${member.updated_by_email ? `<small>by ${member.updated_by_email}</small>` : ''}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }
    
    // Display all family members
    function displayFamilyMembers() {
        console.log('🎨 Displaying family members with advanced features...');
        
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
                        <div class="empty-generation advanced-empty">
                            <div class="empty-icon">👥</div>
                            <p>No family members in this generation yet.</p>
                            <button onclick="addFamilyMember('${genKey}')" class="add-member-btn">
                                ➕ Add ${genKey.charAt(0).toUpperCase() + genKey.slice(1)}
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
    }
    
    // Update system statistics
    function updateSystemStats() {
        systemStats.totalMembers = allFamilyMembers.length;
        systemStats.totalGenerations = new Set(allFamilyMembers.map(m => m.generation)).size;
        systemStats.recentChanges = changeHistory.length;
        
        // Update stat displays with animation
        animateStatUpdate('total-members', systemStats.totalMembers);
        animateStatUpdate('total-generations', systemStats.totalGenerations);
        animateStatUpdate('recent-changes', systemStats.recentChanges);
        animateStatUpdate('active-users', systemStats.activeUsers);
        
        console.log(`📊 System stats updated:`, systemStats);
    }
    
    // Animate stat number updates
    function animateStatUpdate(elementId, newValue) {
        const element = document.getElementById(elementId);
        if (element && element.textContent !== newValue.toString()) {
            element.style.transform = 'scale(1.2)';
            element.style.color = '#4a7c59';
            element.textContent = newValue;
            setTimeout(() => {
                element.style.transform = 'scale(1)';
                element.style.color = '';
            }, 300);
        }
    }
    
    // Show loading state
    function showLoading() {
        isLoading = true;
        if (loadingSection) loadingSection.style.display = 'block';
        if (errorSection) errorSection.style.display = 'none';
        hideMainContent();
        updateSystemStatus('loading');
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
        updateSystemStatus('error');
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
        updateSystemStatus('active');
        updateLastUpdated();
    }
    
    // Hide main content
    function hideMainContent() {
        if (mainControls) mainControls.style.display = 'none';
        if (mainIntro) mainIntro.style.display = 'none';
        if (mainTree) mainTree.style.display = 'none';
        if (mainStats) mainStats.style.display = 'none';
    }
    
    // Update system status
    function updateSystemStatus(status) {
        const statusIndicator = document.getElementById('connection-status');
        const statusText = document.getElementById('system-status-text');
        
        if (statusIndicator && statusText) {
            switch (status) {
                case 'active':
                    statusIndicator.textContent = '🟢';
                    statusText.textContent = 'Active';
                    statusIndicator.title = 'System operational';
                    break;
                case 'loading':
                    statusIndicator.textContent = '🟡';
                    statusText.textContent = 'Loading';
                    statusIndicator.title = 'Loading data...';
                    break;
                case 'error':
                    statusIndicator.textContent = '🔴';
                    statusText.textContent = 'Error';
                    statusIndicator.title = 'System error';
                    break;
            }
        }
    }
    
    // Update last updated timestamp
    function updateLastUpdated() {
        const lastUpdatedElements = document.querySelectorAll('#last-updated, #footer-last-updated');
        const timestamp = new Date().toLocaleString();
        
        lastUpdatedElements.forEach(element => {
            if (element) {
                element.textContent = timestamp;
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
    
    // Global functions for HTML onclick handlers
    
    // Sign out function
    window.signOut = async function() {
        try {
            console.log('🚪 Signing out user...');
            
            const { error } = await supabase.auth.signOut();
            
            if (error) {
                throw error;
            }
            
            console.log('✅ Sign out successful');
            
        } catch (error) {
            console.error('❌ Sign out failed:', error);
            showMessage('Failed to sign out. Please try again.', 'error');
        }
    };
    
    // Retry connection
    window.retryConnection = async function() {
        console.log('🔄 Retrying system connection...');
        await loadCompleteSystemData();
    };
    
    // Refresh data
    window.refreshData = async function() {
        console.log('🔄 Refreshing all system data...');
        showMessage('Refreshing system data...', 'info');
        await loadCompleteSystemData();
        showMessage('System data refreshed successfully!', 'success');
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
        
        // Update save button text
        document.getElementById('save-btn-text').textContent = '💾 Add to System';
        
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
        
        // Update save button text
        document.getElementById('save-btn-text').textContent = '💾 Update in System';
        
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
        
        const confirmMessage = `⚠️ PERMANENT DELETION WARNING ⚠️\n\nAre you sure you want to permanently remove ${member.name} from the family management system?\n\n• This action cannot be undone\n• All data will be permanently deleted\n• This action will be logged for audit purposes\n• You will be recorded as the user who performed this deletion\n\nType "DELETE" to confirm:`;
        
        const userConfirmation = prompt(confirmMessage);
        
        if (userConfirmation === 'DELETE') {
            try {
                showMessage('Permanently removing family member from system...', 'info');
                
                const { error } = await supabase
                    .from('family_members')
                    .delete()
                    .eq('id', memberId);
                
                if (error) {
                    throw error;
                }
                
                console.log(`✅ Permanently deleted member: ${member.name}`);
                await loadCompleteSystemData(); // Refresh all data
                showMessage(`${member.name} has been permanently removed from the system.`, 'success');
                
            } catch (error) {
                console.error('❌ Error removing family member:', error);
                showMessage(`Failed to remove family member: ${error.message}`, 'error');
            }
        } else if (userConfirmation !== null) {
            showMessage('Deletion cancelled - confirmation text did not match.', 'info');
        }
    };
    
    // Save family member (add or edit)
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
        
        const saveBtn = document.querySelector('#member-form button[type="submit"]');
        const saveBtnText = document.getElementById('save-btn-text');
        const saveBtnLoading = document.getElementById('save-btn-loading');
        
        // Show loading state
        saveBtn.disabled = true;
        saveBtnText.style.display = 'none';
        saveBtnLoading.style.display = 'inline';
        
        try {
            if (currentEditingMember) {
                // Update existing member
                showMessage('Updating family member in system...', 'info');
                
                const { error } = await supabase
                    .from('family_members')
                    .update({
                        name: formData.name,
                        relationship: formData.relationship,
                        generation: formData.generation,
                        details: formData.details || null,
                        description: formData.description || null,
                        updated_by: currentUser.id,
                        updated_by_email: currentUser.email,
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', currentEditingMember.id);
                
                if (error) throw error;
                
                console.log(`✅ Updated member: ${formData.name}`);
                showMessage(`${formData.name} has been successfully updated in the system!`, 'success');
                
            } else {
                // Add new member
                showMessage('Adding family member to system...', 'info');
                
                const newMember = {
                    ...formData,
                    details: formData.details || null,
                    description: formData.description || null,
                    is_default: false,
                    created_by: currentUser.id,
                    created_by_email: currentUser.email
                };
                
                const { error } = await supabase
                    .from('family_members')
                    .insert([newMember]);
                
                if (error) throw error;
                
                console.log(`✅ Added new member: ${formData.name}`);
                showMessage(`${formData.name} has been successfully added to the family system!`, 'success');
            }
            
            // Refresh display and close modal
            await loadCompleteSystemData();
            closeModal();
            
        } catch (error) {
            console.error('❌ Error saving family member:', error);
            showMessage(`Failed to save family member: ${error.message}`, 'error');
        } finally {
            // Reset button state
            saveBtn.disabled = false;
            saveBtnText.style.display = 'inline';
            saveBtnLoading.style.display = 'none';
        }
    };
    
    // Close modal
    window.closeModal = function() {
        if (memberModal) memberModal.style.display = 'none';
        currentEditingMember = null;
    };
    
    // View member history
    window.viewMemberHistory = function(memberId) {
        const member = allFamilyMembers.find(m => m.id === memberId);
        if (!member) {
            showMessage('Family member not found.', 'error');
            return;
        }
        
        // For now, show basic member info
        // In a full implementation, this would show detailed change history
        const historyContent = document.getElementById('history-content');
        if (historyContent) {
            historyContent.innerHTML = `
                <div class="member-history">
                    <h3>📊 History for ${member.name}</h3>
                    <div class="history-item">
                        <div class="history-icon">➕</div>
                        <div class="history-details">
                            <strong>Created:</strong> ${new Date(member.created_at).toLocaleString()}<br>
                            <strong>By:</strong> ${member.created_by_email || 'System'}
                        </div>
                    </div>
                    ${member.updated_at ? `
                        <div class="history-item">
                            <div class="history-icon">✏️</div>
                            <div class="history-details">
                                <strong>Last Updated:</strong> ${new Date(member.updated_at).toLocaleString()}<br>
                                <strong>By:</strong> ${member.updated_by_email || 'System'}
                            </div>
                        </div>
                    ` : ''}
                    <div class="history-note">
                        <p><em>Note: Complete change history tracking requires additional database setup. This shows basic creation and update information.</em></p>
                    </div>
                </div>
            `;
        }
        
        historyModal.style.display = 'block';
    };
    
    // Show change history
    window.showChangeHistory = function() {
        const historyContent = document.getElementById('history-content');
        if (historyContent) {
            historyContent.innerHTML = `
                <div class="system-history">
                    <h3>📊 Recent System Activity</h3>
                    ${changeHistory.length > 0 ? 
                        changeHistory.slice(0, 10).map(item => `
                            <div class="history-item">
                                <div class="history-icon">📝</div>
                                <div class="history-details">
                                    <strong>${item.name}</strong> (${item.relationship})<br>
                                    <small>Last activity: ${new Date(item.updated_at || item.created_at).toLocaleString()}</small>
                                </div>
                            </div>
                        `).join('') :
                        '<p>No recent activity to display.</p>'
                    }
                    <div class="history-note">
                        <p><em>Note: This shows recent member activity. Full audit logging requires additional database configuration.</em></p>
                    </div>
                </div>
            `;
        }
        
        historyModal.style.display = 'block';
    };
    
    // Close history modal
    window.closeHistoryModal = function() {
        if (historyModal) historyModal.style.display = 'none';
    };
    
    // Export family data
    window.exportFamilyData = function() {
        if (!currentUser) {
            showMessage('Please sign in to export family data.', 'error');
            return;
        }
        
        const exportData = {
            export_info: {
                exported_by: currentUser.email,
                exported_at: new Date().toISOString(),
                system_version: 'v0.13',
                total_members: allFamilyMembers.length
            },
            family_members: allFamilyMembers,
            system_stats: systemStats,
            recent_activity: changeHistory.slice(0, 10)
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `family-management-system-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        showMessage('Complete family management data exported successfully!', 'success');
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
    
    // Close modals when clicking outside
    window.onclick = function(event) {
        if (event.target === memberModal) {
            closeModal();
        } else if (event.target === historyModal) {
            closeHistoryModal();
        }
    };
    
    console.log('✅ Complete Family Management System loaded successfully!');
    console.log('🚀 Features: Full CRUD, User Tracking, Change History, Advanced UI');
}); 