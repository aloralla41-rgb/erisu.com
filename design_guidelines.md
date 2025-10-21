# Erisu Service Website - Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based (Modern SaaS/Service)  
**Primary Inspiration**: Stripe's professional minimalism + Linear's typography + Airbnb's trust-building elements  
**Rationale**: Service sales require trust, clarity, and conversion optimization. The design should feel modern, professional, and credible while making the service offering immediately clear.

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Primary Brand: 251 91% 35% (deep purple-blue, trustworthy and modern)
- Background: 0 0% 100% (pure white)
- Surface: 240 5% 96% (subtle gray for cards)
- Text Primary: 240 10% 10% (near-black)
- Text Secondary: 240 5% 45% (medium gray)
- Border: 240 6% 90% (light gray)
- Success/CTA: 142 76% 36% (vibrant green for CTAs)

**Dark Mode**:
- Primary Brand: 251 91% 55% (brighter purple-blue)
- Background: 240 10% 8% (rich dark gray)
- Surface: 240 8% 12% (elevated surfaces)
- Text Primary: 0 0% 98% (near-white)
- Text Secondary: 240 5% 65% (light gray)
- Border: 240 5% 20% (dark borders)

### B. Typography
- **Primary Font**: Inter (Google Fonts) - clean, professional, excellent readability
- **Headings**: Font weights 700-800, sizes from text-4xl to text-6xl on hero
- **Body**: Font weight 400-500, text-base to text-lg
- **Labels/UI**: Font weight 500-600, text-sm to text-base

### C. Layout System
**Spacing Units**: Consistently use 4, 8, 12, 16, 20, 24, 32 (p-4, gap-8, my-12, py-16, etc.)
- Small gaps/padding: 4, 8
- Medium spacing: 12, 16, 20
- Large sections: 24, 32
- Max container width: max-w-7xl with px-8

### D. Component Library

**Navigation Header**:
- Fixed/sticky header with backdrop blur (backdrop-blur-lg bg-white/80)
- Logo left, navigation center/right: Service, About, Catalog, Get In Touch
- "Admin" link (visible only when authenticated) far right
- Mobile: Hamburger menu with smooth slide-in drawer

**Hero Section** (80vh):
- Two-column layout: Left - compelling headline + subheadline + dual CTAs, Right - hero image/illustration
- Headline: text-5xl/text-6xl font-bold
- Primary CTA: bg-success with shadow-lg, Secondary: variant outline with backdrop blur
- Include subtle trust indicator below CTAs ("Trusted by 500+ businesses")

**Service Section**:
- Grid layout: 3 columns on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Icon + title + description card format
- Cards with subtle hover elevation (transition-shadow)
- Use rounded-xl borders with border and bg-surface

**About Section**:
- Two-column layout alternating: text-left/image-right, then image-left/text-right
- Include team photo or office imagery
- Stats row: 3-4 key metrics in horizontal layout with large numbers

**Catalog Section**:
- Grid or masonry layout showcasing services/products
- Filter tabs if multiple categories exist
- Each item: image, title, brief description, "Learn More" link
- Admin-only: "Edit" button overlay on hover

**Get In Touch Section**:
- Two-column: Contact form left (Name, Email, Message, Submit button), Contact info + map right
- Include email, phone, business hours
- Form inputs with proper focus states and validation

**Footer**:
- Three-column layout: Company info, Quick Links (navigation), Newsletter signup
- Social media icons
- Copyright and legal links at bottom

**Admin Interface** (when authenticated):
- Floating action button (FAB) on catalog items for quick edit
- Inline editing with save/cancel actions
- Simple modal/drawer for content editing
- Clear visual distinction from public view

### E. Animations
- Header: backdrop-blur on scroll
- Cards: subtle hover lift (translate-y-1)
- CTAs: smooth color transitions
- NO scroll-triggered animations - keep it fast and professional

## Images

**Hero Image**: Professional, high-quality image representing your service (workspace, team collaboration, or abstract service visualization). Right side of hero section, aspect ratio 16:9 or 4:3, with subtle gradient overlay on edges.

**About Section Images**: 2-3 authentic photos - team at work, office environment, or customer success stories. Natural, candid style preferred over staged corporate photos.

**Catalog Items**: Service/product preview images, consistent aspect ratio (1:1 or 16:9), high quality with consistent editing style.

**Background Elements**: Subtle gradient mesh or geometric patterns in brand colors as background accents on hero and CTA sections - very subtle, low opacity (5-10%).

## Key Design Principles
1. **Trust-First**: Professional, clean design that builds credibility
2. **Clarity**: Clear value proposition above the fold
3. **Conversion-Focused**: Strategic CTA placement throughout
4. **Accessible**: WCAG AA contrast ratios, keyboard navigation
5. **Performance**: Fast-loading, optimized images, minimal animations
6. **Responsive**: Mobile-first approach, seamless across devices