// Family Tree JavaScript - LocalStorage Management
document.addEventListener('DOMContentLoaded', function() {
    console.log('Family Tree JavaScript loaded successfully!');
    
    // Default family members (these will always be displayed)
    const defaultFamilyMembers = [
        {
            id: 'michael-johnson',
            name: 'Michael Johnson',
            relationship: 'Father',
            details: 'Born: 1972 | Occupation: Software Engineer',
            description: 'Weekend barbecue master and amateur photographer',
            generation: 'parents',
            isDefault: true
        },
        {
            id: 'sarah-johnson',
            name: 'Sarah Johnson (née Williams)',
            relationship: 'Mother',
            details: 'Born: 1974 | Occupation: Elementary School Teacher',
            description: 'Marathon runner and family event coordinator',
            generation: 'parents',
            isDefault: true
        },
        {
            id: 'emma-johnson',
            name: 'Emma Johnson',
            relationship: 'Daughter',
            details: 'Born: 2008 | Grade: 10th Grade',
            description: 'Soccer star and budding artist with a love for photography',
            generation: 'children',
            isDefault: true
        },
        {
            id: 'jake-johnson',
            name: 'Jake Johnson',
            relationship: 'Son',
            details: 'Born: 2010 | Grade: 8th Grade',
            description: 'Future game developer and current Minecraft architecture expert',
            generation: 'children',
            isDefault: true
        }
    ];
    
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
    
    // Create HTML for a family member card
    function createMemberCard(member) {
        const isPrimary = member.generation === 'parents' ? 'primary' : '';
        return `
            <div class="family-member ${isPrimary}" data-member-id="${member.id}">
                <h4>${member.name}</h4>
                <p class="relationship">${member.relationship}</p>
                <p class="details">${member.details}</p>
                <p class="description">${member.description}</p>
                ${!member.isDefault ? '<button class="remove-member-btn" onclick="removeMember(\'' + member.id + '\')">Remove</button>' : ''}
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
                container.innerHTML = generations[genKey]
                    .map(member => createMemberCard(member))
                    .join('');
            }
        });
        
        // Update statistics
        updateStatistics(allMembers);
    }
    
    // Update family statistics
    function updateStatistics(members) {
        const totalMembers = members.length;
        const generations = new Set(members.map(m => m.generation)).size;
        
        // Update stat numbers
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers[0]) {
            statNumbers[0].textContent = totalMembers;
        }
        if (statNumbers[1]) {
            statNumbers[1].textContent = generations;
        }
    }
    
    // Add new family member
    function addFamilyMember(memberData) {
        const storedMembers = getStoredMembers();
        
        // Create unique ID
        const newMember = {
            id: `member-${Date.now()}`,
            name: memberData.name,
            relationship: memberData.relationship,
            details: memberData.details,
            description: memberData.description,
            generation: memberData.generation,
            isDefault: false
        };
        
        storedMembers.push(newMember);
        saveMembers(storedMembers);
        displayFamilyMembers();
        
        console.log('New family member added:', newMember.name);
        showSuccessMessage('Family member added successfully!');
    }
    
    // Remove family member (Global function for onclick)
    window.removeMember = function(memberId) {
        if (confirm('Are you sure you want to remove this family member?')) {
            const storedMembers = getStoredMembers();
            const updatedMembers = storedMembers.filter(member => member.id !== memberId);
            saveMembers(updatedMembers);
            displayFamilyMembers();
            console.log('Family member removed:', memberId);
        }
    };
    
    // Show success message
    function showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #4a7c59;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            font-weight: bold;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
    
    // Handle form submission
    function handleFormSubmission() {
        const form = document.getElementById('add-member-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const memberData = {
                name: formData.get('name').trim(),
                relationship: formData.get('relationship').trim(),
                details: formData.get('details').trim() || 'Details to be added',
                description: formData.get('description').trim() || 'Description to be added',
                generation: formData.get('generation')
            };
            
            // Validate required fields
            if (!memberData.name || !memberData.relationship) {
                alert('Please fill in at least the name and relationship fields.');
                return;
            }
            
            addFamilyMember(memberData);
            form.reset();
        });
    }
    
    // Toggle form visibility
    function setupFormToggle() {
        const toggleButton = document.getElementById('toggle-form-btn');
        const formSection = document.getElementById('add-member-section');
        
        if (toggleButton && formSection) {
            toggleButton.addEventListener('click', function() {
                const isHidden = formSection.style.display === 'none';
                formSection.style.display = isHidden ? 'block' : 'none';
                toggleButton.textContent = isHidden ? 'Hide Form' : 'Add Family Member';
            });
        }
    }
    
    // Initialize the family tree
    function initializeFamilyTree() {
        displayFamilyMembers();
        handleFormSubmission();
        setupFormToggle();
        
        console.log('Family tree initialized with', getAllMembers().length, 'members');
    }
    
    // Start the application
    initializeFamilyTree();
}); 