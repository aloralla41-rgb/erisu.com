# Design Guidelines: Service Business Booking Template

## Design Principles
- **Trust through clarity**: Transparent, professional interactions
- **Visual hierarchy**: Effortless discovery-to-booking flow
- **Showcase-ready polish**: Exceptional portfolio/service presentation
- **Frictionless booking**: Minimal steps, maximum clarity

## Typography

**Font Stack**: Poppins (headings), Inter (body), DM Serif Display (accents only)

| Element | Style | Desktop | Mobile |
|---------|-------|---------|--------|
| Display Headlines | Poppins Bold | 48px/56px | 32px/40px |
| Section Headers | Poppins SemiBold | 36px/44px | 24px/32px |
| Subsection Titles | Poppins Medium | 24px/32px | 20px/28px |
| Card Titles | Inter SemiBold | 20px/28px | 20px/28px |
| Body Copy | Inter Regular | 16px/26px | 16px/26px |
| Labels/Captions | Inter Regular | 14px/20px | 14px/20px |
| Micro Copy | Inter Regular | 12px/18px | 12px/18px |

## Layout & Spacing

**Tailwind Units**: Use 4, 8, 12, 16, 20, 24 consistently (p-4, gap-8, mb-12, py-16, mt-20, space-y-24)

**Containers**:
- Full-width sections: `w-full` → `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Content: `max-w-6xl mx-auto`
- Text: `max-w-3xl` (readability)
- Cards: p-4 to p-6 internal padding

**Grids**:
- Services: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Portfolio: `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4`
- Features: `grid-cols-1 md:grid-cols-3 gap-8`
- Team: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`

**Vertical Rhythm**: `py-12` mobile, `py-16 lg:py-24` desktop

## Components

### Navigation
- **Desktop**: Logo left, menu center/right, "Book Now" CTA (primary color)
- **Mobile**: Hamburger → full-height slide-in drawer
- **Sticky**: Shadow + backdrop blur on scroll

### Buttons
- **Primary**: Primary bg, white text, `rounded-lg px-6 py-3`, semibold, 2px hover lift
- **Secondary**: Primary border/text, hover fills primary
- **Ghost**: Text only, underline on hover
- **On-Image**: White bg with `backdrop-blur-md`, dark text

### Cards

**Service Cards** (portrait):
```
- Image (4:3 aspect ratio)
- Category badge (rounded-full, colored)
- Title (20px semibold)
- Description (line-clamp-3)
- Duration + Price (flex justify-between)
- "Book Now" button (full-width)
- Shadow + hover lift
- Padding: p-6
```

**Portfolio Cards**:
- Image focus, minimal overlay
- Category tag on hover (bottom-left, fade-in)
- Click → lightbox
- Masonry grid support

**Testimonial Cards**:
- Photo (rounded-full, 64px)
- Quote (DM Serif Display italic, 18px)
- Star rating
- Name + service (small text)
- bg-gray-50, p-8

### Forms

**Input Fields**:
```
- Border: border-gray-300
- Focus: ring-2 ring-primary
- Rounded: rounded-lg (8px)
- Padding: px-4 py-3
- Label: 14px semibold, mb-2
- Helper: 12px text-gray-500
- Error: red border + message
```

**Booking Form (Multi-Step)**:
- Step indicator: numbered circles, connected line, active highlighted
- Large step title, single focus per step
- Progress saved indicator
- Back (secondary) + Continue (primary) buttons

**Calendar/Time Selector**:
- Month view (7-col grid)
- Available: white + hover | Selected: primary bg | Unavailable: gray + stripe
- Time slots: grid of buttons below calendar
- Selected time: primary bg, white text

### Gallery/Lightbox
- Grid with consistent gaps
- Click → full-screen with backdrop blur
- Centered image, left/right nav, close (top-right)
- Smooth fade transitions

### Admin Components
- Striped data tables
- Status badges: pending=yellow, confirmed=green, cancelled=red, completed=blue
- Icon-based actions with tooltips
- Filters/search above tables
- List/calendar toggle

## Page Structures

### Home Page
1. **Hero** (90vh): Large image + gradient overlay, centered headline (48-56px), subheadline (20px, max-w-2xl), dual CTAs, trust indicator
2. **Featured Services** (py-20): 3-card grid, "View All" link
3. **Quick Booking** (py-16, bg-gray-50): Mini form (service + date + CTA), single-row desktop
4. **Portfolio Preview** (py-20): 6-8 images, "View Full Portfolio" CTA
5. **Testimonials** (py-20): 3-card grid, optional carousel
6. **Final CTA** (py-24, bg-primary): White text, large CTA button

### Services Page
- Hero (40vh): Search bar + category filter pills
- Grid: All services displayed
- Sidebar/drawer filters: categories, price, duration
- Sort dropdown: Popularity/Price/Duration

### Booking Page
- Multi-step progress (always visible)
- max-w-2xl centered
- **Step 1**: Service selection (large cards)
- **Step 2**: Calendar + time slots (side-by-side desktop, stacked mobile)
- **Step 3**: Customer form (2-col desktop)
- **Step 4**: Summary + confirmation
- Collapsible cancellation policy

### Portfolio Page
- Filter bar: Category pills
- Masonry/standard grid
- Lightbox on click
- Load more/infinite scroll

### About Page
- Hero: Team photo (60vh)
- Story: Text + image (2-col)
- Team grid: 4 cards (photo, name, title, bio)
- Certifications: Logo grid
- "Meet us" CTA

### Contact Page
- Split: Form (60%) + Info (40%) desktop, stacked mobile
- Form: Name, email, phone, service, message
- Info: Address, phone, email, hours, social icons
- Embedded map (full-width)
- "Book online" CTA

### My Bookings (Customer)
- Tabs: Upcoming/Past/Cancelled
- Booking cards: image, details, date/time, status
- Actions: Reschedule, Cancel (conditional)
- Empty state with "Book a service" CTA

### Admin Dashboard
- Sidebar nav: Dashboard, Bookings, Services, Customers
- Stats cards: Total Bookings, Pending, Revenue
- Bookings table/calendar
- Mobile: hamburger sidebar

## Images

**Required**:
- **Home hero**: Service delivery photo (full-width, high-quality)
- **Services hero**: Workspace/environment
- **About hero**: Team/business photo
- **Service cards**: 800x600px min, 4:3 ratio
- **Portfolio**: 12-20 high-quality images
- **Team**: Square headshots, 400x400px min
- **Testimonials**: 128x128px circular

**Placeholders**: Gradient backgrounds + icons (services), professional portraits (people)

## Accessibility & Interactions

**Required Standards**:
- Focus: 2px ring in primary color
- Contrast: WCAG AA (4.5:1 body, 3:1 large text)
- Keyboard: Full tab navigation, skip-to-content
- Validation: Real-time inline errors
- Loading: Skeleton screens (calendar/services), spinners (forms)
- Animation: 0.2-0.3s, respect `prefers-reduced-motion`

**Hover States**:
- Cards: 2px lift + shadow increase
- Buttons: brightness increase + lift
- Images: scale(1.02) or overlay
- Links: underline appearance

---

**Implementation Note**: This system supports all service business types through modular components and predefined color schemes. Maintain consistency across spacing, typography, and interaction patterns.