# Version 0.01: Homepage - Text, Image, and Navigation Placeholders

## Objective
By the end of this version, you will have created the basic structure for your homepage using HTML, including a welcome message, a placeholder for a family photo, and links for navigation. This is your very first step into web development!

## Prerequisites
- **None!** This is where we start our journey.
- You'll need a text editor (like Notepad on Windows, TextEdit on Mac, or a code editor like VS Code)
- A web browser (Chrome, Firefox, Safari, or Edge)

## New Concepts Introduced in THIS Version
- **HTML Document Structure:** `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`
- **HTML Tags:** `<title>`, `<header>`, `<h1>`, `<p>`, `<img>`, `<nav>`, `<ul>`, `<li>`, `<a>`
- **HTML Attributes:** `src`, `alt`, `href`
- **File Organization:** Creating your first HTML file

## Step-by-Step Instructions

### Step 1: Create Your Project Folder
1. On your computer, create a new folder called `my-family-website`
2. This folder will contain all your website files

### Step 2: Create Your First HTML File
1. Inside your `my-family-website` folder, create a new file called `index.html`
2. Open this file in your text editor

**Why `index.html`?** This is a special name - web browsers automatically look for a file called `index.html` when someone visits your website.

### Step 3: Add the Basic HTML Structure
Type the following code into your `index.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Our Family Website</title>
</head>
<body>
    
</body>
</html>
```

**What does this code do?**
- `<!DOCTYPE html>` tells the browser this is an HTML5 document
- `<html lang="en">` starts the HTML document and sets the language to English
- `<head>` contains information about the page that doesn't show on the webpage itself
- `<title>` sets the text that appears in the browser tab
- `<body>` is where all the visible content of your webpage goes

### Step 4: Add a Header with Your Family Name
Inside the `<body>` tags, add this code:

```html
<header>
    <h1>Welcome to the Johnson Family Website</h1>
    <p>Sharing our memories, stories, and love with family and friends.</p>
</header>
```

**Replace "Johnson" with your actual family name!**

**What does this code do?**
- `<header>` creates a header section for your page
- `<h1>` creates the largest heading - perfect for your main title
- `<p>` creates a paragraph of text

### Step 5: Add a Placeholder for Your Family Photo
Below the header, add this code:

```html
<section>
    <h2>Our Family</h2>
    <img src="family-photo.jpg" alt="Our beautiful family photo" width="400">
    <p>This is where we'll showcase our favorite family photo!</p>
</section>
```

**What does this code do?**
- `<section>` groups related content together
- `<h2>` creates a smaller heading than `<h1>`
- `<img>` displays an image (even if the file doesn't exist yet, it will show a placeholder)
- `src="family-photo.jpg"` tells the browser where to find the image
- `alt` describes the image for people who can't see it
- `width="400"` sets the image width to 400 pixels

**Don't worry!** The image won't show properly yet because we haven't added the actual photo file. We'll fix this in a later version.

### Step 6: Create Navigation Links
Below the family photo section, add this navigation:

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

**What does this code do?**
- `<nav>` indicates this section is for navigation
- `<ul>` creates an unordered (bulleted) list
- `<li>` creates each list item
- `<a href="">` creates clickable links
- The `href` attribute tells the browser where to go when clicked

**Note:** These links won't work yet because we haven't created the other pages. That's perfectly normal!

### Step 7: Add a Footer
Finally, add this footer at the bottom:

```html
<footer>
    <p>&copy; 2024 The Johnson Family. Made with love and HTML!</p>
</footer>
```

**Remember to replace "Johnson" with your family name!**

**What does this code do?**
- `<footer>` creates a footer section
- `&copy;` creates the copyright symbol (©)

### Step 8: Save and View Your Webpage
1. Save your `index.html` file
2. Find the file on your computer and double-click it
3. It should open in your web browser!

## Your Complete Code
Here's what your complete `index.html` file should look like:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Our Family Website</title>
</head>
<body>
    <header>
        <h1>Welcome to the Johnson Family Website</h1>
        <p>Sharing our memories, stories, and love with family and friends.</p>
    </header>
    
    <section>
        <h2>Our Family</h2>
        <img src="family-photo.jpg" alt="Our beautiful family photo" width="400">
        <p>This is where we'll showcase our favorite family photo!</p>
    </section>
    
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
    
    <footer>
        <p>&copy; 2024 The Johnson Family. Made with love and HTML!</p>
    </footer>
</body>
</html>
```

## Expected Outcome
Your homepage should now display:
- A large heading with your family name
- A subtitle explaining your website's purpose
- A section for your family photo (with a broken image placeholder for now)
- A list of navigation links (they won't work yet, but they're there!)
- A footer with your family name and the current year

The webpage will look very plain right now - that's completely normal! We haven't added any styling yet. It should have:
- Black text on a white background
- Times New Roman font (the browser default)
- Bulleted navigation links
- A broken image icon where your family photo will go

## Key Takeaways/Summary for this Version
🎉 **Congratulations!** You've just created your first webpage! Here's what you accomplished:

- **HTML Structure:** You learned the basic structure every HTML page needs
- **Semantic HTML:** You used meaningful tags like `<header>`, `<nav>`, and `<footer>`
- **Content Organization:** You organized your content into logical sections
- **Navigation Planning:** You created placeholder links for all your future pages
- **File Management:** You learned the importance of proper file naming

## Common Pitfalls/Troubleshooting Tips
- **Image not showing:** This is expected! We haven't added the actual image file yet
- **Links not working:** This is also expected! We'll create these pages in the next versions
- **Page looks plain:** Don't worry! We'll add beautiful styling with CSS soon
- **Forgot to save:** Always save your file before refreshing the browser
- **Wrong file extension:** Make sure your file ends with `.html`, not `.txt`
- **Browser not updating:** Try refreshing the page (F5 or Ctrl+R) after making changes

**Ready for the next step?** In version 0.02, we'll create the About and Contact pages to make those navigation links work! 