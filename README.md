# Global Horizon Infotech Pvt. Ltd. — Official Landing Page

A production-ready, responsive landing page for **Global Horizon Infotech Pvt. Ltd., Lucknow**, built with **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and GSAP (with ScrollTrigger)**.

The visual hierarchy, alternating dark/soft-light section rhythm, rounded card geometry, mega-dropdown, scroll-triggered jump bar, snap carousel, FAQ accordion, and CTA structure follow the design language of the DigiStreet reference while using **original code, bespoke SVG visuals, and verified Global Horizon Infotech brand identity and content**.

---

## Project Structure

```text
Landing-Page-GHI/
├── index.html                        # Semantic HTML5 landing page (15 structured sections)
├── README.md                         # Project documentation & local setup instructions
└── assets/
    ├── css/
    │   └── style.css                 # Centralized CSS variables, layout, cards, responsive rules
    ├── js/
    │   └── main.js                   # GSAP/ScrollTrigger animations, menus, carousel, FAQ, form validation
    └── images/
        ├── ghi-logo.png              # Official Global Horizon Infotech logo (optimized 256x256 PNG)
        ├── hero-tech-bg.svg          # Architectural software/cloud hero illustration
        ├── showcase-recano.svg       # Verified Recano Upaskar showroom website visual
        ├── showcase-legal.svg        # Verified Global Lawyers LLP portal visual
        ├── showcase-web.svg          # Web & e-commerce engineering showcase visual
        ├── showcase-software.svg     # Mobile app & business software dashboard visual
        ├── showcase-marketing.svg    # Digital marketing, SEO & brand creative visual
        └── training-ecosystem.svg    # IT delivery & professional training labs visual
```

---

## Verified Brand & Factuality Notes

All business claims, services, technologies, and contact details are sourced from `https://www.globalhorizoninfotech.com/`:

- **Brand Palette (CSS Variables in `assets/css/style.css`)**:
  - Primary Navy: `#080F1F`, `#0F1A33`, `#1C2A4C`, `#1F3B7D`
  - Accent Gold: `#F9C31F`, `#E6A100`
  - Secondary Emerald: `#1FAD6B`
  - Light Surfaces: `#FFFFFF`, `#F3F5F9`
- **Services**: Website Development, App Development, Software Development, Digital Marketing & SEO, Social Media Marketing, Graphic Designing, Domain & Hosting, Technology Consultancy & Database Solutions, plus IT Training Programs.
- **Value Propositions & Custom Quotes**:
  - Because the official site lists conflicting numeric figures across its homepage and `/about` page (`2025` founding year vs `10+ Years Experience`; `500+` vs `350+` vs `480+` projects), the 4-column proof strip uses **non-numeric value propositions** rather than unverified statistics.
  - Because no official pricing tiers are published, the 3-card engagement section presents **Custom Quote** proposals linking directly to `#contact` with pre-selected service scope.
- **Verified Contact Details**:
  - **Address**: Munshipuliya, Lucknow, Uttar Pradesh – 226028
  - **Phone**: `+91 74085 63009`, `+91 79059 66995`
  - **WhatsApp**: `+91 96436 78556`
  - **Email**: `info@globalhorizoninfotech.com`, `support@globalhorizoninfotech.com`

---

## Interactive Features

1. **Sticky Header & Mega-Dropdown**: Desktop hover/click/Escape-accessible 4-column services mega-menu and Bootstrap 5 mobile offcanvas drawer.
2. **Scroll-Activated Jump Bar**: Appears cleanly past the hero with active section highlighting.
3. **Showcase Horizontal Snap Carousel**: Scroll-snap track with Prev/Next controls and keyboard arrow support.
4. **Service Deep-Linking**: Service links and engagement cards automatically scroll to `#contact` and pre-select the corresponding service in the inquiry form.
5. **Accessible FAQ Accordion**: Expandable/collapsible panels with `aria-expanded` and `aria-controls` support.
6. **Validated Contact Form (Frontend-Only)**: Validates name, phone, email, service, and project brief inline, then generates a ready-to-send `mailto:info@globalhorizoninfotech.com` link, WhatsApp dispatch link, and one-click clipboard copy without pretending to transmit data to a nonexistent backend.
7. **GSAP + ScrollTrigger Motion**: Hero entrance stagger, subtle parallax, and staggered card reveals—all automatically bypassed when `prefers-reduced-motion: reduce` is active.

---

## How to Run Locally

Serve the folder over a local HTTP server (recommended so relative paths and smooth scrolling behave identically to production):

### Option 1: Python (built-in)
```bash
cd e:\GHI_Office_Projects\Landing-Page-GHI
python -m http.server 8080
```
Then open `http://localhost:8080/` in your browser.

### Option 2: Node.js
```bash
cd e:\GHI_Office_Projects\Landing-Page-GHI
npx serve .
```

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** in the bottom status bar.
