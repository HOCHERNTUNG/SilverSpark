---
name: Heritage Glow
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#534434'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#867461'
  outline-variant: '#d8c3ad'
  surface-tint: '#855300'
  primary: '#855300'
  on-primary: '#ffffff'
  primary-container: '#f59e0b'
  on-primary-container: '#613b00'
  inverse-primary: '#ffb95f'
  secondary: '#416656'
  on-secondary: '#ffffff'
  secondary-container: '#c3ecd7'
  on-secondary-container: '#476c5b'
  tertiary: '#6e595a'
  on-tertiary: '#ffffff'
  tertiary-container: '#c4abab'
  on-tertiary-container: '#513f3f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffddb8'
  primary-fixed-dim: '#ffb95f'
  on-primary-fixed: '#2a1700'
  on-primary-fixed-variant: '#653e00'
  secondary-fixed: '#c3ecd7'
  secondary-fixed-dim: '#a8cfbc'
  on-secondary-fixed: '#002115'
  on-secondary-fixed-variant: '#294e3f'
  tertiary-fixed: '#f8dcdc'
  tertiary-fixed-dim: '#dbc0c0'
  on-tertiary-fixed: '#261818'
  on-tertiary-fixed-variant: '#554243'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0.02em
  caption:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is crafted for Singapore’s silver generation, focusing on dignity, legibility, and warmth. It balances the precision of modern productivity tools with a soft, human-centric aesthetic inspired by traditional archival materials and communal spaces.

The visual style is **Corporate Modern with a Tactile twist**. It utilizes high-quality typography and generous whitespace to reduce cognitive load. Surfaces are defined by soft, pillowy depth rather than harsh lines, creating a safe digital environment that feels more like a physical scrapbook than a technical database. The emotional response should be one of calm reflection and effortless contribution.

## Colors

The palette is anchored in a "Golden Hour" theme, symbolizing the richness of community history.

- **Primary (Warm Gold):** Reserved for "Sparks"—the active touchpoints of the UI. It is used for primary actions and highlighting key memories.
- **Secondary (Sage Green):** Used for growth-oriented content, such as new story additions or wellness-related categories.
- **Tertiary (Terracotta):** Used for heritage and historical categories, providing a soft, earthy contrast.
- **Background & Surface:** A layered approach using a cream base to reduce the harsh blue-light glare common in pure white interfaces. Deep Charcoal provides maximum contrast for text readability, adhering to AAA accessibility standards where possible.

## Typography

This design system prioritizes readability above all else. **Inter** is used for its exceptional clarity and modern feel. 

Headings are intentionally large to create a clear visual hierarchy for older eyes. Line heights are increased (1.5x minimum for body text) to prevent "crowding." Avoid using weights below 400 for any functional text. Interaction labels (buttons, links) should always be in a semi-bold weight to ensure they are perceived as actionable elements.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid with expansive margins**. This keeps content centered and prevents eye strain caused by long line lengths.

- **Desktop:** 12-column grid, 1200px max-width, with 24px gutters.
- **Tablet:** 8-column grid with 40px side margins to ensure comfortable handheld grip without accidental touches.
- **Mobile:** 4-column grid with 20px side margins.

Spacing follows an 8px rhythmic scale. Use "Generous Whitespace" as a functional tool: leave at least 40px between distinct content sections to help users focus on one task at a time.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layers** and **Ambient Shadows**. 

The background uses the soft cream tone, while primary interactive content resides on white surface cards. To evoke a "human" and tactile feel, cards use a multi-layered shadow technique: a very soft, diffused gray shadow (15% opacity, 30px blur) combined with a subtle 1px border in a slightly darker cream tone. This makes elements appear "lifted" and touchable without being visually aggressive. Background blurs are used sparingly on navigation overlays to maintain context while focusing on the active task.

## Shapes

The shape language is extremely approachable, leaning into large radii that mimic physical cards or stationery.

- **Standard Elements (Buttons, Inputs):** 12px radius.
- **Primary Containers (Cards):** 24px minimum radius.
- **Featured Elements (Today's Spark):** 32px radius to signify importance and "softness."
- **Icons:** Always use rounded variants (e.g., Lucide-style with rounded caps) to maintain the friendly visual language.

## Components

### Buttons
Primary buttons use the Warm Gold (#F59E0B) with Charcoal text for maximum visibility. They should have a minimum height of 56px to ensure a large hit-target for older users. Secondary buttons use a Sage Green tint with a 1px border.

### Cards
Cards are the primary vehicle for "Community Memories." They must feature a 24px corner radius and a subtle shadow. When used for "Stories," cards should prioritize a large image area followed by a high-contrast headline.

### Input Fields
Inputs should be large (56px height) with a light gray border (#E5E7EB) that thickens to 2px Primary Gold on focus. Use placeholder text sparingly; instead, rely on persistent, large labels.

### Today's Spark
A unique featured component: a full-width card with a gradient background using the Sage and Gold palette, acting as the daily centerpiece for the community.

### Lists
Lists should have high vertical padding (16px - 24px per item) with a subtle divider line. Icons in lists should be enclosed in soft-colored circles (Sage or Terracotta) to serve as visual anchors.