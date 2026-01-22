# Cloud-Loom Project Analysis & Development Plan

## 1. Project Analysis
**Brand Identity:** Cloud-Loom is a premium, "Conscious Luxury" bedding brand focusing on sustainability, artisanal quality, and restorative rest. The aesthetic is minimalist, warm, and tactile, utilizing a "South African Sanctuary" vibe.

**Core Components Identified:**
- **Homepage:** Cinematic entry point with brand ethos and signature collection previews.
- **Materials Guide:** Educational hub explaining the benefits of French Linen, Organic Cotton, and Eucalyptus.
- **Product Detail:** High-conversion page for the French Linen Sheet Set with size/color selectors.
- **Bundle Builder:** Interactive configuration tool to increase average order value (AOV) via discounts.

## 2. Restructured Architecture
The project has been flattened from its nested structure into a standard, maintainable web project:

```text
/
├── index.html          # Homepage
├── materials.html      # Educational Materials Guide
├── product.html        # Product Detail Page (French Linen)
├── bundle.html         # Interactive Bundle Builder
├── assets/
│   ├── images/         # Product and lifestyle photography
│   └── branding/       # Logos and brand assets
├── css/
│   └── main.css        # Global animations and custom styles
├── js/
│   ├── main.js         # Theme management and global interactivity
│   └── bundle-builder.js # Logical engine for the bundle tool
└── PLAN.md             # This development roadmap
```

## 3. Functionality Roadmap

### Phase 1: Interactive Foundation (Current State)
- [x] Corrected file structure and relative paths.
- [x] Implemented global dark mode toggle logic.
- [x] Established CSS animation framework (zoom effects, scroll reveals).
- [x] Basic calculation engine for Bundle Builder.

### Phase 2: Core E-commerce Logic (Next Steps)
- **Local State Cart:** Implement a `CartManager` in `main.js` using `localStorage` to keep track of items across pages.
- **Color/Size Selection:** Add JS listeners to product pages to update prices and image variants when options are selected.
- **Form Handling:** Connect the Newsletter form to a mock API or service (e.g., Formspree or Netlify Forms).
- **Bundle Builder UI:** Connect the +/- buttons in `bundle.html` directly to the `bundle-builder.js` engine to update the summary sidebar in real-time.

### Phase 3: Premium UI/UX Polish
- **GSAP Integration:** Replace basic CSS transitions with GSAP for "luxury" staggered entrance animations.
- **Custom Cursor:** Implement a soft, trailing cursor to enhance the "sanctuary" feel.
- **Micro-interactions:** Add haptic-like feedback (small scales/shadow shifts) on button hovers and quantity changes.
- **Image Lazy Loading:** Implement native lazy loading for the high-resolution lifestyle images.

## 4. Technical Recommendations
1. **Styling:** Continue using Tailwind for rapid layout, but move brand-specific variables (like the `clay` and `primary` colors) into a centralized CSS variable system in `main.css`.
2. **Framework:** If the project grows, consider migrating to **Vite** or **Next.js** for better component reuse (especially for Header/Footer).
3. **Images:** Convert current Google-hosted images to optimized WebP formats stored locally in `/assets/images` to improve load times and SEO.

---
*Created by Antigravity AI for Sunface Studios.*
