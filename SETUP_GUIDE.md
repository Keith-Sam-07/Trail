# House of Abyrsa - Quick Setup Guide

## Getting Started in 5 Minutes

### Step 1: Open the Website
1. Navigate to the project folder: `s:\Web Dev\Shopify\house-of-abyrsa-ecommerce\`
2. Double-click `index.html` or open it in your preferred browser
3. You now have a fully functional luxury e-commerce website!

### Step 2: Customize Brand Information

**In `index.html`:**

Find and update:
```html
<!-- Navigation Logo -->
<span class="logo-text">House of Abyrsa</span>

<!-- Hero Section -->
<h1 class="hero-title">House of Abyrsa</h1>
<p class="hero-tagline">The Legacy You Carry</p>

<!-- Contact Section -->
<p>Email: <a href="mailto:hello@houseofabyrsa.com">hello@houseofabyrsa.com</a></p>
<p>Phone: <a href="tel:+1234567890">+1 (234) 567-890</a></p>
<p>Instagram: <a href="#" target="_blank">@houseofabyrsa</a></p>

<!-- Footer -->
<p>&copy; 2025 House of Abyrsa. All rights reserved.</p>
```

### Step 3: Update Colors (Optional)

**In `styles.css`**, modify the `:root` variables:

```css
:root {
    /* Change these to your brand colors */
    --color-primary: #2c3e50;        /* Main navy - change this */
    --color-secondary: #5d6d7b;      /* Muted blue-grey */
    --color-accent: #b8a889;         /* Gold/taupe - change this */
    --color-light: #f5f3f0;          /* Background ivory */
    --color-stone: #d4cec7;          /* Soft grey */
    --color-white: #ffffff;
    --color-text: #3d3d3d;           /* Dark text */
    --color-border: #e5e0da;         /* Border color */
}
```

**Common Color Updates:**
- Change primary navy to a different tone
- Replace accent gold with silver or copper
- Adjust background ivory to pure white or cream

### Step 4: Add Product Images

**Option A: Using Placeholder (Current)**
- The website currently uses placeholder text
- Perfect for starting out or before images are ready

**Option B: Add Real Images**

Replace this in `index.html`:
```html
<div class="product-image placeholder-image">
    <span class="product-placeholder">Meridian Tote</span>
</div>
```

With this:
```html
<img src="path/to/your-image.jpg" alt="Meridian Tote" class="product-image">
```

**Image Specifications:**
- Format: JPG, PNG, or WebP
- Size: 600px × 600px (or any square format)
- Location: Save images in the project folder or a subfolder
- Optimization: Use tools like TinyPNG to compress without losing quality

### Step 5: Update Product Information

**In `index.html`, update each product card:**

```html
<!-- BEFORE -->
<h3 class="product-name">Meridian Tote</h3>
<p class="product-material">Italian leather, hand-stitched</p>
<p class="product-price">$485</p>

<!-- AFTER - Your product -->
<h3 class="product-name">Your Bag Name</h3>
<p class="product-material">Your material description</p>
<p class="product-price">$XXX</p>
```

---

## File Organization

```
house-of-abyrsa-ecommerce/
├── index.html              # Main website file - edit brand info here
├── styles.css              # Website styling - customize colors here
├── script.js               # JavaScript interactions (usually no changes needed)
├── DESIGN_SYSTEM.md        # Design guidelines and brand standards
├── README.md               # Project documentation
├── SETUP_GUIDE.md          # This file
├── images/                 (Create this folder)
│   ├── meridian-tote.jpg
│   ├── solstice-crossbody.jpg
│   └── ... (other product images)
└── package.json            # Project metadata
```

---

## Customization Examples

### Example 1: Change the Tagline

**Find:**
```html
<p class="hero-tagline">The Legacy You Carry</p>
```

**Change to:**
```html
<p class="hero-tagline">Handcrafted for Life</p>
```

### Example 2: Update Product Prices

**Find:**
```html
<p class="product-price">$485</p>
```

**Change to:**
```html
<p class="product-price">$550</p>
```

### Example 3: Change Primary Brand Color

**Find in `styles.css`:**
```css
--color-primary: #2c3e50;
```

**Change to (example - burgundy):**
```css
--color-primary: #5a1a1a;
```

### Example 4: Modify About Section Text

**Find in `index.html`:**
```html
<p class="about-text">
    House of Abyrsa represents a philosophy of slow fashion...
</p>
```

**Replace with your text:**
```html
<p class="about-text">
    Your custom brand story and values here...
</p>
```

---

## Adding More Products

### Step 1: Duplicate a Product Card

Copy this entire section:
```html
<div class="product-card">
    <div class="product-image-wrapper">
        <img src="product-1.jpg" alt="Meridian Tote" class="product-image">
        <div class="product-overlay">
            <button class="view-btn">View Details</button>
        </div>
    </div>
    <div class="product-info">
        <h3 class="product-name">Meridian Tote</h3>
        <p class="product-material">Italian leather, hand-stitched</p>
        <p class="product-price">$485</p>
    </div>
