# Nano Banana Prompts for Swiss Modern Design

Tested prompts for generating Swiss Modern visual assets using Nano Banana and similar image generation tools.

## Configuration Notes

**Best models for Swiss Modern**: Photographic or Digital Art modes produce the cleanest results. Avoid Anime, 3D Render, or Fantasy modes.

**Aspect ratios**:
- Hero images: 16:9 or 21:9
- Background patterns: 1:1 (for tiling)
- OG images: 1200x630 (approximately 1.9:1)
- Mobile heroes: 9:16

## Tested Prompts

### 1. Geometric Grid Hero (Light)

**Prompt**: "Minimalist geometric composition, thin black lines forming a precise 12-column grid on pure white background, single blue accent line at column 4, international typographic style, Müller-Brockmann poster influence, vector quality, editorial, no text"

**Aspect**: 16:9
**Style**: Digital Art
**Quality**: HD

**Result**: Clean grid composition with strong Swiss character. The "single blue accent line" anchors the visual without breaking restraint.

---

### 2. Dark Mode Abstract (Developer Tool)

**Prompt**: "Abstract minimal composition on dark background hex 0A0A0A, single electric blue glow hex 3B82F6, geometric shapes, thin precise lines, data visualization aesthetic, no text, modern tech, editorial quality"

**Aspect**: 16:9
**Style**: Digital Art

**Result**: Works for dark-mode hero sections. The hex color hints help maintain exact brand consistency.

---

### 3. Swiss Poster Style (Brand)

**Prompt**: "Swiss international typographic style poster, bold geometric shapes, red circle on white background, asymmetric composition, strong negative space, Armin Hofmann inspired, modernist graphic design, print quality"

**Aspect**: 3:4
**Style**: Digital Art

**Result**: Strong brand imagery rooted in the original Swiss tradition. Good for about pages or brand story sections.

---

### 4. Dot Grid Background Pattern

**Prompt**: "Perfectly regular dot grid pattern, tiny light gray circles on white background, evenly spaced at 16px intervals, technical precision, minimal, seamless tileable pattern, vector quality"

**Aspect**: 1:1
**Style**: Digital Art

**Result**: Subtle background texture. Tile at low opacity (5-15%) with CSS `background-repeat: repeat`.

---

### 5. Architecture Photography (Trust)

**Prompt**: "Minimalist architectural photography, clean geometric concrete building facade, strong parallel lines, black and white with very subtle blue tint, Swiss precision, shallow depth of field, editorial quality, Vitra Design Museum aesthetic"

**Aspect**: 16:9
**Style**: Photographic
**Quality**: HD

**Result**: The "Vitra Design Museum" reference pulls strongly Swiss architectural aesthetic. Good for fintech/enterprise hero sections.

---

### 6. Data Visualization Abstract

**Prompt**: "Abstract single line chart, smooth gentle curve, blue line on dark background, subtle grid of thin gray lines, minimal data visualization, no labels no text no axes, elegant mathematical curve, clean"

**Aspect**: 16:9
**Style**: Digital Art

**Result**: Decorative chart element for dashboard contexts. The "no labels no text no axes" directive keeps it abstract.

---

### 7. Typography Specimen

**Prompt**: "Typography specimen layout, the word 'Aa' in large Helvetica-style letterform, black on white, extreme close-up showing letter anatomy, professional type design, editorial quality, clean"

**Aspect**: 1:1
**Style**: Digital Art

**Result**: Good for about/design pages or as an accent image alongside typography discussion.

---

## What Works / What Doesn't

### Strong Swiss Signals
- "international typographic style" — the best single phrase
- "Müller-Brockmann" or "Armin Hofmann" — specific designers as style anchors
- "editorial quality" — clean, professional output
- "vector quality" — sharp edges, no artifacts
- "mathematical precision" — ordered, geometric
- "negative space" — generous emptiness
- "single [color] accent" — palette restraint
- "no text" — prevents generated text artifacts

### Avoid These
- "colorful" / "vibrant" / "rainbow" — breaks the 2-3 color rule
- "organic" / "flowing" / "natural" — Swiss is geometric
- "handwritten" / "brush" / "calligraphy" — wrong typography language
- "retro" / "vintage" — pulls nostalgic, not Swiss
- "futuristic" / "sci-fi" / "cyber" — wrong genre entirely
- "busy" / "detailed" / "complex" — Swiss is reductive
- "gradient" — Swiss uses flat, solid color (exception: photography)
- "3d render" / "realistic" — Swiss is flat graphic design

### Recovery Strategies
If the output is too busy: add "extreme negative space, 70% white space"
If colors are wrong: specify hex codes directly ("hex 0066FF")
If too illustrative: add "graphic design, not illustration"
If text appears: add "no text, no letters, no words, no typography"
