# House of Abyrsa - CSS Customization Cheat Sheet

Quick reference for customizing your website's look and feel.

---

## 🎨 COLOR CUSTOMIZATION

### Change Primary Color (Navy)
**File:** `styles.css`
**Find:**
```css
--color-primary: #2c3e50;
```
**Popular alternatives:**
```css
--color-primary: #1a1a1a;      /* Black */
--color-primary: #2d5016;      /* Deep green */
--color-primary: #4a1a1a;      /* Deep burgundy */
--color-primary: #1a3a4a;      /* Deep teal */
--color-primary: #3a2a4a;      /* Deep purple */
```

### Change Accent Color (Gold)
**Find:**
```css
--color-accent: #b8a889;
```
**Popular alternatives:**
```css
--color-accent: #d4af37;       /* Bright gold */
--color-accent: #c0a080;       /* Copper */
--color-accent: #a8a8a8;       /* Silver */
--color-accent: #8b7355;       /* Bronze */
--color-accent: #b91c1c;       /* Red */
```

### Change Background Color
**Find:**
```css
--color-light: #f5f3f0;
```
**Popular alternatives:**
```css
--color-light: #ffffff;        /* Pure white */
--color-light: #fafaf8;        /* Off-white */
--color-light: #f0ebe5;        /* Warmer ivory */
--color-light: #f5f1ed;        /* Cooler ivory */
```

### Complete Color Scheme Generator

**Option 1: Warm Earthy (Default)**
```css
--color-primary: #2c3e50;
--color-accent: #b8a889;
--color-light: #f5f3f0;
--color-stone: #d4cec7;
```

**Option 2: Cool Modern**
```css
--color-primary: #1a3a4a;
--color-accent: #5a9fa5;
--color-light: #f0f4f8;
--color-stone: #c5d5e0;
```

**Option 3: Luxury Dark**
```css
--color-primary: #1a1a1a;
--color-accent: #d4af37;
--color-light: #f5f5f5;
--color-stone: #e0e0e0;
```

**Option 4: Minimalist**
```css
--color-primary: #333333;
--color-accent: #999999;
--color-light: #ffffff;
--color-stone: #cccccc;
```

---

## 🔤 TYPOGRAPHY CUSTOMIZATION

### Change Heading Font
**Find:**
```css
--font-serif: 'Georgia', 'Garamond', serif;
```

**Popular alternatives:**
```css
--font-serif: 'Playfair Display', serif;  /* Elegant, modern */
--font-serif: 'Cormorant', serif;         /* High-contrast */
--font-serif: 'Lora', serif;              /* Warm, readable */
--font-serif: 'Bodoni MT', serif;         /* Classic, refined */
--font-serif: 'EB Garamond', serif;       /* Sophisticated */
```

### Change Body Font
**Find:**
```css
--font-sans: 'Segoe UI', 'Trebuchet MS', sans-serif;
```

**Popular alternatives:**
```css
--font-sans: 'Open Sans', sans-serif;     /* Clean, popular */
--font-sans: 'Raleway', sans-serif;       /* Modern, elegant */
--font-sans: 'Inter', sans-serif;         /* Professional */
--font-sans: 'Poppins', sans-serif;       /* Friendly, modern */
--font-sans: 'Montserrat', sans-serif;    /* Bold, confident */
```

### Change Font Sizes

**Hero Title**
```css
.hero-title {
    font-size: 3.5rem;  /* Change this */
}
```
- Larger: `4rem` or `5rem`
- Smaller: `2.5rem` or `3rem`

**Section Titles**
```css
h2 {
    font-size: 2.5rem;  /* Change this */
}
```

**Body Text**
```css
p {
    font-size: 1rem;    /* Change this */
}
```

### Change Letter Spacing (Elegance)

```css
h1, h2, h3 {
    letter-spacing: 1px;  /* Tighter: 0.5px, Wider: 2px */
}

p {
    letter-spacing: 0.3px;  /* Tighter: 0px, Wider: 1px */
}
```

---

## 📏 SPACING CUSTOMIZATION

### Change Overall Spacing Scale

