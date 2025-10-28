# Design Guidelines - Arabic Company Profile Page

## Design Approach

**Selected Approach:** Reference-Based (Corporate/Professional)
Drawing inspiration from modern Arabic corporate websites like Aramco, Noon, and Careem, combined with international standards from Apple and Linear for clean, professional aesthetics. The design emphasizes trust, credibility, and modern professionalism while respecting Arabic design sensibilities.

**Key Principles:**
- RTL-first design with elegant Arabic typography
- Bold, confident visual hierarchy
- Generous whitespace for premium feel
- Structured, predictable navigation patterns

---

## Typography System

**Primary Font:** Cairo or Tajawal (Google Fonts)
- Headers: 700 weight, sizes: 3xl-6xl (48px-72px)
- Subheaders: 600 weight, sizes: xl-3xl (24px-36px)
- Body text: 400 weight, 16-18px for optimal Arabic readability
- Captions: 400 weight, 14px

**Hierarchy Rules:**
- Main headline: text-5xl md:text-6xl font-bold
- Section titles: text-3xl md:text-4xl font-bold
- Card titles: text-xl font-semibold
- Body content: text-base md:text-lg leading-relaxed

**RTL Considerations:**
- Increase line-height to 1.8 for Arabic text readability
- Use `dir="rtl"` on html tag
- Ensure proper text alignment (text-right for RTL)

---

## Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24 lg:py-32
- Container margins: px-6 md:px-12 lg:px-24
- Component gaps: gap-6 md:gap-8 lg:gap-12
- Element spacing: mb-4, mb-6, mb-8 for vertical rhythm

**Container Strategy:**
- Max width: max-w-7xl mx-auto for all sections
- Full-width backgrounds with contained content
- Consistent horizontal padding across breakpoints

**Grid Patterns:**
- Services/Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Team members: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
- Portfolio: grid-cols-1 md:grid-cols-2 gap-8
- Statistics: grid-cols-2 md:grid-cols-4

---

## Component Library

### Navigation Bar
Fixed top navigation with shadow on scroll, featuring:
- Company logo (right-aligned for RTL)
- Main navigation links with hover underline effect
- Mobile hamburger menu (left-aligned)
- Smooth scroll behavior to sections
- Background blur with opacity change on scroll

### Hero Section
Full viewport height (min-h-screen) with:
- Large background image with overlay (opacity-50 dark overlay)
- Centered content with dramatic headline
- Two-line tagline below headline
- Dual CTAs: primary (filled) + secondary (outlined) with backdrop-blur
- Scroll indicator arrow at bottom
- Animated entrance on page load

### About Section (من نحن)
Two-column layout (image + content) with:
- High-quality company image or office photo (left column in RTL)
- Rich text content with headline, multi-paragraph description
- Key values or pillars in icon-text pairs
- Fade-in animation on scroll

### Services/Products Section
Three-column card grid featuring:
- Icon at top of each card (64px size)
- Service title
- Brief description (3-4 lines)
- Hover elevation effect (shadow increase)
- Rounded corners (rounded-2xl)
- Padding: p-8

### Team Section
Four-column grid with member cards:
- Square profile photo with rounded corners
- Name in bold
- Position/title
- Social media icon links
- Hover: subtle scale up effect
- Cards with light background

### Portfolio/Projects Gallery
Masonry-style or two-column grid:
- Project thumbnail images
- Project title overlay on hover
- Category tags
- Click to expand/view details
- Lightbox-style viewing (optional modal)

### Statistics Counter Section
Four-column split with animated numbers:
- Large display numbers (text-4xl md:text-5xl)
- Counter label below
- Icon or symbol above number
- Animate on scroll into view
- Background: contrasting color or image with overlay

### Contact Section
Two-column layout:
- Contact form (right column in RTL): name, email, phone, message fields
- Contact information (left column): address, phone, email, working hours
- Form styling: rounded inputs, focus states, large submit button
- Map integration placeholder (can use iframe)

### Footer
Comprehensive four-column layout:
- Column 1: Company info and logo
- Column 2: Quick links to sections
- Column 3: Services links
- Column 4: Social media icons
- Bottom bar: Copyright text centered
- Social icons: Large, circular, with hover effect

---

## Interactive Elements

**Scroll Animations:**
- Fade-in from bottom for sections (translate-y-10 to translate-y-0)
- Stagger animation for grid items
- Number counter animation for statistics
- Smooth scroll behavior for anchor links

**Hover States:**
- Cards: transform scale(1.05), shadow elevation
- Buttons: background darken, scale(1.02)
- Links: underline animation from right to left (RTL appropriate)
- Images: subtle zoom effect (scale 1.1)

**Mobile Menu:**
- Slide-in from left (RTL: from right)
- Full-screen overlay with menu items
- Animated hamburger to X transformation
- Close on link click

**Intersection Observer:**
- Trigger animations when section enters viewport
- Start counter animations on view
- Lazy load images in portfolio section

---

## Images Specification

**Required Images:**

1. **Hero Section:** 
   - Large, high-quality banner image (1920x1080)
   - Professional corporate setting or abstract modern design
   - Dark overlay for text readability

2. **About Section:**
   - Office/team collaboration photo (800x600)
   - Or company building/workspace

3. **Team Section:**
   - 4-8 professional headshot photos (400x400 square)
   - Consistent background style

4. **Portfolio Section:**
   - 6-8 project showcase images (landscape format, 800x600)
   - Mix of product shots, office work, achievements

5. **Icons:**
   - Font Awesome via CDN (Arabic support)
   - Service icons, social media icons, contact icons

**Image Treatment:**
- Consistent aspect ratios within sections
- Rounded corners: rounded-xl for large images, rounded-full for team photos
- Lazy loading for performance
- WebP format with fallbacks

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (two columns where appropriate)
- Desktop: > 1024px (full multi-column layouts)

**Mobile Optimizations:**
- Larger tap targets (min 44px)
- Simplified navigation (hamburger menu)
- Reduced padding/margins
- Stack all multi-column layouts
- Hero text size reduction
- Hide decorative elements if needed

---

## Accessibility for Arabic

- Proper lang="ar" attribute
- High contrast ratios (4.5:1 minimum)
- Focus visible states on all interactive elements
- Semantic HTML structure
- Alt text for all images in Arabic
- ARIA labels for icon-only buttons
- Keyboard navigation support