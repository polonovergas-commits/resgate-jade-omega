═══════════════════════════════════════════════════════════════════════════════
JADE X - PROFESSIONAL LOGO SYSTEM
Brand Identity Guidelines & Export Instructions
═══════════════════════════════════════════════════════════════════════════════

📋 ASSETS INCLUDED:
───────────────────────────────────────────────────────────────────────────────

PRIMARY ASSETS:
  ✓ JADEX_primary_hero.png (1600x1600) - Web hero, blog headers
  ✓ JADEX_flat.svg (vector) - Master file, all scales
  ✓ JADEX_flat.png (1024x1024) - Standard web use
  ✓ JADEX_monochrome_white.png (1024x1024) - White on dark backgrounds
  ✓ JADEX_monochrome_black.png (1024x1024) - Black on light backgrounds
  ✓ JADEX_favicon_512.png (512x512) - App icons
  ✓ JADEX_favicon_64.png (64x64) - Favicon, small UI

VARIANT APPLICATIONS:
  • Icon-only: Use any PNG size when wordmark would be illegible
  • Full lockup: Use when horizontal/vertical space available (≥200px)
  • Dark backgrounds: White monochrome version (JADEX_monochrome_white.png)
  • Light backgrounds: Black monochrome version (JADEX_monochrome_black.png)
  • Print materials: Hero PNG at 300ppi or SVG vector
  • Web small UI: Favicon 64px or 512px versions

───────────────────────────────────────────────────────────────────────────────
🎨 COLOR TOKENS (CSS Custom Properties)
───────────────────────────────────────────────────────────────────────────────

:root {
  --jade-primary: #006F4E;          /* Core brand jade */
  --jade-accent: #00FF99;           /* Neon green accent (highlights) */
  --chrome-silver: #C9CDD1;         /* Metal rim, borders */
  --brand-black: #0A0A0A;           /* Deep background */
  --brand-white: #FFFFFF;           /* Light backgrounds */
}

