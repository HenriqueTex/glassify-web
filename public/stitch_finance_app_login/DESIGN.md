# Design System Document

## 1. Overview & Creative North Star: The Ethereal Ledger
This design system moves away from the rigid, spreadsheet-like nature of traditional finance and toward a "Digital Sanctuary." Our Creative North Star is **The Ethereal Ledger**—a concept that treats financial data as fluid, organic, and aspirational. 

By utilizing **Glassmorphism**, we break the standard "box-on-box" template. The interface should feel like a series of weightless, frosted panels suspended in a luminous, pearlescent atmosphere. We intentionally use asymmetry—placing 3D iridescent spheres to break the container edges and using overlapping elements—to create an editorial, high-end experience that feels more like a premium lifestyle magazine than a cold banking app.

---

## 2. Colors & Surface Philosophy

### Palette Logic
The color story is built on a foundation of `surface` (#f7f9fb) and `background` (#f7f9fb), creating a "pearlescent white" canvas.
*   **Primary & Secondary:** We use `primary` (#4a4bd7) and `secondary` (#842cd3) not as blocks of color, but as "light sources." 
*   **The "No-Line" Rule:** 1px solid borders for sectioning are strictly prohibited. Boundaries must be defined solely through background shifts (e.g., a `surface-container-low` section sitting on a `surface` background).
*   **Surface Hierarchy & Nesting:** Treat the UI as physical layers.
    *   **Base:** `surface`
    *   **Low Tier:** `surface-container-low` (#f1f4f6) for secondary content.
    *   **High Tier:** `surface-container-highest` (#dde3e7) for interactive cards.
*   **The Glass & Gradient Rule:** Floating elements must use backdrop-blur (20px–40px) with a semi-transparent `surface-container-lowest` (#ffffff at 60% opacity). Main CTAs should use a linear gradient from `primary` (#4a4bd7) to `primary-container` (#babbff) to provide "soul" and depth.

---

## 3. Typography: The Editorial Voice
We use **Manrope** across the entire system. Its geometric yet approachable nature supports our clean, sans-serif aesthetic.

*   **Display (lg/md):** Use for "Hero" moments like total balances or welcome messages. These should feel authoritative but light.
*   **Headline (sm/md):** Reserved for section titles. Use `on-surface` (#2d3337) to ensure high readability against the soft backgrounds.
*   **Body (lg/md):** Set in `on-surface-variant` (#596063) for descriptions to maintain the "airy" feel.
*   **Labels:** Use `label-md` for micro-data. To ensure a premium feel, these can occasionally use increased letter-spacing (0.05rem).

Hierarchy is achieved through scale contrast (e.g., pairing a `display-md` balance with a `label-sm` percentage change) rather than heavy font weights.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are too "dirty" for this system. We use **Ambient Lighting** and **Tonal Layering**.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a soft "lift" without a single pixel of shadow.
*   **Ambient Shadows:** For floating elements, use a diffused shadow: `box-shadow: 0 20px 40px rgba(74, 75, 215, 0.06)`. Note the tint—we use a fraction of the `primary` color instead of grey to keep the light "clean."
*   **The Ghost Border:** If a boundary is needed for accessibility, use `outline-variant` (#acb3b7) at **15% opacity**.
*   **Signature Textures:** Apply a 3% "Fine Grain" noise overlay to frosted glass containers to mimic the physical texture of etched glass.

---

## 5. Components

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), `roundness-full`, white text. No shadow; instead, use a subtle `primary` outer glow on hover.
*   **Secondary (Glass):** Frosted glass effect with a `Ghost Border`. Use `on-primary-container` for the text label.

### Cards & Selection
*   **Cards:** Strictly forbidden to use divider lines. Use `spacing-6` (2rem) of vertical white space to separate content chunks.
*   **Selection States:** Instead of a checkbox, use a subtle "Glow" behind the element or an iridescent 3D sphere as a radio indicator.

### Glass Containers (Special Component)
*   **Specs:** `background: rgba(255, 255, 255, 0.4)`, `backdrop-filter: blur(24px)`, `border: 1px solid rgba(255, 255, 255, 0.5)`.
*   **Usage:** Use for floating action menus or high-level summary cards that sit over 3D iridescent spheres.

### 3D Assets & Spheres
*   **Iridescent Spheres:** These are not just decoration; they are visual anchors. Place them behind glass containers to demonstrate the "frosted" effect and provide a sense of luxury.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts where a 3D sphere or a headline "breaks" the imaginary grid line.
*   **Do** prioritize "Breathing Room" using `spacing-10` and `spacing-16` for outer margins.
*   **Do** use `roundness-xl` (3rem) for large containers to maintain a soft, organic feel.

### Don't
*   **Don't** use pure black (#000000) for text. Always use `on-surface` (#2d3337).
*   **Don't** use 100% opaque borders. They "trap" the light and destroy the glassmorphic illusion.
*   **Don't** use standard "Material Design" shadows. If the shadow looks like a "drop shadow," it is too heavy. It should look like an "ambient glow."