</div>
```

### Step 2: Paste Below the Last Product

Within the `.products-grid` div, paste the copied section.

### Step 3: Update the New Card

```html
<div class="product-card">
    <div class="product-image-wrapper">
        <img src="your-new-product.jpg" alt="Your Product Name" class="product-image">
        <div class="product-overlay">
            <button class="view-btn">View Details</button>
        </div>
    </div>
    <div class="product-info">
        <h3 class="product-name">Your Product Name</h3>
        <p class="product-material">Your material details</p>
        <p class="product-price">$XXX</p>
    </div>
</div>
```

---

## Testing Your Website

### Desktop Testing
1. Open `index.html` in your browser
2. Scroll through all sections
3. Hover over product cards
4. Click on product "View Details" buttons
5. Test the contact form
6. Click navigation links

### Mobile Testing
1. Right-click → "Inspect" → Toggle device toolbar
2. Test at 768px (tablet) and 375px (mobile)
3. Verify navigation is accessible
4. Check product grid responsiveness
5. Test form inputs

### Links to Test
- Navigation menu links (Home, About, Collections, Contact)
- Email link (mailto: works)
- Phone link (tel: works)
- Instagram link
- Footer links

---

## Deploying Your Website

### Option 1: Netlify (Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop your project folder
3. Site goes live instantly!

### Option 2: GitHub Pages (Free)
1. Create a GitHub account
2. Create a new repository
3. Upload your files
4. Enable GitHub Pages in settings
5. Visit your site at `yourusername.github.io/house-of-abyrsa`

### Option 3: Traditional Hosting
1. Contact your hosting provider
2. Upload files via FTP
3. Set `index.html` as the default file
4. Visit your domain

---

## Troubleshooting

### Images Not Showing
- Check the image file path
- Ensure image file exists in the folder
- Use relative paths: `images/product.jpg`
- Check file name spelling (case-sensitive)

### Styles Not Applied
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check CSS file path in HTML
- Ensure styles.css is in same folder as index.html

### JavaScript Not Working
- Check browser console for errors (F12)
- Ensure script.js file exists
- Check script file path in HTML
- JavaScript might be blocked by browser security

### Mobile Layout Broken
- Ensure viewport meta tag is in `<head>`:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ```
- Check responsive breakpoints in CSS
- Test in different browsers

---

## Advanced Customization

### Change Font Family
**In `styles.css`:**
```css
:root {
    --font-serif: 'Playfair Display', serif;  /* Change serif font */
    --font-sans: 'Open Sans', sans-serif;     /* Change sans-serif */
}
```

### Add Animations to New Elements
Use existing animation classes:
```html
<div class="fade-in-up">Content here</div>
```

### Modify Animation Speed
In `styles.css`:
```css
:root {
    --transition-fast: 0.15s ease-out;   /* Faster */
    --transition-normal: 0.35s ease-out;  /* Normal */
    --transition-slow: 0.5s ease-out;     /* Slower */
}
```

### Change Product Grid Columns
In `styles.css`:
```css
.products-grid {
    grid-template-columns: repeat(2, 1fr);  /* 2 columns instead of 3 */
    gap: var(--spacing-xl);
}
```

---

## Performance Tips

1. **Optimize Images**
   - Use JPG for photos
   - Use PNG for graphics with transparency
   - Compress with TinyPNG or ImageOptim

2. **Minimize Files**
   - Keep CSS and JavaScript minimal
   - Remove unused styles
   - Defer JavaScript loading if needed

3. **Caching**
   - Configure server caching
   - Use browser cache headers
   - Consider CDN for images

4. **Monitoring**
   - Use Google PageSpeed Insights
   - Check with Lighthouse (Chrome DevTools)
   - Monitor loading times

---

## SEO Basics

1. **Add Meta Description**
```html
<meta name="description" content="Handmade luxury bags by House of Abyrsa. Timeless, artisanal craftsmanship.">
```

2. **Optimize Images**
```html
<img src="bag.jpg" alt="Descriptive product name">
```

3. **Use Proper Headings**
- One H1 per page (your main title)
- H2 for sections
- H3 for subsections

4. **Mobile Friendly**
- Responsive design ✓ (Already done!)
- Touch-friendly buttons ✓ (Already done!)
- Fast loading ✓ (Optimize images)

---

## Next Steps

1. **Add your product images**
2. **Update contact information**
3. **Customize colors to match your brand**
4. **Review the DESIGN_SYSTEM.md for detailed brand guidelines**
5. **Test on mobile devices**
6. **Deploy to hosting**
7. **Set up domain name**
8. **Add Google Analytics**
9. **Promote on social media**
10. **Update regularly with new products**

---

## Support Resources

- [CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [HTML Reference](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

---

**Happy creating! Your luxury e-commerce website is ready to showcase beautiful handmade bags.** 🦚✨
