# Version 0.02: About Page & Contact Page - Simple Content and mailto: Link

## Objective
By the end of this version, you will have created two new pages for your family website: an About page that tells your family's story and a Contact page with a working email link. You'll also learn how to link pages together properly!

## Prerequisites
- **Completed v0.01:** You should have a working `index.html` file with your homepage
- **Check:** Your homepage should display your family name, navigation links, and a broken image placeholder
- **Files needed:** Make sure you still have your `my-family-website` folder with `index.html` inside

## New Concepts Introduced in THIS Version
- **Multi-page websites:** Creating additional HTML pages
- **Page linking:** Making navigation links work between pages
- **mailto: links:** Creating clickable email addresses
- **Content structure:** Organizing longer text content
- **Consistent navigation:** Keeping the same menu across all pages

## Step-by-Step Instructions

### Step 1: Create the About Page
1. In your `my-family-website` folder, create a new file called `about.html`
2. Open this file in your text editor

### Step 2: Build the About Page Structure
Type the following code into your `about.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Our Family - Johnson Family Website</title>
</head>
<body>
    
</body>
</html>
```

**What's different?** Notice the title is specific to this page - this helps visitors know which page they're on!

### Step 3: Add Navigation to the About Page
Inside the `<body>` tags, add the same navigation we used on the homepage:

```html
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
```

**Why put navigation first?** This makes it easy for visitors to navigate away from this page to any other page.

### Step 4: Add the About Page Content
Below the navigation, add this content (customize it for your family!):

```html
<header>
    <h1>About the Johnson Family</h1>
</header>

<main>
    <section>
        <h2>Our Story</h2>
        <p>
            The Johnson family has been creating memories together since 1995 when Sarah and Michael 
            first met at college. What started as a friendship over shared study sessions grew into 
            a beautiful love story.
        </p>
        <p>
            We got married in 1998 in a small ceremony surrounded by our closest family and friends. 
            Since then, our family has grown to include our wonderful children and amazing extended family.
        </p>
    </section>

    <section>
        <h2>Our Family Members</h2>
        <ul>
            <li><strong>Michael Johnson</strong> - Dad, engineer, and weekend barbecue master</li>
            <li><strong>Sarah Johnson</strong> - Mom, teacher, and family photographer</li>
            <li><strong>Emma Johnson</strong> - Daughter, age 16, loves soccer and art</li>
            <li><strong>Jake Johnson</strong> - Son, age 14, future video game designer</li>
        </ul>
    </section>

    <section>
        <h2>What We Love</h2>
        <p>
            As a family, we love spending time outdoors, whether it's camping in the mountains, 
            playing at the beach, or just having a picnic in our backyard. We also enjoy 
            game nights, cooking together, and sharing stories about our day.
        </p>
        <p>
            This website is our way of staying connected with family and friends who live 
            far away, and preserving our precious memories for years to come.
        </p>
    </section>
</main>

<footer>
    <p>&copy; 2024 The Johnson Family. Made with love and HTML!</p>
</footer>
```

**Customize this content!** Replace the Johnson family details with your own family's information, names, ages, and interests.

**What do these new tags do?**
- `<main>` indicates the main content area of the page
- `<strong>` makes text bold to emphasize important information
- Multiple `<section>` tags organize content into logical groups

### Step 5: Create the Contact Page
1. In your `my-family-website` folder, create a new file called `contact.html`
2. Open this file in your text editor

### Step 6: Build the Contact Page Structure
Type the following code into your `contact.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Us - Johnson Family Website</title>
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
        <h1>Contact the Johnson Family</h1>
    </header>
    
    <main>
        <section>
            <h2>Get in Touch</h2>
            <p>
                We'd love to hear from you! Whether you're a family member, old friend, 
                or someone who stumbled across our website, feel free to reach out.
            </p>
        </section>
        
        <section>
            <h2>Email Us</h2>
            <p>
                <strong>Family Email:</strong> 
                <a href="mailto:johnson.family@email.com">johnson.family@email.com</a>
            </p>
            <p>
                <strong>Sarah (Mom):</strong> 
                <a href="mailto:sarah.johnson@email.com">sarah.johnson@email.com</a>
            </p>
            <p>
                <strong>Michael (Dad):</strong> 
                <a href="mailto:michael.johnson@email.com">michael.johnson@email.com</a>
            </p>
        </section>
        
        <section>
            <h2>Connect with Us</h2>
            <p>
                Follow our family adventures and stay updated with our latest news. 
                We post photos and updates regularly!
            </p>
            <ul>
                <li>Check back here for family updates</li>
                <li>Send us photos from family gatherings</li>
                <li>Share your own family news with us</li>
            </ul>
        </section>
        
        <section>
            <h2>Visit Us</h2>
            <p>
                We live in Springfield and always welcome family and friends. 
                Just give us a heads up so we can put the kettle on!
            </p>
            <p><strong>General Location:</strong> Springfield (exact address shared privately)</p>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 The Johnson Family. Made with love and HTML!</p>
    </footer>
</body>
</html>
```

**Replace the email addresses!** Use your real family email addresses, or create new ones specifically for your family website.

**What does `mailto:` do?**
- `<a href="mailto:email@example.com">` creates a link that opens the visitor's email program
- When clicked, it automatically starts a new email to that address
- This makes it super easy for people to contact you!

### Step 7: Test Your Navigation Links
1. Save both your `about.html` and `contact.html` files
2. Open your `index.html` file in your web browser
3. Click on the "About Our Family" link - it should take you to your new about page!
4. Click on the "Contact Us" link - it should take you to your new contact page!
5. From either new page, click "Home" to return to your homepage

**If the links don't work:** Make sure all three files (`index.html`, `about.html`, `contact.html`) are in the same folder.

### Step 8: Test Your Email Links
1. On your contact page, try clicking one of the email links
2. Your computer's default email program should open (like Outlook, Mail, or Gmail)
3. You should see a new email draft addressed to the email you clicked

**If email doesn't open:** That's okay! Not everyone has an email program set up. The important thing is that the link is properly formatted.

## Expected Outcome
After completing this version, you should have:

### Three working pages:
1. **Homepage (index.html)** - Your original homepage with navigation
2. **About page (about.html)** - Information about your family
3. **Contact page (contact.html)** - Ways to get in touch

### Working navigation:
- All navigation links should work between the three pages
- Each page should have the same navigation menu
- Clicking "Home", "About Our Family", or "Contact Us" should take you to the correct page

### Working email links:
- Email addresses on the contact page should be clickable
- Clicking them should open your email program

## Key Takeaways/Summary for this Version
🎉 **Amazing progress!** You now have a multi-page website! Here's what you accomplished:

- **Multi-page navigation:** You learned how to link pages together
- **Consistent structure:** You kept the same navigation on every page
- **Content organization:** You structured longer content with sections and headings
- **Interactive elements:** You created clickable email links
- **User experience:** You made it easy for visitors to move around your site

## Common Pitfalls/Troubleshooting Tips
- **Links not working:** Check that all files are in the same folder and have the correct names
- **Wrong page loads:** Make sure your `href` values exactly match your file names
- **Email links don't work:** This is often normal - not everyone has email programs configured
- **Missing navigation:** Copy the exact same `<nav>` section to each page
- **Typos in file names:** Double-check that your files are named exactly `about.html` and `contact.html`
- **Case sensitivity:** On some systems, `About.html` and `about.html` are different files

**Ready for styling?** In version 0.03, we'll make your website look beautiful with CSS colors, fonts, and layout! 