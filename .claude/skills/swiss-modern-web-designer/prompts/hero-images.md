# Image Generation Prompts for Swiss Modern Design

Tested prompts for generating hero images, textures, and visual assets that match the Swiss International Typographic Style aesthetic.

## General Principles

Swiss Modern visuals are defined by:
- **Geometric precision** over organic forms
- **Restraint** — one or two colors max, vast negative space
- **Mathematical structure** — grids, alignments, ratios visible in composition
- **Objective clarity** — no ambiguity, no noise, no decoration

## Hero Images

### Corporate SaaS Hero
**Prompt**: "Minimalist geometric composition, black lines on white background, precise grid structure, single blue accent line, international typographic style, Müller-Brockmann inspired, editorial quality, 16:9"
**Negative**: "colorful, busy, organic, handwritten, retro, neon, gradient, 3d render"
**Notes**: "editorial quality" and "Müller-Brockmann" are strong Swiss signals. Keep accent color mentions minimal — one color reference max.

### Abstract Grid Pattern
**Prompt**: "Geometric grid pattern, international typographic style, black and white, asymmetric composition, mathematical precision, negative space, modernist graphic design, vector quality, seamless pattern"
**Negative**: "colorful, vibrant, organic, hand-drawn, textured, grunge"
**Notes**: Works best at 1:1 for tiling. Add "seamless" for repeatable patterns.

### Developer Tool Hero
**Prompt**: "Abstract data visualization, minimal geometric shapes, dark background #0a0a0a, single blue accent #3b82f6, clean lines, technical precision, modern dashboard aesthetic, editorial"
**Negative**: "busy, cluttered, colorful, 3d, realistic, photographic"
**Notes**: Dark mode heroes work well with a single accent glow. Avoid "futuristic" — it pulls sci-fi.

### Fintech / Trust Hero
**Prompt**: "Minimalist architectural photograph, clean concrete and glass building, strong geometric lines, black and white with subtle blue tint, Swiss precision, editorial quality, shallow depth of field"
**Negative**: "warm, cozy, busy, people, text, logo, watermark"
**Notes**: Architecture photography aligns with Swiss values — geometric, objective, precise.

## Background Textures

### Subtle Dot Grid
**Prompt**: "Minimal dot grid pattern, light gray dots on white background, 8px spacing, technical drawing quality, blueprint feel, perfectly aligned, seamless tile"
**Negative**: "colorful, hand-drawn, organic, textured, noisy"
**Notes**: Best at 256x256 or 512x512 for CSS `background-repeat`.

### Paper Texture (Subtle)
**Prompt**: "Subtle white paper texture, very light grain, clean, minimal noise, almost pure white, high quality scan, neutral"
**Negative**: "yellowed, aged, crumpled, stained, lined, ruled"
**Notes**: Use at very low opacity (5-10%) over --swiss-white for tactile depth.

### Blueprint Grid
**Prompt**: "Technical blueprint grid, thin light blue lines on white, 12-column layout visible, architectural drawing style, precise, clean"
**Negative**: "hand-drawn, messy, dark, colored, annotated"
**Notes**: Vercel's "blueprint grid" aesthetic. Works as a subtle full-page background.

## UI Element Assets

### Placeholder Product Screenshot
**Prompt**: "Clean minimal SaaS dashboard screenshot, dark theme, data visualization charts, sidebar navigation, white text on dark background, modern UI, Figma quality mockup"
**Negative**: "realistic photo, busy, cluttered, Windows, old, dated"
**Notes**: Useful for hero sections showing "the product" without having an actual product.

### Abstract Data Visualization
**Prompt**: "Minimal line chart, single blue line on dark background, subtle grid, clean data visualization, no labels, no axes, just the elegant curve, vector quality"
**Negative**: "busy, 3d, colorful, bar chart, pie chart, infographic"
**Notes**: Works as a decorative element in dashboard or analytics contexts.

## Prompt Patterns That Work for Swiss Modern

| Pattern | Effect |
|---------|--------|
| "international typographic style" | Strong Swiss signal |
| "Müller-Brockmann inspired" | Geometric, grid-based |
| "editorial quality" | Clean, professional |
| "mathematical precision" | Ordered, aligned |
| "negative space" | Generous whitespace |
| "vector quality" | Clean edges, no artifacts |
| "modernist graphic design" | Mid-century Swiss poster style |
| "single [color] accent" | Restraint in palette |

## Prompt Patterns to AVOID

| Pattern | Why |
|---------|-----|
| "colorful" / "vibrant" | Breaks the restrained palette |
| "organic" / "natural" | Undermines geometric precision |
| "handwritten" / "hand-drawn" | Contradicts typographic discipline |
| "retro" / "vintage" | Pulls toward 70s/80s nostalgia, not Swiss |
| "futuristic" / "sci-fi" | Adds genre elements incompatible with objectivity |
| "3d render" / "realistic" | Swiss is flat, 2D, graphic |
| "busy" / "detailed" | Swiss is reductive, not additive |
| "gradient" (for UI elements) | Swiss uses flat, solid color |

## Color Guidance for Prompts

When specifying colors in prompts:
- **Light mode**: "black and white with single blue accent" or "monochrome with one blue element"
- **Dark mode**: "dark background #0a0a0a" + "single accent glow #3b82f6"
- Never ask for more than 2 colors — Swiss restraint is the point
- "High contrast" works; "subtle contrast" doesn't for Swiss
