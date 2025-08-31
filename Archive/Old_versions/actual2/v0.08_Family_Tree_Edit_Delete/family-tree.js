// Advanced Family Tree JavaScript - Full CRUD Operations
document.addEventListener('DOMContentLoaded', function() {
    console.log('Advanced Family Tree JavaScript loaded successfully!');
    
    // Enhanced default family members with more details
    const defaultFamilyMembers = [
        {
            id: 'michael-johnson',
            name: 'Michael Johnson',
            relationship: 'Father',
            details: 'Born: 1972 | Occupation: Software Engineer',
            description: 'Weekend barbecue master and amateur photographer. Loves building things and teaching the kids about technology.',
            generation: 'parents',
            isDefault: true
        },
        {
            id: 'sarah-johnson',
            name: 'Sarah Johnson (née Williams)',
            relationship: 'Mother',
            details: 'Born: 1974 | Occupation: Elementary School Teacher',
            description: 'Marathon runner and family event coordinator. Known for her incredible organization skills and warm hugs.',
            generation: 'parents',
            isDefault: true
        },
        {
            id: 'emma-johnson',
            name: 'Emma Johnson',
            relationship: 'Daughter',
            details: 'Born: 2008 | Grade: 10th Grade',
            description: 'Soccer star and budding artist with a love for photography. Dreams of becoming a wildlife photographer.',
            generation: 'children',
            isDefault: true
        },
        {
            id: 'jake-johnson',
            name: 'Jake Johnson',
            relationship: 'Son',
            details: 'Born: 2010 | Grade: 8th Grade',
            description: 'Future game developer and current Minecraft architecture expert. Builds incredible virtual worlds.',
            generation: 'children',
            isDefault: true
        }
    ];
    
    // Current editing member (for edit mode)
    let currentEditingMember = null;
    
    // Get stored family members from LocalStorage
    function getStoredMembers() {
        const stored = localStorage.getItem('familyMembers');
        return stored ? JSON.parse(stored) : [];
    }
    
    // Save family members to LocalStorage
    function saveMembers(members) {
        localStorage.setItem('familyMembers', JSON.stringify(members));
        console.log('Family members saved to LocalStorage');
    }
    
    // Get all family members (default + stored)
    function getAllMembers() {
        const storedMembers = getStoredMembers();
        return [...defaultFamilyMembers, ...storedMembers];
    }
    
    // Create HTML for a family member card with edit/delete buttons
    function createMemberCard(member) {
        const isPrimary = member.generation === 'parents' ? 'primary' : '';
        return `
            <div class="family-member ${isPrimary}" data-member-id="${member.id}">
                <h4>${member.name}</h4>
                <p class="relationship">${member.relationship}</p>
                <p class="details">${member.details}</p>
                <p class="description">${member.description}</p>
                <div class="member-actions">
                    ${!member.isDefault ? `
                        <button class="edit-member-btn" onclick="editMember('${member.id}')">Edit</button>
                        <button class="remove-member-btn" onclick="removeMember('${member.id}')">Delete</button>
                    ` : `
                        <div class="default-member-notice">Core Family Member</div>
                    `}
                </div>
            </div>
        `;
    }
    
    // Display all family members
    function displayFamilyMembers() {
        const allMembers = getAllMembers();
        
        // Group members by generation
        const generations = {
            grandparents: allMembers.filter(m => m.generation === 'grandparents'),
            parents: allMembers.filter(m => m.generation === 'parents'),
            children: allMembers.filter(m => m.generation === 'children'),
            extended: allMembers.filter(m => m.generation === 'extended')
        };
        
        // Update each generation section
        Object.keys(generations).forEach(genKey => {
            const container = document.querySelector(`[data-generation="${genKey}"]`);
            if (container) {
                if (generations[genKey].length === 0) {
                    container.innerHTML = '<p class="empty-generation">No family members in this generation yet.</p>';
                } else {
                    container.innerHTML = generations[genKey]
                        .map(member => createMemberCard(member))
                        .join('');
                }
            }
        });
        
        // Update statistics
        updateStatistics(allMembers);
    }
    
    // Update family statistics
    function updateStatistics(members) {
        const totalMembers = members.length;
        const generations = new Set(members.map(m => m.generation)).size;
        const customMembers = members.filter(m => !m.isDefault).length;
        
        // Update stat numbers
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers[0]) statNumbers[0].textContent = totalMembers;
        if (statNumbers[1]) statNumbers[1].textContent = generations;
        if (statNumbers[2]) statNumbers[2].textContent = customMembers;
    }
    
    // Add new family member
    function addFamilyMember(memberData) {
        const storedMembers = getStoredMembers();
        
        // Create unique ID
        const newMember = {
            id: `member-${Date.now()}`,
            name: memberData.name,
            relationship: memberData.relationship,
            details: memberData.details || 'Details to be added',
            description: memberData.description || 'Description to be added',
            generation: memberData.generation,
            isDefault: false
        };
        
        storedMembers.push(newMember);
        saveMembers(storedMembers);
        displayFamilyMembers();
        
        console.log('New family member added:', newMember.name);
        showSuccessMessage('Family member added successfully!');
    }
    
    // Edit family member (Global function for onclick)
    window.editMember = function(memberId) {
        const allMembers = getAllMembers();
        const member = allMembers.find(m => m.id === memberId);
        
        if (!member || member.isDefault) {
            showErrorMessage('This family member cannot be edited.');
            return;
        }
        
        currentEditingMember = member;
        populateFormForEditing(member);
        showForm();
        
        // Update form title and button text
        const formTitle = document.querySelector('.add-member-form h2');
        const submitButton = document.querySelector('#add-member-form button[type="submit"]');
        
        if (formTitle) formTitle.textContent = 'Edit Family Member';
        if (submitButton) submitButton.textContent = 'Update Family Member';
        
        // Scroll to form
        document.getElementById('add-member-section').scrollIntoView({ behavior: 'smooth' });
    };
    
    // Populate form with member data for editing
    function populateFormForEditing(member) {
        const form = document.getElementById('add-member-form');
        if (!form) return;
        
        form.name.value = member.name;
        form.relationship.value = member.relationship;
        form.generation.value = member.generation;
        form.details.value = member.details === 'Details to be added' ? '' : member.details;
        form.description.value = member.description === 'Description to be added' ? '' : member.description;
    }
    
    // Update existing family member
    function updateFamilyMember(memberData) {
        const storedMembers = getStoredMembers();
        const memberIndex = storedMembers.findIndex(m => m.id === currentEditingMember.id);
        
        if (memberIndex === -1) {
            showErrorMessage('Could not find member to update.');
            return;
        }
        
        // Update the member data
        storedMembers[memberIndex] = {
            ...currentEditingMember,
            name: memberData.name,
            relationship: memberData.relationship,
            details: memberData.details || 'Details to be added',
            description: memberData.description || 'Description to be added',
            generation: memberData.generation
        };
        
        saveMembers(storedMembers);
        displayFamilyMembers();
        
        console.log('Family member updated:', storedMembers[memberIndex].name);
        showSuccessMessage('Family member updated successfully!');
        
        // Reset editing state
        resetForm();
    }
    
    // Remove family member (Global function for onclick)
    window.removeMember = function(memberId) {
        const allMembers = getAllMembers();
        const member = allMembers.find(m => m.id === memberId);
        
        if (!member) {
            showErrorMessage('Family member not found.');
            return;
        }
        
        if (member.isDefault) {
            showErrorMessage('Core family members cannot be deleted.');
            return;
        }
        
        // Enhanced confirmation dialog
        const confirmMessage = `Are you sure you want to remove ${member.name} from the family tree?\n\nThis action cannot be undone.`;
        
        if (confirm(confirmMessage)) {
            const storedMembers = getStoredMembers();
            const updatedMembers = storedMembers.filter(m => m.id !== memberId);
            saveMembers(updatedMembers);
            displayFamilyMembers();
            
            console.log('Family member removed:', member.name);
            showSuccessMessage(`${member.name} has been removed from the family tree.`);
        }
    };
    
    // Show success message
    function showSuccessMessage(message) {
        showMessage(message, 'success');
    }
    
    // Show error message
    function showErrorMessage(message) {
        showMessage(message, 'error');
    }
    
    // Generic message display function
    function showMessage(message, type = 'success') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-notification ${type}-message`;
        messageDiv.textContent = message;
        
        const backgroundColor = type === 'success' ? '#4a7c59' : '#dc3545';
        
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${backgroundColor};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 1000;
            font-weight: bold;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 4000);
    }
    
    // Reset form to add mode
    function resetForm() {
        currentEditingMember = null;
        
        const formTitle = document.querySelector('.add-member-form h2');
        const submitButton = document.querySelector('#add-member-form button[type="submit"]');
        
        if (formTitle) formTitle.textContent = 'Add New Family Member';
        if (submitButton) submitButton.textContent = 'Add to Family Tree';
        
        const form = document.getElementById('add-member-form');
        if (form) form.reset();
    }
    
    // Show form
    function showForm() {
        const formSection = document.getElementById('add-member-section');
        const toggleButton = document.getElementById('toggle-form-btn');
        
        if (formSection && toggleButton) {
            formSection.style.display = 'block';
            toggleButton.textContent = 'Hide Form';
        }
    }
    
    // Handle form submission (add or edit)
    function handleFormSubmission() {
        const form = document.getElementById('add-member-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const memberData = {
                name: formData.get('name').trim(),
                relationship: formData.get('relationship').trim(),
                details: formData.get('details').trim(),
                description: formData.get('description').trim(),
                generation: formData.get('generation')
            };
            
            // Enhanced validation
            if (!memberData.name || !memberData.relationship) {
                showErrorMessage('Please fill in at least the name and relationship fields.');
                return;
            }
            
            if (memberData.name.length < 2) {
                showErrorMessage('Name must be at least 2 characters long.');
                return;
            }
            
            if (currentEditingMember) {
                updateFamilyMember(memberData);
            } else {
                addFamilyMember(memberData);
            }
            
            resetForm();
        });
    }
    
    // Handle form reset
    function handleFormReset() {
        const form = document.getElementById('add-member-form');
        if (!form) return;
        
        form.addEventListener('reset', function() {
            resetForm();
        });
    }
    
    // Toggle form visibility
    function setupFormToggle() {
        const toggleButton = document.getElementById('toggle-form-btn');
        const formSection = document.getElementById('add-member-section');
        
        if (toggleButton && formSection) {
            toggleButton.addEventListener('click', function() {
                const isHidden = formSection.style.display === 'none';
                
                if (isHidden) {
                    showForm();
                } else {
                    formSection.style.display = 'none';
                    toggleButton.textContent = 'Add Family Member';
                    resetForm();
                }
            });
        }
    }
    
    // Initialize the family tree
    function initializeFamilyTree() {
        displayFamilyMembers();
        handleFormSubmission();
        handleFormReset();
        setupFormToggle();
        
        console.log('Advanced family tree initialized with', getAllMembers().length, 'members');
        
        // Show helpful tip
        setTimeout(() => {
            if (getStoredMembers().length === 0) {
                showMessage('💡 Tip: Try adding a family member to see the edit and delete features!', 'success');
            }
        }, 2000);
    }
    
    // Start the application
    initializeFamilyTree();
}); 