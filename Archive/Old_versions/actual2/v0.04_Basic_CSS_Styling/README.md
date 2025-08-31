# Version 0.03: Basic CSS Styling - Colors, Fonts, and Layout

## Objective
By the end of this version, you will transform your plain black-and-white website into a beautiful, styled family website using CSS. You'll learn how to add colors, change fonts, create spacing, and make your website look professional and welcoming!

## Prerequisites
- **Completed v0.02:** You should have three working HTML pages: `index.html`, `about.html`, and `contact.html`
- **Check:** Your navigation links should work between all three pages
- **Files needed:** All three HTML files should be in your `my-family-website` folder

## New Concepts Introduced in THIS Version
- **CSS (Cascading Style Sheets):** The language that makes websites look beautiful
- **CSS File:** Creating a separate file for all your styling
- **Linking CSS:** Connecting your CSS file to your HTML pages
- **CSS Selectors:** Targeting specific HTML elements to style
- **CSS Properties:** `color`, `background-color`, `font-family`, `font-size`, `margin`, `padding`, `text-align`
- **CSS Box Model:** Understanding spacing around elements

## Step-by-Step Instructions

### Step 1: Create Your CSS File
1. In your `my-family-website` folder, create a new file called `style.css`
2. Open this file in your text editor

**Why a separate CSS file?** This keeps your styling separate from your content, making both easier to manage and update.

### Step 2: Add Basic Styling to Your CSS File
Type the following code into your `style.css` file:

```css
/* Basic reset and page setup */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* Body styling - affects the entire page */
body {
    font-family: 'Georgia', 'Times New Roman', serif;
    line-height: 1.6;
    color: #333;
    background-color: #faf8f5;
    margin: 0;
    padding: 20px;
}

/* Main heading styling */
h1 {
    color: #2c5530;
    font-size: 2.5em;
    margin-bottom: 10px;
    text-align: center;
}

/* Secondary headings */
h2 {
    color: #4a7c59;
    font-size: 1.8em;
    margin-top: 30px;
    margin-bottom: 15px;
    border-bottom: 2px solid #8fbc8f;
    padding-bottom: 5px;
}

/* Paragraph styling */
p {
    margin-bottom: 15px;
    font-size: 1.1em;
}

/* Strong text (bold) styling */
strong {
    color: #2c5530;
}
```

**What does this code do?**
- `*` selects ALL elements and removes default spacing
- `body` sets the font, colors, and background for the entire page
- `h1, h2` style your headings with colors and sizes
- `p` adds spacing between paragraphs
- The colors used are warm, family-friendly greens and creams

### Step 3: Style Your Navigation Menu
Add this code to your `style.css` file (below what you already have):

```css
/* Navigation styling */
nav {
    background-color: #2c5530;
    padding: 20px;
    margin-bottom: 30px;
    border-radius: 10px;
}

nav h2 {
    color: white;
    margin-top: 0;
    margin-bottom: 15px;
    border-bottom: none;
    text-align: center;
}

nav ul {
    list-style: none;
    text-align: center;
}

nav li {
    display: inline-block;
    margin: 0 15px;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: bold;
    font-size: 1.1em;
    padding: 8px 16px;
    border-radius: 5px;
    transition: background-color 0.3s;
}

nav a:hover {
    background-color: #4a7c59;
}
```

**What does this code do?**
- `nav` creates a dark green background for your navigation
- `nav ul` removes the bullet points and centers the menu
- `nav li` makes the menu items appear side-by-side instead of stacked
- `nav a` styles the links with white text and hover effects
- `:hover` changes the color when someone moves their mouse over a link

### Step 4: Style Your Content Sections
Add this code to your `style.css` file:

```css
/* Header styling */
header {
    text-align: center;
    margin-bottom: 40px;
    padding: 30px;
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* Main content area */
main {
    max-width: 800px;
    margin: 0 auto;
    background-color: white;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* Section styling */
section {
    margin-bottom: 30px;
    padding-bottom: 20px;
}

/* List styling */
ul {
    padding-left: 30px;
}

li {
    margin-bottom: 8px;
    font-size: 1.1em;
}

/* Image styling */
img {
    display: block;
    margin: 20px auto;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}
```

