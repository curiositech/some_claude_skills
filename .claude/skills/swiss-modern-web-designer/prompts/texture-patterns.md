# Background Texture & Pattern Prompts

Prompts for generating subtle background textures and patterns that complement Swiss Modern design. These are meant to be used at very low opacity (3-15%) as page or section backgrounds.

## Dot Grid (The Vercel Pattern)

**Prompt**: "Perfect uniform dot grid, tiny gray circles evenly spaced on white background, mathematical precision, 8px grid spacing, seamless tileable, vector quality, minimal, blueprint feel"
**Aspect**: 1:1 (256x256 or 512x512)
**CSS usage**:
```css
.dot-grid-bg {
  background-image: url('dot-grid.png');
  background-repeat: repeat;
  background-size: 32px 32px;
  opacity: 0.08;
}
```

## Line Grid (Architectural)

**Prompt**: "Thin precise gray lines forming a regular grid on white background, hairline weight, 12-column layout implied, technical drawing quality, seamless tileable, minimalist, clean"
**Aspect**: 1:1

## Noise Texture (Paper Feel)

**Prompt**: "Very subtle white paper grain texture, almost imperceptible noise, clean minimal surface, high quality paper scan, neutral warm white, seamless"
**Aspect**: 1:1
**CSS usage**:
```css
.paper-bg {
  background-image: url('noise.png');
  background-repeat: repeat;
  opacity: 0.04;
  mix-blend-mode: multiply;
}
```

## CSS-Only Alternatives (No Image Generation Needed)

For many Swiss Modern projects, CSS-only patterns are preferable — zero network requests, pixel-perfect, and infinitely scalable:

```css
/* Dot grid */
.swiss-dots {
  background-image: radial-gradient(circle, var(--swiss-silver) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Line grid (vertical) */
.swiss-lines {
  background-image: repeating-linear-gradient(
    90deg,
    var(--swiss-silver) 0,
    var(--swiss-silver) 1px,
    transparent 1px,
    transparent
  );
  background-size: calc(100% / 12) 100%;
}

/* Cross grid */
.swiss-cross {
  background-image:
    repeating-linear-gradient(0deg, var(--swiss-silver) 0, var(--swiss-silver) 1px, transparent 1px, transparent),
    repeating-linear-gradient(90deg, var(--swiss-silver) 0, var(--swiss-silver) 1px, transparent 1px, transparent);
  background-size: 24px 24px;
}
```
