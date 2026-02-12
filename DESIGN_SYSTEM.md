# House of Abyrsa - Design System & Brand Guide

## Brand Identity

### Mission
House of Abyrsa creates timeless, handmade luxury bags that embody artisanal excellence, heritage craftsmanship, and sustainable practices. We believe in quiet luxury—where superior quality speaks louder than trends.

### Core Values
1. **Artisanal Craftsmanship** - Each piece is meticulously handcrafted with precision and care
2. **Sustainable Sourcing** - Ethical partnerships with suppliers committed to environmental stewardship
3. **Timeless Design** - Pieces created to endure and be treasured for generations
4. **Heritage Excellence** - A legacy of superior craftsmanship woven into every stitch

### Brand Voice
- Elegant yet approachable
- Confident but never arrogant
- Sophisticated without pretension
- Warm and emotionally resonant
- Premium and refined

---

## Visual Design System

### Color Palette

#### Primary Colors
```
Primary Navy: #2c3e50
RGB: 44, 62, 80
Usage: Main text, headings, primary elements
Emotions: Trust, sophistication, luxury, stability
```

```
Warm Ivory: #f5f3f0
RGB: 245, 243, 240
Usage: Background, spacious layouts
Emotions: Premium, clean, minimalist, calm
```

#### Secondary Colors
```
Muted Blue-Grey: #5d6d7b
RGB: 93, 109, 123
Usage: Secondary text, subtle accents
Emotions: Calm, refined, gentle, contemplative
```

```
Warm Taupe/Gold: #b8a889
RGB: 184, 168, 137
Usage: Accent, highlights, luxury emphasis
Emotions: Heritage, warmth, craftsmanship, timelessness
```

#### Neutral Palette
```
Soft Stone Grey: #d4cec7
RGB: 212, 206, 199
Usage: Borders, subtle backgrounds, texture
Emotions: Artisanal, natural, hand-crafted

White: #ffffff
RGB: 255, 255, 255
Usage: Cards, sections, high contrast

Dark Text: #3d3d3d
RGB: 61, 61, 61
Usage: Body text, readability
```

### Color Usage Guidelines

