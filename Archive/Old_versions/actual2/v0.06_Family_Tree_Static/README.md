# Version 0.06: Family Tree Page - Static HTML Structure

## Objective
By the end of this version, you will create a beautiful Family Tree page that displays your family relationships in an organized, visual way. This version focuses on creating the HTML structure and CSS styling - we'll make it interactive with JavaScript in the next versions!

## Prerequisites
- **Completed v0.05:** You should have an interactive homepage with working JavaScript buttons
- **Check:** Your homepage should have clickable buttons that change text and show animations
- **Files needed:** All previous HTML files, `style.css`, and `script.js` from your previous work

## New Concepts Introduced in THIS Version
- **Family tree structure:** Organizing family relationships in HTML
- **CSS flexbox:** Creating flexible layouts for family members
- **Visual hierarchy:** Showing generations and relationships clearly
- **Card-based design:** Representing family members as individual cards
- **Responsive family tree:** Making the tree work on different screen sizes

## Step-by-Step Instructions

### Step 1: Create the Family Tree HTML Page
1. In your `my-family-website` folder, create a new file called `family-tree.html`
2. Open this file in your text editor

### Step 2: Build the Basic Page Structure
Type the following code into your `family-tree.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Family Tree - Johnson Family Website</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <nav>
        <h2>Explore Our Website</h2>
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Our Family</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="gallery.html">Photo Gallery</a></li>
            <li><a href="family-tree.html">Family Tree</a></li>
        </ul>
    </nav>
    
    <header>
        <h1>The Johnson Family Tree</h1>
        <p>Discover our family connections and relationships across generations</p>
    </header>
    
    <main>
        <!-- Instructions section -->
        <section class="tree-intro">
            <h2>Our Family Connections</h2>
            <p>
                This family tree shows the relationships between our family members. 
                Each person is represented by a card showing their name, role in the family, 
                and a few personal details. In future versions, you'll be able to add, 
                edit, and manage family members!
            </p>
        </section>
        
        <!-- Family Tree Structure -->
        <section class="family-tree">
            <!-- Grandparents Generation -->
            <div class="generation">
                <h3>Grandparents</h3>
                <div class="generation-members">
                    <div class="family-member">
                        <h4>Robert Johnson</h4>
                        <p class="relationship">Grandfather (Father's side)</p>
                        <p class="details">Born: 1945 | Occupation: Retired Engineer</p>
                        <p class="description">Loves woodworking and telling stories about the "good old days"</p>
                    </div>
                    
                    <div class="family-member">
                        <h4>Margaret Johnson</h4>
                        <p class="relationship">Grandmother (Father's side)</p>
                        <p class="details">Born: 1948 | Occupation: Retired Teacher</p>
                        <p class="description">Famous for her apple pie and endless knitting projects</p>
                    </div>
                    
                    <div class="family-member">
                        <h4>David Williams</h4>
                        <p class="relationship">Grandfather (Mother's side)</p>
                        <p class="details">Born: 1943 | Occupation: Retired Police Officer</p>
                        <p class="description">Still plays guitar and tells the best adventure stories</p>
                    </div>
                    
                    <div class="family-member">
                        <h4>Linda Williams</h4>
                        <p class="relationship">Grandmother (Mother's side)</p>
                        <p class="details">Born: 1946 | Occupation: Retired Nurse</p>
                        <p class="description">Green thumb extraordinaire with the most beautiful garden</p>
                    </div>
                </div>
            </div>
            
            <!-- Parents Generation -->
            <div class="generation">
                <h3>Parents</h3>
                <div class="generation-members">
                    <div class="family-member primary">
                        <h4>Michael Johnson</h4>
                        <p class="relationship">Father</p>
                        <p class="details">Born: 1972 | Occupation: Software Engineer</p>
                        <p class="description">Weekend barbecue master and amateur photographer</p>
                    </div>
                    
                    <div class="family-member primary">
                        <h4>Sarah Johnson (née Williams)</h4>
                        <p class="relationship">Mother</p>
                        <p class="details">Born: 1974 | Occupation: Elementary School Teacher</p>
                        <p class="description">Marathon runner and family event coordinator</p>
                    </div>
                </div>
            </div>
            
            <!-- Children Generation -->
            <div class="generation">
                <h3>Children</h3>
                <div class="generation-members">
                    <div class="family-member">
                        <h4>Emma Johnson</h4>
                        <p class="relationship">Daughter</p>
                        <p class="details">Born: 2008 | Grade: 10th Grade</p>
                        <p class="description">Soccer star and budding artist with a love for photography</p>
                    </div>
                    
                    <div class="family-member">
                        <h4>Jake Johnson</h4>
                        <p class="relationship">Son</p>
                        <p class="details">Born: 2010 | Grade: 8th Grade</p>
                        <p class="description">Future game developer and current Minecraft architecture expert</p>
                    </div>
                </div>
            </div>
            
            <!-- Extended Family Section -->
            <div class="generation">
                <h3>Extended Family</h3>
                <div class="generation-members extended">
                    <div class="family-member">
                        <h4>Tom Johnson</h4>
                        <p class="relationship">Uncle (Michael's brother)</p>
                        <p class="details">Lives in: California | Occupation: Chef</p>
                        <p class="description">Brings amazing food to every family gathering</p>
                    </div>
                    
                    <div class="family-member">
                        <h4>Lisa Johnson</h4>
                        <p class="relationship">Aunt (Tom's wife)</p>
                        <p class="details">Lives in: California | Occupation: Graphic Designer</p>
                        <p class="description">Creates all our family reunion invitations</p>
                    </div>
                    
                    <div class="family-member">
                        <h4>Amy Williams</h4>
                        <p class="relationship">Aunt (Sarah's sister)</p>
                        <p class="details">Lives in: Texas | Occupation: Veterinarian</p>
                        <p class="description">The family's go-to person for all pet questions</p>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Family Statistics -->
        <section class="family-stats">
            <h2>Family Tree Statistics</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <span class="stat-number">11</span>
                    <span class="stat-label">Total Family Members</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number">4</span>
                    <span class="stat-label">Generations</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number">3</span>
                    <span class="stat-label">States Represented</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number">6</span>
                    <span class="stat-label">Different Professions</span>
                </div>
            </div>
        </section>
        
        <!-- Future Features Preview -->
        <section class="future-features">
            <h2>Coming Soon</h2>
            <p>In the next versions of our family website, you'll be able to:</p>
            <ul>
                <li>✨ Add new family members with a simple form</li>
                <li>📝 Edit existing family member information</li>
                <li>🗑️ Remove family members (with confirmation)</li>
                <li>🔍 Search for specific family members</li>
                <li>📊 See updated statistics automatically</li>
                <li>💾 Save all changes permanently</li>
            </ul>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 The Johnson Family. Made with love and HTML!</p>
    </footer>
</body>
</html>
```

