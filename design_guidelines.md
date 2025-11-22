# Just Act Coaching - Design Guidelines

## Design Approach
**Reference-Based**: Drawing from premium creative education platforms (MasterClass, Skillshare) and high-end coaching services. Emphasizes professionalism with artistic flair, balancing theatrical creativity with business credibility.

## Core Design Principles
- **Cinematic First Impression**: Full-screen video hero establishes premium, creative tone
- **Clear Service Hierarchy**: Four distinct service tiers presented with visual differentiation
- **Conversion-Focused**: Strategic CTAs guiding users from discovery to booking
- **Professional Credibility**: Clean, sophisticated layouts that build trust in coaching expertise

## Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 for grids, space-y-6 for stacked content
- Container: max-w-7xl for main content sections

## Typography Hierarchy

**Font Selection**: 
- Headings: Playfair Display (serif) - dramatic, theatrical elegance
- Body: Inter (sans-serif) - clean readability

**Scale**:
- Hero Title: text-6xl lg:text-7xl, font-bold
- Section Headings: text-4xl lg:text-5xl, font-bold
- Service Titles: text-2xl lg:text-3xl, font-semibold
- Body Text: text-base lg:text-lg
- Price Labels: text-xl font-bold
- Button Text: text-base font-semibold

## Page Structure

### 1. Video Hero Section
- Full viewport height (h-screen)
- Autoplay background video with subtle overlay for text readability
- Centered content: "Just Act Coaching" logo/text + tagline
- Scroll indicator at bottom (chevron icon with gentle pulse animation)
- Minimal text overlay - let video speak

### 2. Introduction Section
- Single column, centered, max-w-3xl
- Brief compelling pitch (2-3 sentences)
- Establish credibility with coach bio/credentials
- Profile image: circular, 200px diameter

### 3. Services Showcase
- 2x2 grid on desktop (grid-cols-1 md:grid-cols-2)
- Each service card includes:
  - Icon (from Heroicons - academic-cap, users, microphone, video-camera)
  - Service name as heading
  - 2-3 sentence description
  - Pricing prominently displayed
  - Booking/Subscribe CTA button
  - Visual differentiation: Premium services (Scene Work) slightly larger

**Service Card Layout**:
- Border treatment, rounded-2xl
- Padding: p-8
- Icon at top (w-12 h-12)
- Hover effect: subtle scale transform

### 4. Pricing Comparison Table (Personal Coaching)
- Side-by-side comparison: 6-month vs 12-month plans
- Highlight annual savings
- Feature list with checkmarks (Heroicons check-circle)
- Prominent "Subscribe" buttons

### 5. How It Works Section
- 3-step process for booking
- Horizontal timeline on desktop, vertical on mobile
- Icons with connecting lines
- Clear, actionable copy

### 6. Testimonials
- 2-column layout (md:grid-cols-2)
- 3-4 student testimonials
- Include headshots (circular, 80px)
- Quote marks, student name + role/achievement

### 7. Contact/Booking CTA
- Full-width section with strong visual treatment
- Two-column: Left (compelling copy), Right (contact form or calendar preview)
- Primary CTA: "Book Your First Session"

### 8. Footer
- Three columns: About, Services Quick Links, Contact Info
- Social media icons (Instagram, YouTube assumed for acting industry)
- Copyright and basic links

## Component Library

**Buttons**:
- Primary: Rounded-full, px-8 py-4, font-semibold, shadow-lg
- Secondary: Rounded-full, px-8 py-4, border-2, font-semibold
- Over video: Background blur (backdrop-blur-md) with semi-transparent treatment

**Service Cards**:
- Border, rounded-2xl, shadow-md
- Hover: shadow-xl transition
- Icon container: rounded-full background treatment

**Forms** (Contact/Booking):
- Input fields: rounded-lg, py-3 px-4, border
- Labels: text-sm font-medium, mb-2
- Full-width on mobile, structured grid on desktop

**Icons**: 
- Heroicons (outline style) throughout
- Consistent sizing: w-6 h-6 for inline, w-12 h-12 for section headers

## Interactions & Animations

**Minimal Animation Strategy**:
- Scroll indicator: Subtle bounce animation
- Cards: Hover scale (scale-105) with transition-transform duration-300
- Buttons: Standard hover states only
- Video: Subtle fade-in on load
- NO scroll-triggered animations, parallax, or complex transitions

## Images

**Video**:
- Hero Section: Full-screen background video (user-provided logo template), 16:9 aspect ratio, looping, muted, autoplay

**Photos Required**:
- Coach Profile: Professional headshot, circular crop, placed in Introduction section
- Testimonial Photos: 3-4 student headshots, circular 80px diameter
- Optional: Behind-the-scenes coaching session photo in "How It Works" section

## Responsive Behavior
- Mobile: Single column, full-width cards, stacked layout
- Tablet: 2-column grids where appropriate
- Desktop: Full multi-column layouts, max-width containers
- Video hero: Scale appropriately, maintain focal point on all devices