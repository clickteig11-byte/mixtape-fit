# ANTIGRAVITY BUILD SPEC — 04: MIXTAPE MODULAR FIT STUDIO

## Target Stack & Hydrogen-Safe Constraints
- Build a standalone Vite + React + Tailwind CSS (or single-file HTML/CSS/JS) interactive streetwear lookbook & try-on landing page in `04-mixtape-apparel/`.
- **CRITICAL:** Keep the canvas airy, clean, and uncluttered—zero sticker spam, zero outlined fonts. The hero headline MUST use solid, heavy rounded typography (`Fredoka` 700) behind the model, with the interactive macOS-Dock magnification bar anchored cleanly at the bottom.
- Load Google Fonts: `Fredoka` (700) for rounded display lettering and `Plus Jakarta Sans` (500, 700, 800) for UI controls.

## Visual Reference & Assets (`/public/assets/`)
- **Visual Design Reference:** `/public/assets/hero-keyframe-ref.jpg` (match the warm `#FFF6DF` backdrop, soft centered `#FF5C4D` radial glow, floating white pill navbar, massive rounded solid-black `MIX IT. LAYER IT.` headline behind the model, and macOS Dock try-on bar at the bottom).
- **Transparent Cutouts (Generate these RGBA PNGs in Antigravity):**
  - Model states (same pose & lighting): `model-base-fit.png`, `model-hoodie-fit.png`, `model-varsity-fit.png`
  - Dock garment icons: `item-beanie.png`, `item-varsity.png`, `item-cargos.png`, `item-hoodie.png`, `item-sneakers.png`, `item-cardigan.png`

## Color Tokens
- Warm Butter-Cream Backdrop: `#FFF6DF`
- Soft Coral Radial Aura & Pill Accent: `#FF5C4D`
- Solid Rounded Ink Display Type: `#111111`
- Frosted Dock Surface: `rgba(255, 255, 255, 0.88)`

## Page Sections & Interactive Mechanics
1. **Top Floating Pill Navbar:** Centered white pill (`border-radius: 9999px`, soft ambient shadow) with cassette icon + bold `MIXTAPE` left, `FIT STUDIO / DROPS` center, and coral pill `BAG (2)` right.
2. **Centered Pop-Out Hero & Live macOS-Dock Try-On (`100vh`):**
   - **Background:** `#FFF6DF` with a smooth centered radial gradient (`radial-gradient(circle at 50% 48%, rgba(255, 92, 77, 0.58) 0%, rgba(255, 246, 223, 0) 58%)`).
   - **Centered Rounded Headline (`z-index: 10`):** Solid `#111111` `Fredoka` 700 display text `MIX IT.` / `LAYER IT.` (`clamp(4.5rem, 11.5vw, 11rem)`, `line-height: 0.92`, solid fill—never outlined) spanning edge-to-edge behind the model.
   - **Foreground Model (`z-index: 20`):** `model-base-fit.png` standing large and centered **in front of** the rounded letters so the typography wraps naturally behind her shoulders and legs.
   - **Interactive macOS-Dock Garment Bar (`z-index: 30`, bottom center):** Horizontal frosted-white rounded dock containing `item-beanie.png`, `item-varsity.png`, `item-cargos.png`, `item-hoodie.png`, `item-sneakers.png`, and `item-cardigan.png`. Moving the mouse across the dock (or scrolling/arrow-stepping) smoothly magnifies the hovered garment tile upward (`scale(1.42) translateY(-22px)`) with a floating coral `TRY ON` pill badge underneath. Clicking `TRY ON` swaps the active outfit on the model (`model-base-fit.png` ↔ `model-hoodie-fit.png` ↔ `model-varsity-fit.png`) with a crisp spring pop and updates the active fit price!
3. **Shop The Active Rotation Grid:** Clean 3-column editorial product grid below the fold showing each individual piece from the current look with size pills (`XS–XL`) and one-click `ADD TO BAG` wired to a slide-out Bag drawer.