**Find:**
```css
--spacing-xs: 0.5rem;
--spacing-sm: 1rem;
--spacing-md: 1.5rem;
--spacing-lg: 2rem;
--spacing-xl: 3rem;
--spacing-xxl: 4rem;
```

**Make everything more spacious:**
```css
--spacing-xs: 0.75rem;
--spacing-sm: 1.25rem;
--spacing-md: 2rem;
--spacing-lg: 2.5rem;
--spacing-xl: 3.5rem;
--spacing-xxl: 5rem;
```

**Make everything more compact:**
```css
--spacing-xs: 0.25rem;
--spacing-sm: 0.75rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
--spacing-xxl: 3rem;
```

### Adjust Product Grid Gap

**Find:**
```css
.products-grid {
    gap: var(--spacing-xl);
}
```

**Tighter spacing:**
```css
gap: var(--spacing-lg);  /* Reduce space between products */
```

**More breathing room:**
```css
gap: 3.5rem;  /* Custom larger gap */
```

### Adjust Section Padding

**Find:**
```css
.about, .collections, .philosophy, .contact {
    padding: var(--spacing-xxl) var(--spacing-lg);
}
```

**More compact:**
```css
padding: var(--spacing-xl) var(--spacing-md);
```

**More spacious:**
```css
padding: 5rem var(--spacing-xl);
```

---

## 🎬 ANIMATION CUSTOMIZATION

### Change Animation Speed

**Find:**
```css
--transition-fast: 0.2s ease-out;
--transition-normal: 0.4s ease-out;
--transition-slow: 0.6s ease-out;
```

**Faster animations (snappier):**
```css
--transition-fast: 0.1s ease-out;
--transition-normal: 0.25s ease-out;
--transition-slow: 0.4s ease-out;
```

**Slower animations (more elegant):**
```css
--transition-fast: 0.3s ease-out;
--transition-normal: 0.6s ease-out;
--transition-slow: 1s ease-out;
```

### Disable All Animations
```css
* {
    animation-duration: 0s !important;
    transition-duration: 0s !important;
}
```

### Change Animation Easing

**From:**
```css
--transition-normal: 0.4s ease-out;
```

**To different easing:**
```css
--transition-normal: 0.4s ease;         /* Smooth both ways */
--transition-normal: 0.4s ease-in-out;  /* Smooth both ends */
--transition-normal: 0.4s linear;       /* Constant speed */
--transition-normal: 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);  /* Bouncy */
```

---

## 🔘 BUTTON & FORM CUSTOMIZATION

### Change Button Colors

**Find:**
```css
.submit-btn {
    background-color: var(--color-primary);
}

.submit-btn:hover {
    background-color: var(--color-accent);
}
```

**Change to:**
```css
.submit-btn {
    background-color: #your-color;
}

.submit-btn:hover {
    background-color: #your-hover-color;
}
```

### Change Button Size

**Find:**
```css
.submit-btn {
    padding: var(--spacing-md) var(--spacing-lg);
}
```

**Larger buttons:**
```css
padding: var(--spacing-lg) var(--spacing-xl);
```

**Smaller buttons:**
```css
padding: var(--spacing-sm) var(--spacing-md);
```

### Change Form Input Styling

**Find:**
```css
.contact-form input,
.contact-form textarea {
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
}
```

**Add background color:**
```css
background-color: #f9f9f9;  /* Light background */
```

**Change border:**
```css
border: 2px solid var(--color-primary);  /* Thicker border */
border-radius: var(--radius-lg);  /* Rounder corners */
```

---

## 📦 CARD & CONTAINER CUSTOMIZATION

### Change Product Card Border Radius

**Find:**
```css
.product-card {
    border-radius: var(--radius-lg);
}
```

**Sharper corners:**
```css
border-radius: 4px;
```

**Rounder corners:**
```css
border-radius: 20px;
```

**Fully rounded:**
```css
border-radius: 50%;
```

### Change Card Shadows

**Find:**
```css
.product-card {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
```

