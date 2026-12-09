# Steam Sterilizer — Homepage Design Plan

**Date:** 2026-12-09
**References:** NICRO Industrial (cinematic dark industrial), KUKA (professional industrial branding)

---

## 1. Visual Direction

**Theme:** Cinematic Dark Industrial with Premium Metallic Accents

The website will use a predominantly dark color scheme with metallic highlights, creating a premium industrial atmosphere inspired by NICRO's cinematic approach and KUKA's professional product presentation.

- Dark backgrounds with carefully controlled lighting effects
- Large-scale product imagery with dramatic presentation
- Editorial-quality typography with strong hierarchy
- Smooth, purposeful animations that enhance storytelling
- Asymmetric compositions for visual interest
- Stainless steel / metallic visual language throughout

---

## 2. Color Palette

### Brand Colors (Pending Client Confirmation)
Based on the existing site's dark header with white logo:

```css
:root {
  /* Primary brand — extracted from site, needs confirmation */
  --color-primary: #1a5276;        /* Deep industrial blue */
  --color-primary-light: #2980b9;  /* Lighter accent blue */
  --color-primary-dark: #0e3650;   /* Darker blue for depth */

  /* Dark industrial palette */
  --color-bg-primary: #0a0a0a;     /* Near-black background */
  --color-bg-secondary: #111111;   /* Slightly lighter dark */
  --color-bg-tertiary: #1a1a1a;    /* Card/section backgrounds */
  --color-bg-elevated: #222222;    /* Elevated surfaces */

  /* Metallic accents */
  --color-metallic: #c0c0c0;       /* Silver metallic */
  --color-metallic-light: #e0e0e0; /* Light metallic */
  --color-metallic-dark: #808080;  /* Dark metallic */

  /* Text colors */
  --color-text-primary: #ffffff;    /* Primary text on dark */
  --color-text-secondary: #a0a0a0; /* Secondary text */
  --color-text-muted: #666666;     /* Muted text */
  --color-text-dark: #111111;      /* Text on light backgrounds */

  /* Functional colors */
  --color-success: #27ae60;
  --color-error: #e74c3c;
  --color-warning: #f39c12;

  /* Borders and dividers */
  --color-border: rgba(255, 255, 255, 0.1);
  --color-border-hover: rgba(255, 255, 255, 0.2);
}
```

### Color Usage Rules
- **Primary brand color:** CTAs, navigation highlights, interactive states, section accents
- **Dark backgrounds:** Hero, feature sections, footer
- **Light sections:** Product details, company info (for contrast and rhythm)
- **Metallic accents:** Borders, decorative lines, hover states
- **White text:** On dark backgrounds, headings
- **Muted text:** Descriptions, metadata on dark backgrounds

---

## 3. Typography System

### Font Selection
- **Headings:** Inter (Bold 700, Semibold 600) — clean, modern, industrial
- **Body:** Inter (Regular 400, Medium 500) — excellent readability
- **Accent:** Space Grotesk (for special headings, stats) — adds personality

### Type Scale
```css
:root {
  /* Fluid type scale */
  --text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --text-sm: clamp(0.875rem, 0.8rem + 0.35vw, 1rem);
  --text-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --text-lg: clamp(1.125rem, 1rem + 0.5vw, 1.25rem);
  --text-xl: clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
  --text-2xl: clamp(1.5rem, 1.2rem + 1.5vw, 2rem);
  --text-3xl: clamp(1.875rem, 1.4rem + 2.5vw, 2.5rem);
  --text-4xl: clamp(2.25rem, 1.5rem + 3.5vw, 3.5rem);
  --text-5xl: clamp(3rem, 2rem + 5vw, 5rem);
  --text-hero: clamp(3.5rem, 2rem + 7vw, 7rem);
}
```

### Line Heights
- Headings: 1.1 – 1.2
- Body: 1.6 – 1.7
- UI elements: 1.4

---