**What does this code do?**
- `header` centers your page titles and adds a white background with shadow
- `main` limits the width and centers your content with a nice background
- `section` adds spacing between different parts of your content
- `img` centers images and adds rounded corners with shadows

### Step 5: Style Your Footer
Add this final piece to your `style.css` file:

```css
/* Footer styling */
footer {
    text-align: center;
    margin-top: 40px;
    padding: 20px;
    background-color: #2c5530;
    color: white;
    border-radius: 10px;
}

footer p {
    margin: 0;
    font-size: 1em;
}

/* Email link styling */
a[href^="mailto:"] {
    color: #4a7c59;
    font-weight: bold;
    text-decoration: none;
}

a[href^="mailto:"]:hover {
    color: #2c5530;
    text-decoration: underline;
}
```

**What does this code do?**
- `footer` creates a dark green footer that matches your navigation
- `a[href^="mailto:"]` specifically targets email links with special styling
- The hover effect makes email links more interactive

### Step 6: Link Your CSS to Your HTML Pages
Now you need to connect your beautiful CSS to each of your HTML pages.

**For index.html:**
1. Open your `index.html` file
2. Find the `<head>` section
3. Add this line just before the closing `</head>` tag:

```html
<link rel="stylesheet" href="style.css">
```

Your head section should now look like this:
```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Our Family Website</title>
    <link rel="stylesheet" href="style.css">
</head>
```

**For about.html:**
1. Open your `about.html` file
2. Add the same line in the `<head>` section:

```html
<link rel="stylesheet" href="style.css">
```

**For contact.html:**
1. Open your `contact.html` file
2. Add the same line in the `<head>` section:

```html
<link rel="stylesheet" href="style.css">
```

### Step 7: View Your Beautiful Website!
1. Save all your files (`style.css`, `index.html`, `about.html`, `contact.html`)
2. Open your `index.html` file in your web browser
3. Refresh the page if it was already open

**Amazing transformation!** Your website should now have:
- A warm, cream-colored background
- A dark green navigation menu with white text
- Beautiful fonts (Georgia serif)
- White content areas with subtle shadows
- Green headings with underlines
- Centered layout with proper spacing

### Step 8: Test All Your Pages
1. Navigate to each page using your menu
2. Check that all pages have the same beautiful styling
3. Try hovering over navigation links and email addresses to see the hover effects

## Expected Outcome
Your website should now look completely transformed:

### Visual Changes:
- **Background:** Warm cream color instead of white
- **Navigation:** Dark green menu bar with white text and hover effects
- **Content:** White content boxes with shadows, centered on the page
- **Typography:** Beautiful Georgia font with proper sizing and spacing
- **Colors:** Professional green color scheme throughout
- **Layout:** Organized, centered layout with proper spacing

### Interactive Elements:
- Navigation links change color when you hover over them
- Email links have special styling and hover effects
- Content is easier to read with better spacing and contrast

## Key Takeaways/Summary for this Version
🎉 **Incredible work!** You've transformed your website with CSS! Here's what you accomplished:

- **CSS Fundamentals:** You learned how CSS works and how to create a stylesheet
- **Color Theory:** You applied a cohesive color scheme throughout your site
- **Typography:** You improved readability with better fonts and spacing
- **Layout Design:** You created a centered, organized layout
- **User Experience:** You added hover effects for better interactivity
- **File Organization:** You learned to separate content (HTML) from presentation (CSS)

## Common Pitfalls/Troubleshooting Tips
- **Styles not showing:** Make sure you saved both your CSS file and HTML files
- **Link not working:** Check that `<link rel="stylesheet" href="style.css">` is exactly right
- **File in wrong location:** Make sure `style.css` is in the same folder as your HTML files
- **Typos in CSS:** Even small typos can break styling - double-check your code
- **Browser not updating:** Try refreshing the page (Ctrl+R or F5) or clearing your browser cache
- **Partial styling:** Make sure you added the CSS link to ALL your HTML pages

### Quick Troubleshooting Steps:
1. Check that `style.css` exists in your `my-family-website` folder
2. Verify the CSS link is in the `<head>` section of all HTML pages
3. Make sure there are no typos in your file names
4. Try refreshing your browser or opening in a different browser

**Ready for photos?** In version 0.04, we'll create a beautiful photo gallery page to showcase your family memories! 