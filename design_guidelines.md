# Design Guidelines: Burguer SV Rotissería Website

## Design Approach
**Reference-Based**: Food delivery industry leaders (UberEats, Rappi, PedidosYa) combined with food photography aesthetics from premium restaurant websites. Focus on conversion-optimized layouts that drive immediate action.

## Core Design Principles
- **Appetite-Driven**: Visual hierarchy that makes food irresistible
- **Speed & Clarity**: Instant menu access and one-tap ordering
- **Trust Building**: Professional presentation with warm, inviting personality
- **Mobile-First**: Optimized for on-the-go ordering experience

## Typography
- **Primary Font**: Modern sans-serif (Poppins or Montserrat via Google Fonts)
- **Hierarchy**:
  - Hero Title: Bold, 48-56px desktop / 32-36px mobile
  - Section Headers: Semi-bold, 32-40px desktop / 24-28px mobile  
  - Product Names: Medium, 20-24px
  - Body Text: Regular, 16-18px
  - Prices: Bold, 20-22px (highly visible)

## Layout System
- **Spacing**: Tailwind units of 4, 6, 8, 12, 16 for consistency (p-4, mb-8, gap-6, etc.)
- **Container**: max-w-7xl for main content, max-w-6xl for text sections
- **Grid Patterns**: 
  - Menu cards: 1 column mobile / 2-3 columns tablet / 3-4 columns desktop
  - Promos: 1 column mobile / 2 columns tablet / 4 columns desktop

## Component Library

### Header (Fixed)
- Logo left-aligned, navigation center, "PEDIR AHORA" button right
- Sticky on scroll with subtle shadow
- Mobile: Hamburger menu with full-screen overlay

### Hero Section
- Full-width high-quality food photography (roasted chicken, empanadas, or signature dish)
- Centered content overlay with blur background for text/button readability
- Title: "Comida casera, rápida y abundante"
- Subtitle: "Delivery y take away todo el día"
- Large CTA button: "Hacer pedido"

### Menu Section
- Category tabs/pills for navigation (Pollos, Tartas, Pastas, Guarniciones, Bebidas, Postres)
- Product cards: Square food photo, name, brief description (1 line), prominent price, "Agregar" button
- Hover: Subtle lift effect

### Promos Section
- 3-4 featured deals in card format
- Bold pricing with strikethrough for original price
- "PROMO" badge overlay on images
- Different visual treatment than regular menu (e.g., colored borders or backgrounds)

### Why Choose Us
- 4-column grid (2x2 mobile): Icon + Title + Short text
- Icons: Fast delivery, home cooking pot, abundance, price tag
- Warm icon colors matching brand

### Orders Section
- Large WhatsApp button with pre-filled message
- Alternative: Delivery app buttons (Rappi, PedidosYa) if applicable
- Clear instructions: "Elegí tu plato y escribinos"

### Location Section
- Embedded Google Maps (50% width) + Info panel (50% width)
- Info: Address, hours, phone with click-to-call
- Responsive: Stack on mobile

### Footer
- 3-4 columns: About/Social, Hours, Payment Methods, Legal
- Social icons with brand colors
- Payment logos (efectivo, tarjeta, transfer)

## Images
- **Hero**: Full-width professional food photography (1920x1080px minimum) - roasted chicken with golden skin or mixed platter
- **Menu Items**: Square format (600x600px) per product with consistent lighting and white/neutral backgrounds
- **Promos**: Similar quality with "limited time" visual treatment
- All images: WebP format optimized for fast loading

## Animations
- **Subtle Only**: Menu item hover (scale 1.02), smooth scroll to sections, fade-in on viewport entry
- **NO**: Complex scroll animations, parallax effects, or distracting movements
- Button states: Standard hover/active without custom animations

## Accessibility
- High contrast for all text over images (use blur backgrounds)
- Click/tap targets minimum 44x44px
- Alt text for all food images
- ARIA labels for icon-only buttons

## Key Success Metrics Focus
- Prominent "PEDIR AHORA" CTA above fold
- WhatsApp button visible throughout scroll
- Menu items with clear pricing (no hidden costs)
- Trust signals: Hours, location, payment methods clearly visible