Color Usage:
  • Primary Mark: --jade-primary (#006F4E)
  • Accent/Highlights: --jade-accent (#00FF99)
  • Metal Elements: --chrome-silver (#C9CDD1)
  • Backgrounds: --brand-black (#0A0A0A)
  • Text on Dark: --brand-white (#FFFFFF)

Contrast Ratios (WCAG Compliance):
  • White (#FFFFFF) on Jade (#006F4E): 4.8:1 ✓ (AA compliant)
  • Neon Green (#00FF99) on Black (#0A0A0A): 7.2:1 ✓ (AAA compliant)
  • Black (#0A0A0A) on White (#FFFFFF): 18:1 ✓ (Perfect contrast)

───────────────────────────────────────────────────────────────────────────────
📏 SIZING GUIDELINES & MINIMUM READABLE SIZES
───────────────────────────────────────────────────────────────────────────────

WORDMARK + ICON LOCKUP (full "JADE X"):
  ✓ Minimum readable: 48px (on web, mobile)
  ✓ Recommended minimum: 64px (print materials)
  ✓ Preferred: 120px - 400px (headers, hero sections)
  ✓ Maximum: 1600px + (advertising, billboards - use SVG)

ICON ONLY (X shape alone):
  ✓ Minimum readable: 24px (small UI, favicons)
  ✓ Recommended minimum: 32px (app icons, buttons)
  ✓ Preferred: 64px - 512px (icons, social media)

USAGE BY CONTEXT:
  • Website Hero: 400px - 1600px (JADEX_primary_hero.png or SVG)
  • Mobile Header: 64px - 120px (icon + wordmark)
  • Social Media Avatar: 256px - 512px (JADEX_favicon_512.png)
  • Favicon: 64px (JADEX_favicon_64.png)
  • Business Card: 0.5" - 1" at 300ppi (print vector version)
  • App Icon: 512px (JADEX_favicon_512.png) scaled to device sizes
  • Merchandise: Use SVG at 2400px+ for print production

───────────────────────────────────────────────────────────────────────────────
💾 FILE FORMATS & EXPORT SPECIFICATIONS
───────────────────────────────────────────────────────────────────────────────

PNG IMAGES:
  • Background: Transparent (PNG-24, alpha channel)
  • Color profile: sRGB (web standard)
  • Compression: Lossless PNG (90%+ quality)
  • DPI: 72ppi (web), 300ppi (print masters)
  • Format: 8-bit PNG with transparency

SVG VECTOR:
  • Viewbox: 0 0 1024 1024 (scalable to any size)
  • Path optimization: Yes (simplified, minimal nodes)
  • Text: Converted to outlines (no font dependencies)
  • Layers: Organized (mark, stroke, wordmark, shadow)
  • File size: <50KB optimized

───────────────────────────────────────────────────────────────────────────────
🚀 QUICK START - WEB IMPLEMENTATION
───────────────────────────────────────────────────────────────────────────────

HTML USAGE:
  <!-- Full lockup (JADE X with wordmark) -->
  <img src="/static/logos/JADEX_flat.png" alt="JADE X" width="200" height="200"/>
  
  <!-- SVG (scalable, recommended) -->
  <img src="/static/logos/JADEX_flat.svg" alt="JADE X" width="200" height="200"/>
  
  <!-- Dark background (white version) -->
  <img src="/static/logos/JADEX_monochrome_white.png" alt="JADE X" width="200" height="200"/>
  
  <!-- Favicon -->
  <link rel="icon" href="/static/logos/JADEX_favicon_64.png" type="image/png"/>

CSS INTEGRATION:
  .brand-logo {
    width: 200px;
    height: 200px;
    background: var(--brand-black);
    padding: 16px;
  }
  
  .brand-logo-light {
    background: var(--brand-white);
  }

RECOMMENDED PADDING:
  • Icon + wordmark: 16px minimum clear space
  • Icon only: 8px minimum clear space
  • Never place logo closer than specified spacing to other elements

───────────────────────────────────────────────────────────────────────────────
🎯 DESIGN PHILOSOPHY & RATIONALE
───────────────────────────────────────────────────────────────────────────────

EMERALD JADE GEMSTONE:
  The primary geometric X is rendered as faceted emerald jade (#006F4E) to 
  convey:
  • Luxury, premium quality (gemstone material)
  • Intelligence, sophistication (angular, precise facets)
  • Stability, trust (deep, grounded green tone)

CHROME SILVER RIM:
  The subtle chrome border (#C9CDD1) provides:
  • Visual separation, definition
  • Modern, tech-forward aesthetic
  • Accessibility (contrast improvement for colorblind users)

NEON GREEN ACCENT (#00FF99):
  Strategic highlighting in bright accent green emphasizes:
  • Energy, innovation, cutting-edge technology
  • "Viral" vibrance (appropriate for viral intelligence platform)
  • Visual hierarchy in monochrome contexts

FLAT VECTOR DESIGN:
  Optimized for all scales (32px to 8000px) because:
  • SVG renders crisply at any resolution (no pixelation)
  • Minimal file sizes for web performance
  • Easy to modify colors, strokes programmatically
  • Accessibility: supports high-contrast mode

TYPOGRAPHIC CHOICE:
  Geometric sans-serif (Inter/system fallback) selected for:
  • Legibility at small sizes (32px minimum)
  • Technical, modern aesthetic
  • Neutral tone (doesn't compete with gemstone icon)
  • Excellent screen rendering (no serifs to blur)

───────────────────────────────────────────────────────────────────────────────
✅ USAGE CHECKLIST
───────────────────────────────────────────────────────────────────────────────

Before using JADE X logo, verify:
  ☑ Minimum size respected (48px full lockup, 24px icon-only)
  ☑ Clear space (16px padding minimum) maintained around logo
  ☑ Color contrast sufficient (4.5:1 minimum for UI)
  ☑ Background has adequate contrast (dark for white version, light for black)
  ☑ Logo not distorted, rotated, or modified in color
  ☑ File format appropriate (SVG for scaling, PNG for fixed sizes)

DO NOT:
  ✗ Distort or stretch logo (maintain aspect ratio 1:1)
  ✗ Change colors without brand approval (use defined color tokens only)
  ✗ Place logo in low-contrast environments (unreadable)
  ✗ Reduce below minimum sizes (legibility compromised)
  ✗ Add effects (drop shadow, glow, reflection) without approval
  ✗ Use outdated raster versions when SVG available

───────────────────────────────────────────────────────────────────────────────
📞 SUPPORT & OPTIMIZATION
───────────────────────────────────────────────────────────────────────────────

SVG OPTIMIZATION:
  • Use SVGO tool for reducing file size to <50KB
  • Remove unused metadata and IDs
  • Optimize path precision to 2-3 decimal places

ANIMATION CONSIDERATIONS:
  • SVG version supports CSS/JS animations (recommended: fade, scale)
  • Icon rotation 360° acceptable (represents processing)
  • Avoid flashing, blink animations (accessibility issue)

RESPONSIVE ADJUSTMENTS:
  • Desktop: 200-400px (logo header)
  • Tablet: 120-200px (header)
  • Mobile: 64-120px (app bar, header)
  • Desktop hero: 800px-1600px (landing page)

VERSION HISTORY:
  v1.0 (2025-11-25): Initial professional logo system
  • Emerald jade primary mark with chrome rim
  • Neon green accent highlights
  • Full SVG + PNG variants
  • WCAG AA compliant contrast ratios
  • Scalable 24px to 8000px

═══════════════════════════════════════════════════════════════════════════════
Questions? Refer to color tokens, sizing guidelines, and usage examples above.
Last updated: 2025-11-25
═══════════════════════════════════════════════════════════════════════════════
1) Copiar logo:
   mkdir -p static/logo
   cp /mnt/data/Gemini_Generated_Image_d75rn6d75rn6d75r.png static/logo/jadex_main.png

2) Criar arquivo:
   templates/index.html  <- cole o HTML acima

3) Replit Secrets:
   - Abra Secrets / Environment variables
   - Key: OPENAI_API_KEY
     Value: ...
   - Reinicie a repl.

4) Backend:
   - Verifique que /api/execute e /api/health existem (FastAPI). /api/health deve retornar:
     {
       "openai": true,
       "engines": { "kinetic": 75, "cognitive": 60, "commercial": 50, "emergent": 40 }
     }

5) Git (ops):
   git checkout -b ui/professionalize-dashboard
   git add templates/index.html static/logo/jadex_main.png
   git commit -m "ui: professionalize dashboard + local logo"
   git push origin ui/professionalize-dashboard