## 4. Spacing System

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */
  --space-section: clamp(4rem, 3rem + 5vw, 8rem);
}
```

---

## 5. Layout System

### Container Widths
```css
:root {
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1440px;
  --container-full: 1920px;
}
```

### Responsive Breakpoints (Tailwind defaults)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 6. Component Design Tokens

### Buttons
- **Primary:** Brand color background, white text, slight rounded corners (6px)
- **Secondary:** Transparent with brand color border, brand color text
- **Ghost:** No background/border, text with underline animation
- **Size:** Comfortable padding (16px 32px), minimum 48px touch target

### Cards
- Dark background with subtle border
- No excessive border-radius (4-6px max)
- Subtle hover elevation with border glow
- Large imagery with overlay text

### Section Headings
- Uppercase label (small, tracked, muted)
- Large heading (bold, white)
- Supporting description (medium, secondary color)
- Optional decorative accent line

---

## 7. Homepage Section Plan

### Section 1: Header
- **Height:** 80px desktop, 64px mobile
- **Background:** Dark (#0a0a0a) with subtle bottom border
- **Logo:** Left-aligned, white version
- **Navigation:** Center or right-aligned, clean links
- **CTA:** "Get a Quote" button, brand color
- **Behavior:** Sticky on scroll with slight background blur
- **Mobile:** Hamburger menu with full-screen overlay

### Section 2: Hero
- **Height:** 100vh on desktop, auto on mobile (min 80vh)
- **Background:** Dark gradient with subtle industrial texture
- **Layout:** Split — text left, product image right (desktop); stacked (mobile)
- **Headline:** "Precision-Engineered Steam Sterilization" (large, bold)
- **Subheadline:** Company capability description
- **CTAs:** "Explore Products" (primary), "Contact Us" (secondary)
- **Image:** Large semi-continuous steam sterilizer photograph
- **Animation:** Cinematic entrance — text slides up, image reveals with mask, parallax on scroll

### Section 3: Company Introduction
- **Background:** Dark with subtle gradient
- **Layout:** Two-column — large image left, text right
- **Content:** Company overview, manufacturing expertise, 1945 heritage
- **CTA:** "About JB Brothers"
- **Animation:** Image reveal on scroll, text fade-up

### Section 4: Featured Products
- **Background:** Slightly lighter dark (#111)
- **Layout:** Featured product cards (3 core sterilizers prominently), plus category navigation
- **Products highlighted:** Semi Continuous, Batch, Continuous Steam Sterilizers
- **Card design:** Large product image, title, brief description, "Learn More" link
- **Navigation:** Link to full product categories
- **Animation:** Staggered card entrance on scroll

### Section 5: Industries & Applications
- **Background:** Dark with accent color overlay
- **Layout:** Grid with large industry images and overlay text
- **Categories:** Food Industry, Textile Industry, Fabrication, Chemical Vessels
- **Animation:** Image mask reveals, text stagger

### Section 6: Manufacturing Infrastructure
- **Background:** Full-width cinematic imagery
- **Layout:** Editorial with large images and overlaid text
- **Content:** Manufacturing facilities, engineering capabilities
- **Animation:** Parallax images, reveal transitions

### Section 7: Why Choose Us
- **Background:** Dark
- **Layout:** Icon/feature grid with large numbers or icons
- **Content:** Manufacturing experience, engineering expertise, quality focus
- **Note:** Use only verified claims — no invented statistics

### Section 8: Clients & Trust
- **Background:** Slightly lighter section
- **Layout:** Logo grid (3-4 rows), clean spacing
- **Logos:** 15 client logos from existing site
- **Animation:** Subtle fade-in on scroll

### Section 9: Gallery
- **Background:** Dark
- **Layout:** Masonry or asymmetric grid
- **Content:** Product and manufacturing photographs
- **Interaction:** Hover zoom, click to enlarge

### Section 10: Contact CTA
- **Background:** Brand color gradient or dark with accent
- **Layout:** Centered text with contact details and CTA
- **Content:** Phone, email, address, enquiry button
- **Animation:** Subtle entrance

### Section 11: Footer
- **Background:** Darkest (#050505)
- **Layout:** Multi-column — logo & description, product links, navigation, contact
- **Content:** Copyright, company info, social links (if available)

---

## 8. Animation Strategy

### Principles
1. Animations enhance content, never delay it
2. Hero animation completes within 1.5 seconds
3. Scroll animations are subtle and fast (0.6-0.8s duration)
4. Respect `prefers-reduced-motion`
5. Use transform and opacity only (no layout-triggering properties)
6. Mobile animations are simplified

### GSAP Implementation
- **Library:** gsap + ScrollTrigger + @gsap/react
- **Text reveals:** ClipPath or translateY with opacity
- **Image reveals:** Mask/clip animations
- **Parallax:** Subtle translateY on scroll (max 15% movement)
- **Stagger:** 0.1-0.15s between elements
- **Easing:** `power2.out` for entrances, `power3.inOut` for transitions

### Animation Inventory
| Element | Animation | Trigger |
|---|---|---|
| Hero heading | Slide up + fade | Page load |
| Hero subtext | Slide up + fade (delayed) | Page load |
| Hero image | Scale from 1.1 + clip reveal | Page load |
| Hero CTAs | Fade up staggered | Page load |
| Section headings | Slide up + fade | Scroll into view |
| Product cards | Fade up staggered | Scroll into view |
| Images | Clip-path reveal | Scroll into view |
| Stats/numbers | Count up | Scroll into view |
| Client logos | Fade in staggered | Scroll into view |

---

## 9. Mobile Design Strategy

### Key Differences from Desktop
- Hero: Stacked layout (text above image), reduced font sizes
- Navigation: Full-screen overlay menu
- Products: Single column cards
- Industries: Stacked cards instead of grid
- Gallery: 2-column grid instead of masonry
- Animations: Reduced or removed parallax, simplified reveals
- Touch: All interactive elements minimum 48px touch target

### Font Size Adjustments
- Hero heading: 3.5rem mobile → 7rem desktop
- Section headings: 1.875rem mobile → 2.5rem desktop
- Body: 1rem consistent across all sizes

---

## 10. Image Strategy

### Sources
1. Extract existing product images from steamsterilizer.in
2. Use existing client logos
3. Use existing industry icons
4. For hero/infrastructure: Use existing imagery, enhanced if quality permits

### Optimization
- Format: WebP with JPEG fallback
- Hero image: Priority loading, no lazy-load, optimized for LCP
- Below-fold images: Lazy-loaded with blur placeholder
- Responsive: Multiple sizes via next/image srcSet
- Aspect ratios: Maintained, no distortion

### Placeholder Approach
Where existing image quality is insufficient:
- Use CSS gradients and overlays to enhance
- Document which images need replacement
- Never substitute unrelated machinery images

---

## 11. Performance Budget

| Resource | Budget |
|---|---|
| Total page weight | < 1.5 MB |
| JavaScript | < 200 KB (gzipped) |
| CSS | < 50 KB (gzipped) |
| Fonts | < 100 KB |
| Hero image | < 200 KB |
| LCP | < 2.5s |
| INP | < 200ms |
| CLS | < 0.1 |
