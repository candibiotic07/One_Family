# Version 0.07: Family Tree - Add/View Members (JavaScript + LocalStorage)

## Objective
Transform your static family tree into a dynamic, interactive application! You'll learn to add new family members through forms, store them permanently in LocalStorage, and display them dynamically.

## Prerequisites
- **Completed v0.06:** Static family tree page with card-based layout
- **Check:** Family tree displays multiple generations with proper styling
- **Files needed:** `family-tree.html`, complete `style.css`, and navigation working

## New Concepts Introduced
- **LocalStorage:** Storing data permanently in the browser
- **Forms in JavaScript:** Capturing user input and processing it
- **Dynamic HTML:** Creating new elements with JavaScript
- **JSON:** Converting data to/from text for storage
- **Event handling:** Form submissions and button clicks

## Step-by-Step Instructions

### Step 1: Create Family Tree JavaScript
Create `family-tree.js` in your `my-family-website` folder:

```javascript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Family Tree JavaScript loaded!');
    
    // Default family members
    const defaultMembers = [
        {
            id: 'michael-johnson',
            name: 'Michael Johnson',
            relationship: 'Father',
            details: 'Born: 1972 | Software Engineer',
            description: 'Weekend barbecue master',
            generation: 'parents',
            isDefault: true
        },
        {
            id: 'sarah-johnson',
            name: 'Sarah Johnson',
            relationship: 'Mother', 
            details: 'Born: 1974 | Teacher',
            description: 'Marathon runner',
            generation: 'parents',
            isDefault: true
        }
    ];
    
    // Get stored members from LocalStorage
    function getStoredMembers() {
        const stored = localStorage.getItem('familyMembers');
        return stored ? JSON.parse(stored) : [];
    }
    
    // Save members to LocalStorage
    function saveMembers(members) {
        localStorage.setItem('familyMembers', JSON.stringify(members));
    }
    
    // Get all members (default + stored)
    function getAllMembers() {
        return [...defaultMembers, ...getStoredMembers()];
    }
    
    // Create member card HTML
    function createMemberCard(member) {
        const isPrimary = member.generation === 'parents' ? 'primary' : '';
        return `
            <div class="family-member ${isPrimary}">
                <h4>${member.name}</h4>
                <p class="relationship">${member.relationship}</p>
                <p class="details">${member.details}</p>
                <p class="description">${member.description}</p>
                ${!member.isDefault ? '<button class="remove-btn" data-id="' + member.id + '">Remove</button>' : ''}
            </div>
        `;
    }
    
    // Display all members
    function displayMembers() {
        const allMembers = getAllMembers();
        const containers = {
            parents: document.querySelector('[data-generation="parents"]'),
            children: document.querySelector('[data-generation="children"]'),
            grandparents: document.querySelector('[data-generation="grandparents"]'),
            extended: document.querySelector('[data-generation="extended"]')
        };
        
        // Clear containers
        Object.values(containers).forEach(container => {
            if (container) container.innerHTML = '';
        });
        
        // Add members to correct containers
        allMembers.forEach(member => {
            const container = containers[member.generation];
            if (container) {
                container.innerHTML += createMemberCard(member);
            }
        });
        
        // Update statistics
        document.querySelector('.stat-number').textContent = allMembers.length;
        
        // Add remove button listeners
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                if (confirm('Remove this family member?')) {
                    removeMember(this.dataset.id);
                }
            });
        });
    }
    
    // Add new member
    function addMember(memberData) {
        const storedMembers = getStoredMembers();
        const newMember = {
            id: 'member-' + Date.now(),
            ...memberData,
            isDefault: false
        };
        
        storedMembers.push(newMember);
        saveMembers(storedMembers);
        displayMembers();
        
        // Show success message
        alert('Family member added successfully!');
    }
    
    // Remove member
    function removeMember(memberId) {
        const storedMembers = getStoredMembers();
        const updated = storedMembers.filter(m => m.id !== memberId);
        saveMembers(updated);
        displayMembers();
    }
    
    // Handle form submission
    const form = document.getElementById('add-member-form');
    if (form) {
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
            
            if (!memberData.name || !memberData.relationship) {
                alert('Please fill in name and relationship fields.');
                return;
            }
            
            addMember(memberData);
            form.reset();
        });
    }
    
    // Toggle form visibility
    const toggleBtn = document.getElementById('toggle-form-btn');
    const formSection = document.getElementById('add-member-section');
    
    if (toggleBtn && formSection) {
        toggleBtn.addEventListener('click', function() {
            const isHidden = formSection.style.display === 'none';
            formSection.style.display = isHidden ? 'block' : 'none';
            toggleBtn.textContent = isHidden ? 'Hide Form' : 'Add Family Member';
        });
    }
    
    // Initialize
    displayMembers();
});
```

### Step 2: Update HTML with Interactive Elements
Replace the content in your family-tree.html main section:

```html
<main>
    <!-- Add Member Button -->
    <section class="add-member-controls">
        <button id="toggle-form-btn" class="primary-button">Add Family Member</button>
    </section>
    
    <!-- Add Member Form -->
    <section id="add-member-section" class="add-member-form" style="display: none;">
        <h2>Add New Family Member</h2>
        <form id="add-member-form">
            <div class="form-group">
                <label for="name">Full Name *</label>
                <input type="text" id="name" name="name" required>
            </div>
            
            <div class="form-group">
                <label for="relationship">Relationship *</label>
                <input type="text" id="relationship" name="relationship" required>
            </div>
            
            <div class="form-group">
                <label for="generation">Generation</label>
                <select id="generation" name="generation" required>
                    <option value="grandparents">Grandparents</option>
                    <option value="parents">Parents</option>
                    <option value="children" selected>Children</option>
                    <option value="extended">Extended Family</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="details">Details</label>
                <input type="text" id="details" name="details">
            </div>
            
            <div class="form-group">
                <label for="description">Description</label>
                <textarea id="description" name="description" rows="3"></textarea>
            </div>
            
            <div class="form-buttons">
                <button type="submit" class="primary-button">Add to Family Tree</button>
                <button type="reset" class="secondary-button">Clear Form</button>
            </div>
        </form>
    </section>
    
    <!-- Family Tree Structure -->
    <section class="family-tree">
        <div class="generation">
            <h3>Parents</h3>
            <div class="generation-members" data-generation="parents"></div>
        </div>
        
        <div class="generation">
            <h3>Children</h3>
            <div class="generation-members" data-generation="children"></div>
        </div>
        
        <div class="generation">
            <h3>Grandparents</h3>
            <div class="generation-members" data-generation="grandparents"></div>
        </div>
        
        <div class="generation">
            <h3>Extended Family</h3>
            <div class="generation-members" data-generation="extended"></div>
        </div>
    </section>
    
    <!-- Statistics -->
    <section class="family-stats">
        <h2>Family Tree Statistics</h2>
        <div class="stats-grid">
            <div class="stat-card">
                <span class="stat-number">2</span>
                <span class="stat-label">Total Members</span>
            </div>
        </div>
    </section>
</main>
```

### Step 3: Add link to JavaScript file
Add this line to the `<head>` section of your family-tree.html:

```html
<script src="family-tree.js"></script>
```

## Expected Outcome
Your family tree becomes a fully interactive application where users can add new family members, view them organized by generation, and remove custom additions.

## Key Takeaways
You've built a real web application with data persistence, form handling, and dynamic content generation using JavaScript and LocalStorage.

**Next:** Version 0.08 will add editing capabilities and more sophisticated member management! 