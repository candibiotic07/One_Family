// Family Tree with Supabase Integration - Read-Only Version
// This version connects to Supabase cloud database for data storage

document.addEventListener('DOMContentLoaded', function() {
    console.log('🌳 Cloud-powered Family Tree loading...');
    
    // ⚠️ IMPORTANT: Replace these with your actual Supabase credentials!
    // Get these from your Supabase project dashboard
    const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
    const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';
    
    // Initialize Supabase client
    let supabase;
    
    // Check if credentials are configured
    if (SUPABASE_URL === 'YOUR_SUPABASE_URL_HERE' || SUPABASE_ANON_KEY === 'YOUR_SUPABASE_ANON_KEY_HERE') {
        console.warn('⚠️ Supabase credentials not configured! Using demo mode.');
        showError('Supabase credentials not configured. Please update family-tree-supabase.js with your project details.');
        return;
    }
    
    try {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase client initialized');
    } catch (error) {
        console.error('❌ Failed to initialize Supabase:', error);
        showError('Failed to connect to Supabase. Please check your configuration.');
        return;
    }
    
    // Application state
    let allFamilyMembers = [];
    let isLoading = false;
    let currentEditingMember = null;
    
    // UI Elements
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
        console.log('🚀 Initializing family tree application...');
        await fetchFamilyMembers();
    }
    
    // Show loading state
    function showLoading() {
        isLoading = true;
        loadingSection.style.display = 'block';
        errorSection.style.display = 'none';
        hideMainContent();
        updateConnectionStatus('loading');
    }
    
    // Show error state
    function showError(message) {
        isLoading = false;
        loadingSection.style.display = 'none';
        errorSection.style.display = 'block';
        document.getElementById('error-message').textContent = message;
        hideMainContent();
        updateConnectionStatus('error');
    }
    
    // Show main content
    function showMainContent() {
        isLoading = false;
        loadingSection.style.display = 'none';
        errorSection.style.display = 'none';
        mainControls.style.display = 'block';
        mainIntro.style.display = 'block';
        mainTree.style.display = 'block';
        mainStats.style.display = 'block';
        updateConnectionStatus('connected');
        updateLastUpdated();
    }
    
    // Hide main content
    function hideMainContent() {
        mainControls.style.display = 'none';
        mainIntro.style.display = 'none';
        mainTree.style.display = 'none';
        mainStats.style.display = 'none';
    }
    
    // Update connection status indicator
    function updateConnectionStatus(status) {
        const statusIndicator = document.getElementById('connection-status');
        if (statusIndicator) {
            switch (status) {
                case 'connected':
                    statusIndicator.textContent = '🟢';
                    statusIndicator.title = 'Connected to Supabase';
                    break;
                case 'loading':
                    statusIndicator.textContent = '🟡';
                    statusIndicator.title = 'Connecting...';
                    break;
                case 'error':
                    statusIndicator.textContent = '🔴';
                    statusIndicator.title = 'Connection Error';
                    break;
            }
        }
    }
    
    // Update last updated timestamp
    function updateLastUpdated() {
        const lastUpdatedElement = document.getElementById('last-updated');
        if (lastUpdatedElement) {
            lastUpdatedElement.textContent = `Last updated: ${new Date().toLocaleString()}`;
        }
    }
    
    // Fetch family members from Supabase
    async function fetchFamilyMembers() {
        try {
            showLoading();
            console.log('📡 Fetching family data from Supabase...');
            
            const { data, error } = await supabase
                .from('family_members')
                .select('*')
                .order('created_at', { ascending: true });
            
            if (error) {
                throw error;
            }
            
            allFamilyMembers = data || [];
            console.log(`✅ Loaded ${allFamilyMembers.length} family members from cloud`);
            
            // If no members exist, create some default ones
            if (allFamilyMembers.length === 0) {
                console.log('📝 No family members found. Creating default members...');
                await createDefaultMembers();
                return; // fetchFamilyMembers will be called again after creating defaults
            }
            
            displayFamilyMembers();
            showMainContent();
            
        } catch (error) {
            console.error('❌ Error fetching family data:', error);
            showError(`Failed to load family data: ${error.message}`);
        }
    }
    
    // Create default family members if none exist
    async function createDefaultMembers() {
        const defaultMembers = [
            {
                name: 'John Smith',
                relationship: 'Father',
                generation: 'parents',
                details: 'Born: 1970 | Engineer',
                description: 'Loves hiking and photography. Built this family website!',
                is_default: true
            },
            {
                name: 'Mary Smith',
                relationship: 'Mother',
                generation: 'parents',
                details: 'Born: 1972 | Teacher',
                description: 'Passionate about education and gardening. Family historian.',
                is_default: true
            },
            {
                name: 'Sarah Smith',
                relationship: 'Daughter',
                generation: 'children',
                details: 'Born: 2005 | Student',
                description: 'High school student who loves art and music.',
                is_default: true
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
            await fetchFamilyMembers(); // Reload data
            
        } catch (error) {
            console.error('❌ Error creating default members:', error);
            showError(`Failed to create default family members: ${error.message}`);
        }
    }
    
    // Create HTML for a family member card
    function createMemberCard(member) {
        const isPrimary = member.generation === 'parents' ? 'primary-member' : '';
        const cloudBadge = member.is_default ? '🏠' : '☁️';
        const badgeTitle = member.is_default ? 'Core Family Member' : 'Added to Cloud';
        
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
                </div>
            </div>
        `;
    }
    
    // Display all family members
    function displayFamilyMembers() {
        console.log('🎨 Displaying family members...');
        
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
        
        // Update statistics
        updateStatistics();
    }
    
    // Update family statistics
    function updateStatistics() {
        const totalMembers = allFamilyMembers.length;
        const generations = new Set(allFamilyMembers.map(m => m.generation)).size;
        const cloudMembers = allFamilyMembers.filter(m => !m.is_default).length;
        
        // Update stat displays with animation
        animateStatUpdate('total-members', totalMembers);
        animateStatUpdate('total-generations', generations);
        animateStatUpdate('cloud-members', cloudMembers);
        
        console.log(`📊 Stats updated: ${totalMembers} total, ${generations} generations, ${cloudMembers} cloud members`);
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
        console.log('🔄 Retrying connection...');
        await fetchFamilyMembers();
    };
    
    // Refresh data
    window.refreshData = async function() {
        console.log('🔄 Refreshing family data...');
        showMessage('Refreshing data from cloud...', 'info');
        await fetchFamilyMembers();
        showMessage('Data refreshed successfully!', 'success');
    };
    
    // Add family member
    window.addFamilyMember = function(generation = '') {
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
        const member = allFamilyMembers.find(m => m.id === memberId);
        
        if (!member) {
            showMessage('Family member not found.', 'error');
            return;
        }
        
        if (member.is_default) {
            showMessage('Core family members cannot be deleted.', 'error');
            return;
        }
        
        const confirmMessage = `Are you sure you want to remove ${member.name} from the family tree?\n\nThis will permanently delete them from the cloud database.`;
        
        if (confirm(confirmMessage)) {
            try {
                showMessage('Removing family member from cloud...', 'info');
                
                const { error } = await supabase
                    .from('family_members')
                    .delete()
                    .eq('id', memberId);
                
                if (error) {
                    throw error;
                }
                
                console.log(`✅ Deleted member: ${member.name}`);
                await fetchFamilyMembers(); // Refresh display
                showMessage(`${member.name} has been removed from the family tree.`, 'success');
                
            } catch (error) {
                console.error('❌ Error removing family member:', error);
                showMessage(`Failed to remove family member: ${error.message}`, 'error');
            }
        }
    };
    
    // Save family member (add or edit)
    window.saveFamilyMember = async function(event) {
        event.preventDefault();
        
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
                showMessage('Updating family member in cloud...', 'info');
                
                const { error } = await supabase
                    .from('family_members')
                    .update({
                        name: formData.name,
                        relationship: formData.relationship,
                        generation: formData.generation,
                        details: formData.details || null,
                        description: formData.description || null
                    })
                    .eq('id', currentEditingMember.id);
                
                if (error) throw error;
                
                console.log(`✅ Updated member: ${formData.name}`);
                showMessage(`${formData.name} has been updated successfully!`, 'success');
                
            } else {
                // Add new member
                showMessage('Adding family member to cloud...', 'info');
                
                const newMember = {
                    ...formData,
                    details: formData.details || null,
                    description: formData.description || null,
                    is_default: false
                };
                
                const { error } = await supabase
                    .from('family_members')
                    .insert([newMember]);
                
                if (error) throw error;
                
                console.log(`✅ Added new member: ${formData.name}`);
                showMessage(`${formData.name} has been added to the family tree!`, 'success');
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
        memberModal.style.display = 'none';
        currentEditingMember = null;
    };
    
    // Export family data
    window.exportFamilyData = function() {
        const dataStr = JSON.stringify(allFamilyMembers, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `family-tree-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        showMessage('Family data exported successfully!', 'success');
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
    
    console.log('✅ Family Tree Supabase integration loaded successfully!');
}); 