**Remember to customize this content!** Replace the Johnson family information with your own family details.

### Step 3: Add Family Tree CSS Styling
Add this CSS to the end of your `style.css` file:

```css
/* Family Tree Specific Styles */

/* Tree introduction */
.tree-intro {
    background-color: #f0f8f0;
    border-left: 4px solid #4a7c59;
    padding: 20px;
    margin-bottom: 30px;
    border-radius: 5px;
}

/* Family tree container */
.family-tree {
    margin-bottom: 40px;
}

/* Generation sections */
.generation {
    margin-bottom: 40px;
    padding: 20px;
    background-color: #fafafa;
    border-radius: 10px;
}

.generation h3 {
    color: #2c5530;
    font-size: 1.5em;
    margin-bottom: 20px;
    text-align: center;
    border-bottom: 2px solid #8fbc8f;
    padding-bottom: 10px;
}

/* Generation members container */
.generation-members {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
}

.generation-members.extended {
    justify-content: flex-start;
}

/* Individual family member cards */
.family-member {
    background-color: white;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    flex: 1;
    min-width: 280px;
    max-width: 350px;
    border-top: 4px solid #8fbc8f;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.family-member:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

/* Primary family members (parents) get special styling */
.family-member.primary {
    border-top-color: #4a7c59;
    background: linear-gradient(135deg, #ffffff 0%, #f8fff8 100%);
}

.family-member h4 {
    color: #2c5530;
    font-size: 1.3em;
    margin-bottom: 10px;
    border-bottom: 1px solid #e0e0e0;
    padding-bottom: 5px;
}

.family-member .relationship {
    color: #4a7c59;
    font-weight: bold;
    font-size: 1.1em;
    margin-bottom: 8px;
}

.family-member .details {
    color: #666;
    font-size: 0.9em;
    margin-bottom: 10px;
    font-style: italic;
}

.family-member .description {
    color: #333;
    font-size: 1em;
    line-height: 1.4;
}

/* Family statistics section */
.family-stats {
    background-color: #f8fff8;
    padding: 30px;
    border-radius: 15px;
    margin-bottom: 30px;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.stat-card {
    background-color: white;
    padding: 25px;
    border-radius: 10px;
    text-align: center;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    border-top: 3px solid #4a7c59;
}

.stat-number {
    display: block;
    font-size: 2.5em;
    font-weight: bold;
    color: #2c5530;
    margin-bottom: 5px;
}

.stat-label {
    display: block;
    color: #4a7c59;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 0.9em;
    letter-spacing: 1px;
}

/* Future features section */
.future-features {
    background-color: #fff8f0;
    border: 2px solid #d2691e;
    border-radius: 10px;
    padding: 25px;
    margin-bottom: 30px;
}

.future-features h2 {
    color: #d2691e;
    border-bottom-color: #d2691e;
}

.future-features ul {
    list-style: none;
    padding-left: 0;
}

.future-features li {
    padding: 8px 0;
    font-size: 1.1em;
    color: #333;
}

.future-features li::before {
    content: "";
    margin-right: 10px;
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
    .generation-members {
        flex-direction: column;
        align-items: center;
    }
    
    .family-member {
        max-width: 100%;
        min-width: auto;
    }
    
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 480px) {
    .stats-grid {
        grid-template-columns: 1fr;
    }
    
    .stat-number {
        font-size: 2em;
    }
}
```

### Step 4: Test Your Family Tree Page
1. Save both your `family-tree.html` and `style.css` files
2. Open your `index.html` file in your web browser
3. Click on "Family Tree" in the navigation menu
4. You should see your beautiful family tree page!

### Step 5: Verify All Navigation Links Work
Test that you can navigate between all your pages:
- Home → Family Tree ✓
- About → Family Tree ✓
- Contact → Family Tree ✓
- Gallery → Family Tree ✓
- Family Tree → All other pages ✓

## Expected Outcome
Your family tree page should display an organized, card-based layout showing family relationships across generations with professional styling and responsive design.

## Key Takeaways/Summary for this Version
You've created a comprehensive family tree structure with advanced CSS layouts and visual design skills.

**Ready for interactivity?** In version 0.07, we'll add JavaScript functionality to let users add and view family members dynamically! 