**Softer shadow:**
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
```

**Stronger shadow:**
```css
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
```

**No shadow (flat design):**
```css
box-shadow: none;
```

### Change Card Hover Effect

**Find:**
```css
.product-card:hover {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
    transform: translateY(-8px);
}
```

**Subtle hover:**
```css
box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
transform: translateY(-2px);
```

**Dramatic hover:**
```css
box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
transform: translateY(-12px);
```

---

## 📱 RESPONSIVE DESIGN CUSTOMIZATION

### Change Tablet Breakpoint

**Current (768px):**
```css
@media (max-width: 768px) {
    /* Tablet styles */
}
```

**Change to 800px:**
```css
@media (max-width: 800px) {
    /* Tablet styles */
}
```

### Change Product Grid Columns

**Desktop (3 columns):**
```css
.products-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}
```

**Change to 4 columns:**
```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```

**Change to 2 columns:**
```css
grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
```

---

## 🎯 QUICK CUSTOMIZATION RECIPES

### Recipe 1: Dark Luxury Theme
```css
:root {
    --color-primary: #1a1a1a;
    --color-accent: #d4af37;
    --color-light: #f5f5f5;
    --color-text: #333333;
}
```

### Recipe 2: Minimalist White
```css
:root {
    --color-primary: #333333;
    --color-accent: #999999;
    --color-light: #ffffff;
    --color-stone: #eeeeee;
}
```

### Recipe 3: Earthy Warm
```css
:root {
    --color-primary: #5a4a3a;
    --color-accent: #c9a876;
    --color-light: #f5f1ed;
    --color-stone: #d9cfc5;
}
```

### Recipe 4: Modern Blue
```css
:root {
    --color-primary: #0f3557;
    --color-accent: #00a8e8;
    --color-light: #f0f7ff;
    --color-stone: #d0e8f2;
}
```

### Recipe 5: Feminine Blush
```css
:root {
    --color-primary: #5a2d5a;
    --color-accent: #d4a5a5;
    --color-light: #faf5f5;
    --color-stone: #e5d5d5;
}
```

---

## 🔧 ADVANCED CUSTOMIZATIONS

### Hide Section
```css
.philosophy {
    display: none;
}
```

### Make Navigation Transparent
```css
.navbar {
    background-color: rgba(245, 243, 240, 0);
    backdrop-filter: none;
}
```

### Increase Hero Height
```css
.hero {
    min-height: 120vh;  /* Was 100vh */
}
```

### Change Product Image Aspect Ratio
```css
.product-image-wrapper {
    height: 400px;  /* Was 300px */
}
```

### Make Text All Caps
```css
h1, h2, h3 {
    text-transform: uppercase;
}
```

### Add Background Pattern
```css
body {
    background-image: 
        repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(0, 0, 0, 0.01) 10px,
            rgba(0, 0, 0, 0.01) 20px
        );
}
```

---

## 📝 TESTING YOUR CHANGES

After editing CSS:

1. **Save the file** - Ctrl+S
2. **Hard refresh browser** - Ctrl+Shift+R
3. **Clear cache** if changes don't appear - Ctrl+Shift+Delete
4. **Test on mobile** - F12 → Device Toolbar (Ctrl+Shift+M)
5. **Check all sections** - Scroll through entire page

---

## 🆘 COMMON CSS MISTAKES

| Mistake | Fix |
|---------|-----|
| Forgot `:root` | Add `:root` before variables |
| Missing semicolon | Add `;` at end of property |
| Typo in color | Use hex values or named colors |
| Change not showing | Hard refresh (Ctrl+Shift+R) |
| Text too small | Increase `font-size` value |
| Layout broken | Check responsive breakpoints |

---

## 💡 PRO TIPS

1. **Test in incognito mode** - Clears cache automatically
2. **Use Color Picker** - Chrome DevTools has a color picker
3. **Try browser extensions** - ColorPick Eyedropper, WhatFont
4. **Start small** - Change one thing at a time
5. **Keep backups** - Save original styles.css before major changes
6. **Comment your changes** - Add notes in CSS for future reference

---

## 🎓 Learn More

- [MDN CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [CSS Tricks](https://css-tricks.com/)
- [Color Palette Generator](https://coolors.co/)
- [Google Fonts](https://fonts.google.com/)

---

**Happy customizing! Make it your own! 🎨**
