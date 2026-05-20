# Sanam Luxe Website

Luxury interior/exterior design, landscaping, swimming pool & water fountain construction company website.

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Add your logo
# Place your logo file at: public/logo.png
# (if your logo is a different format, update the src in Navbar.js)

# 3. Run the dev server
npm start
```

The site will open at http://localhost:3000

## What's Built So Far

### ✅ Navbar (`src/components/Navbar.js`)
- Fixed top navigation with glassmorphism blur effect
- Logo on the left (auto-fallback to "SANAM LUXE" text if logo.png missing)
- Nav links: Home, About, Services, Projects, Contact
- Gold accent hover underline animation
- Scroll-aware (darkens on scroll)
- Fully responsive with hamburger menu on mobile (<900px)

### ✅ WhatsApp Floating Button (`src/components/WhatsAppButton.js`)
- Fixed bottom-right corner (industry-standard placement for max conversions)
- Number: +91 8521181475
- Pre-filled message: "Hi Sanam Luxe, I'm interested in your services..."
- Animated pulse ring to catch attention
- Hover tooltip "Chat with us"
- Opens WhatsApp in new tab via wa.me link
- Mobile optimized

## Design System

- **Palette:** Luxury black (#0a0a0a) + gold (#d4af37, #f5d76e)
- **Fonts:** Cormorant Garamond (display) + Montserrat (body)
- **Style:** Dark premium, minimal, high-end real estate/hospitality feel

## Next Steps (when you're ready)

- Hero section with video/image background
- Services grid (Interior, Exterior, Landscaping, Pools, Fountains, Foundation)
- Projects gallery
- About section
- Contact form
- Footer
