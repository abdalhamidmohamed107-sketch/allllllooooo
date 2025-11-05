# Design Guidelines: Homeowner Community Platform

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from Airbnb's visual sophistication, Discord's community warmth, and Pinterest's discovery experience to create a welcoming, visually-driven platform for new homeowners.

**Core Principles**:
- Trust through visual polish and authentic imagery
- Discovery-first layout encouraging exploration
- Gentle, purposeful animations that guide attention
- Community warmth over corporate coldness

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary**: Inter (400, 500, 600, 700) - UI elements, body text
- **Accent**: Playfair Display (600, 700) - Hero headlines, section titles

**Hierarchy**:
- Hero headline: Playfair Display, 4xl-6xl, font-bold
- Section headings: Playfair Display, 3xl-4xl, font-semibold  
- Card titles: Inter, xl-2xl, font-semibold
- Body text: Inter, base-lg, font-normal
- UI labels: Inter, sm-base, font-medium

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Component padding: p-6 or p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Tight groupings: space-y-3 or space-y-4

**Grid Strategy**:
- Desktop: 3-column for interest cards, 2-column for profiles
- Tablet: 2-column maximum
- Mobile: Single column stack

**Container Widths**:
- Full sections: w-full with max-w-7xl inner
- Content sections: max-w-6xl
- Forms: max-w-2xl centered

---

## Component Library

### Navigation
- Sticky top navigation with backdrop blur effect
- Logo left, primary actions right (Sign In, Get Started)
- Smooth scroll-triggered shadow on scroll
- Mobile: Hamburger menu with slide-in panel

### Hero Section (Full viewport impact)
**Layout**: Full-screen split layout (60/40)
- Left: Headline + subheading + dual CTA buttons
- Right: Large lifestyle image of homeowners connecting
- Floating trust indicators: "10,000+ homeowners connected"

**Images Required**: 
- Hero: Warm, authentic photo of diverse homeowners collaborating on a home project (gardening, painting, etc.) - natural lighting, candid moment
- Should feel aspirational yet approachable

### Interest Cards
- Rounded-xl cards with hover lift effect
- Icon top (Heroicons via CDN), title, short description
- Grid layout: 3 columns desktop, stacks mobile
- Icons: Home, Wrench, Paintbrush, Leaf, Lightbulb, Users
- Hover: Subtle scale (1.02) with shadow increase

### Profile Discovery Section
- Masonry-style grid of member cards
- Each card: Avatar, name, location, 3 interest tags
- Filter bar above: "Filter by interest" with pill-style tags
- Infinite scroll pattern or "Load More" button

### Community Discussion Board
- Two-column layout: Categories sidebar (sticky) + Discussion feed
- Discussion cards with: Author avatar, title, preview text, reply count, timestamp
- Categories: Home Improvement, Gardening, Interior Design, Smart Home, Local Meetups

### Footer
- Multi-column layout: About, Community, Resources, Connect
- Newsletter signup with inline form
- Social links with icon buttons
- "Made with ❤️ for homeowners" tagline

---

## Animation Strategy

**Smooth & Purposeful - Never Distracting**:

**Hero Animations**:
- Fade-in sequence: Headline → Subtext → CTAs (100ms stagger)
- Hero image: Subtle parallax on scroll (0.3 speed multiplier)

**Scroll Reveals**:
- Section fade-up on entry (intersection observer)
- Interest cards: Stagger animation (50ms delay between cards)

**Micro-interactions**:
- Button hover: Gentle scale (1.05) + shadow
- Card hover: Lift effect (translateY -4px) with transition
- Input focus: Border glow with smooth transition

**Navigation**:
- Smooth scroll behavior for anchor links
- Mobile menu: Slide-in from right with backdrop fade

**Performance**: Use CSS transforms and opacity only, leverage `will-change` sparingly

---

## Images Throughout

**Homepage Sections**:
1. **Hero**: Primary lifestyle image (as described)
2. **How It Works**: 3 small lifestyle photos showing: browsing profiles, chatting, meeting up
3. **Success Stories**: 2-3 testimonial photos with homeowner portraits
4. **Community Showcase**: Grid of 6-8 user-generated home project photos

**Image Treatment**:
- Rounded corners (rounded-xl to rounded-2xl)
- Subtle shadows for depth
- Aspect ratios: 16:9 for landscapes, 1:1 for avatars/testimonials

---

## Page Structure

1. **Navigation** - Sticky header
2. **Hero** - Full viewport with image split
3. **Interest Categories** - 3-column grid, 6-8 categories
4. **How It Works** - 3-step visual process
5. **Featured Members** - Discovery grid preview
6. **Success Stories** - 2-3 testimonial cards with photos
7. **CTA Section** - Centered, compelling join message
8. **Footer** - Comprehensive multi-column

**Total Experience**: Warm, welcoming, visually rich journey that builds trust and excitement for new homeowners seeking community.