**Headlines & Titles:** Primary Navy (#2c3e50)
- Conveys authority and sophistication
- Ensures clear visual hierarchy

**Body Text:** Dark Text (#3d3d3d)
- Optimal readability on light backgrounds
- Professional and approachable

**Accents & Highlights:** Warm Taupe (#b8a889)
- Draws attention to important elements
- Reinforces luxury feel

**Backgrounds:** Warm Ivory (#f5f3f0)
- Creates generous white space
- Premium, minimalist aesthetic

**Borders & Subtle Elements:** Soft Stone Grey (#d4cec7)
- Adds texture without overwhelming
- Inspired by fabric and craft

---

## Typography System

### Font Families

#### Headlines (Serif)
**Primary:** Georgia, Garamond, serif
- Elegant and timeless
- Conveys heritage and sophistication
- Used for: H1, H2, H3, section titles

**Example:** 
```
House of Abyrsa
The Legacy You Carry
Crafted with Purpose
```

#### Body Text (Sans-serif)
**Primary:** 'Segoe UI', 'Trebuchet MS', sans-serif
- Clean and modern
- Excellent readability
- Used for: Body copy, descriptions, UI

**Example:**
```
Each bag is meticulously handcrafted by artisans who understand that true luxury lies in authentic craftsmanship...
```

### Font Sizes & Hierarchy

```
H1 (Hero Title): 3.5rem (56px) | Weight: 300 | Letter-spacing: 2px
H2 (Section Title): 2.5rem (40px) | Weight: 400 | Letter-spacing: 1px
H3 (Subsection): 1.3rem (21px) | Weight: 400 | Letter-spacing: 0.5px
H4: 1.2rem (19px) | Weight: 400 | Letter-spacing: 0.5px
Body: 1rem (16px) | Weight: 400 | Letter-spacing: 0.3px
Small: 0.9rem (14px) | Weight: 400 | Letter-spacing: 0.3px
```

### Letter Spacing
- Headlines: 1-2px (creates elegant separation)
- Body: 0.3px (improves readability)
- UI Labels: 0.5px (maintains hierarchy)
- All caps text: 1.5px (adds sophistication)

### Line Height
- Headlines: 1.2 (tight, elegant)
- Body: 1.6-1.8 (readable, spacious)

---

## Design Components

### Product Cards

**Structure:**
- 300px height for image area
- Soft shadow (0 4px 12px rgba(0,0,0,0.08))
- 12px border radius
- Smooth elevation on hover (elevate 8px, shadow 0 12px 32px)

**Content:**
- Product image with subtle zoom on hover
- Overlay with "View Details" button on hover
- Product name (serif, #2c3e50)
- Material description (italic, #5d6d7b)
- Price (#b8a889)

### Buttons

**Primary Button:**
- Background: #2c3e50
- Text: White
- Padding: 1rem 1.5rem
- Border radius: 8px
- Text transform: uppercase
- Letter spacing: 0.5px
- Hover state: Background #b8a889, lift 2px

**Secondary Button:**
- Border: 2px solid #2c3e50
- Background: transparent
- Text: #2c3e50
- Hover state: Inverse colors

### Forms

**Input Fields:**
- Border: 1px solid #d4cec7
- Border radius: 8px
- Padding: 1rem
- Font size: 0.95rem
- Focus state: Border #b8a889, shadow 0 0 0 3px rgba(184, 168, 137, 0.1)

---

## Spacing & Layout

### Spacing Scale
```
XS: 0.5rem (8px)
SM: 1rem (16px)
MD: 1.5rem (24px)
LG: 2rem (32px)
XL: 3rem (48px)
XXL: 4rem (64px)
```

### Grid System
- Maximum content width: 1400px
- Responsive columns: 3 columns on desktop, 2 on tablet, 1 on mobile
- Gap between items: 2rem (LG)
- Padding: 2rem (LG) on sides

### White Space
- Generous white space is essential
- Minimum margins: 1.5rem between sections
- Hero section: Full viewport with generous padding
- Product cards: 24px internal padding

---

## Animation & Motion

### Animation Principles
- **Smooth & Refined:** All animations use ease-out timing
- **Purpose-Driven:** Each animation serves a function
- **Subtle:** Avoid distracting or heavy effects
- **Premium Feel:** Motion should feel luxurious and intentional

### Animation Timings
```
Fast: 0.2s ease-out (quick interactions)
Normal: 0.4s ease-out (standard transitions)
Slow: 0.6s ease-out (entrance animations)
```

### Key Animations

**Fade In Up** (0.6s ease-out)
```
from: opacity 0, translateY 30px
to: opacity 1, translateY 0
```
Used for: Section entrances, staggered text

**Scroll Bounce** (2s infinite)
```
Scroll indicator arrow bounces smoothly
```
Used for: "Scroll to explore" indicator

**Product Hover**
```
Card elevation: translateY -8px
Shadow enhancement: 0 12px 32px
Image zoom: scale 1.05
```
Used for: Product cards

**Parallax Effect**
```
Hero background moves at 50% of scroll speed
Creates subtle depth
```

---

## Hero Section Design

### Layout
- Full viewport height (100vh)
- Centered content
- Logo: 200x200px with drop shadow
- Title: Centered, large serif font
- Tagline: Centered, secondary color
- Scroll indicator below

### Visual Hierarchy
1. Logo (draws eye first)
2. Brand name (establishes identity)
3. Tagline (conveys message)
4. Scroll prompt (guides interaction)

### Background
- Gradient: warm ivory to soft stone
- Radial overlays for subtle texture
- No distracting elements

---

## Product Showcase Guidelines

### Product Image Requirements
- Aspect Ratio: Square (1:1) or portrait (4:5)
- Resolution: Minimum 600px width (for retina displays)
- Background: Clean, neutral (white or light)
- Lighting: Professional, even lighting
- Style: Flat lay or lifestyle shots

### Product Description Format
```
Product Name (Serif, Primary Navy)
Material Description (Secondary Color, Italic)
Price (Accent Color, Bold)
```

### Product Naming
Use sophisticated, evocative names:
- Meridian (direction, journey)
- Solstice (astronomical, timeless)
- Heritage (legacy, craftsmanship)
- Athena (classical, strength)
- Lumina (light, illumination)
- Ember (warmth, enduring)

---

## Typography Hierarchy Examples

### Section Title
```
Font: Georgia serif
Size: 2.5rem
Weight: 400
Color: #2c3e50
Spacing: 1px letter-spacing
Effect: Underline accent (#b8a889, 60px wide)
```

### Product Card Title
```
Font: Georgia serif
Size: 1.2rem
Color: #2c3e50
Margin: 0.5rem bottom
```

### Body Text
```
Font: Segoe UI sans-serif
Size: 1rem
Line-height: 1.6-1.8
Color: #3d3d3d
Paragraph spacing: 1.5rem
```

---

## Responsive Design Guidelines

### Desktop (1200px+)
- 3-column product grid
- Full navigation menu
- Large hero section (100vh)
- Maximum content width: 1400px

### Tablet (768px - 1199px)
- 2-column product grid
- Adjusted spacing (1.5rem)
- Hero section: 85vh
- Responsive typography

### Mobile (480px - 767px)
- 1-column product grid
- Stacked navigation
- Smaller hero section (80vh)
- Reduced font sizes
- Reduced spacing

### Small Mobile (<480px)
- Minimal spacing
- Single column for everything
- Largest touch targets (44px minimum)
- Simplified navigation

---

## Accessibility Standards

### Color Contrast
- Main text: 7:1 contrast ratio (WCAG AAA)
- Secondary text: 4.5:1 contrast ratio (WCAG AA)
- Decorative elements: 3:1 minimum

### Typography
- Minimum font size: 14px for body text
- Line height: Minimum 1.5 for readability
- Letter spacing: 0.2em minimum for headings

### Interactive Elements
- Touch targets: Minimum 44x44px
- Focus states: Clear, visible outlines
- Keyboard navigation: Full support

### Motion
- Respects prefers-reduced-motion setting
- No auto-playing videos or animations
- Animations can be disabled with CSS

---

## Brand Tone & Language

### Headlines
- Sophisticated yet warm
- Evocative and aspirational
- Examples:
  - "Crafted with Purpose"
  - "The Legacy You Carry"
  - "Timeless by Design"

### Body Copy
- Conversational but refined
- Authentic and genuine
- Emphasize craftsmanship and quality
- Example:
  > "Each bag is meticulously handcrafted by artisans who understand that true luxury lies in authentic craftsmanship..."

### Call-to-Actions
- Inviting and clear
- Examples: "Explore Collection", "View Details", "Discover More"

---

## Imagery & Photography

### Style
- Clean, minimalist aesthetic
- Professional lighting
- Focus on craftsmanship details
- Natural materials prominently featured

### Composition
- Center-focused for product shots
- Use negative space generously
- Lifestyle shots show bags in context
- Detail shots highlight hand-stitching

### Color Temperature
- Warm lighting for heritage feel
- Even, balanced exposure
- Natural colors (no over-saturation)

---

## Implementation Notes

### CSS Variables
All colors and sizing use CSS variables for easy customization:
```css
:root {
    --color-primary: #2c3e50;
    --color-accent: #b8a889;
    --font-serif: 'Georgia', serif;
    --spacing-lg: 2rem;
}
```

### Performance Considerations
- Use SVG for logo (scales perfectly)
- Optimize image sizes for web
- Lazy-load product images
- Use CSS for animations (better performance than JS)

### Browser Compatibility
- Modern browsers (Chrome 90+, Firefox 88+, Safari 14+)
- Fallbacks for CSS Grid on older browsers
- Progressive enhancement for animations

---

## Design Review Checklist

- [ ] Color palette matches brand guidelines
- [ ] Typography hierarchy is clear
- [ ] Spacing is consistent and generous
- [ ] All interactive elements have hover states
- [ ] Mobile layout is fully responsive
- [ ] Animations are smooth and purposeful
- [ ] Accessibility standards are met
- [ ] Loading times are optimized
- [ ] Form validation is clear
- [ ] Navigation is intuitive
- [ ] Brand voice is consistent
- [ ] Product presentation is compelling

---

**Document Version:** 1.0
**Last Updated:** 2025
**Brand:** House of Abyrsa
