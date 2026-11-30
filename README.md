# Industrix — Industrial Solutions Landing Page

Next.js 16 (App Router) + Tailwind CSS v4 landing page built from the "Powering A Brighter Tomorrow" design.
It has no animation libraries. All motion comes from CSS keyframes, an `IntersectionObserver` and animated SVGs.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Folder structure

```
app/
  layout.tsx        fonts (Montserrat + Inter), metadata, favicon
  page.tsx          puts every section together in order
  globals.css       theme colours, animation keyframes, .reveal scroll animation
components/         one file per section, plus shared helpers
data/industrix.json all text content and image paths (sections -> variants)
data/index.ts       typed `site` object + Industrix*Data types (typeof the JSON)
public/images/      every image (all local, nothing remote)
```

## Components

| Component | File | Animation used |
|---|---|---|
| Navbar | `components/Navbar.tsx` | Glass/blur background after scrolling, active-link underline that follows scroll position, shine sweep on "Get a Quote", sliding mobile menu |
| Hero | `components/Hero.tsx` | Headline slide-in (`animate-slide-left`), orange underline grow (`animate-underline`), fade-up text and buttons, slow Ken Burns zoom on the background |
| Stats + Marquee | `components/Stats.tsx` | Number count-up (`Counter`), zoom reveal, infinite marquee that pauses on hover |
| About + Services | `components/About.tsx` | Image and text slide in from left/right, floating badge (`animate-float`), service cards lift, colour-fill and icon spin on hover |
| Gallery | `components/Gallery.tsx` | Filter tabs, staggered fade-up grid, image zoom on hover, lightbox (Esc and arrow keys work) |
| Projects | `components/Projects.tsx` | Alternating left/right reveal, animated progress bars, image zoom |
| Testimonials | `components/Testimonials.tsx` | 3-card carousel with the centre card highlighted (orange border, larger), cards slide and scale, left/right arrows, dots, autoplay every 5 s (pauses on hover), swipe on mobile |
| FAQ | `components/FAQ.tsx` | Accordion with smooth height (grid-rows) and rotating + icon |
| Contact (Get a Quote) | `components/Contact.tsx` | Reveal and success message. The form only works in the browser; connect `onSubmit` to your API |
| Footer | `components/Footer.tsx` | Night refinery background with slow zoom, orange/blue swooshes, columns reveal one after another, social icons lift and turn orange, service icons grow on hover |

Shared helpers:

- `components/Reveal.tsx` animates content in on scroll (`from="up" | "left" | "right" | "zoom"`, plus `delay`).
- `components/Counter.tsx` counts a number up when it comes into view.
- `components/SectionHeading.tsx` is the eyebrow, title and highlight heading used in every section.
- `components/Icon.tsx` holds the inline SVG icon set.

## Images (`public/images`)

Every image is a local SVG that animates on its own: the CSS animation lives inside the SVG file.

| File | Used in | Built-in animation |
|---|---|---|
| `logo-mark.svg` | Navbar, Footer, favicon | Gear rotates |
| `hero-power-plant.svg` | Hero background, Gallery | Steam rising from the cooling towers, chimney smoke, blinking red beacons, twinkling plant lights, drifting clouds, pulsing sun glow, shimmering water reflections |
| `about-engineer.svg` | About | Gears turn, tablet bobs, lights twinkle |
| `gallery-solar-farm.svg` | Gallery, Projects | Sun pulses, panels shine |
| `gallery-wind-farm.svg` | Gallery, Projects, FAQ | Turbine blades spin |
| `gallery-substation.svg` | Gallery, Projects | Power flows along the lines, sparks twinkle |
| `gallery-refinery.svg` | Gallery, Contact background | Lights twinkle, reflections shimmer |
| `gallery-hydro-dam.svg` | Gallery, Projects | Water falls, mist, waves |
| `gallery-pipeline.svg` | Gallery | Flow along the pipe, pump-jack rocks |
| `testimonial-refinery-bg.svg` | Testimonials background (top right) | Lights twinkle, beacons blink, clouds drift |
| `testimonial-skyline.svg` | Testimonials (faint skyline, bottom left) | Lights twinkle |
| `testimonial-wave.svg` | Testimonials (navy + orange bottom wave) | — |
| `client-michael.svg`, `client-sarah.svg`, `client-david.svg`, `client-ananya.svg`, `client-rajesh.svg` | Testimonial cards (engineer portraits) | — |
| `footer-refinery.svg` | Footer background (top right) | Lights twinkle, beacons blink, clouds drift, reflections shimmer |
| `footer-waves.svg` | Footer orange + blue swooshes | — |
| `wave-divider.svg` | Spare section divider | — |
| `design-reference.webp` | Not used on the page (the original design screenshot, kept for reference) | — |

To use real photos instead, put `.jpg`/`.webp` files in `public/images` and change the paths in `data/industrix.json`.

## Animation utilities (in `app/globals.css`)

`animate-fade-up`, `animate-fade-in`, `animate-slide-left`, `animate-float`, `animate-shine`, `animate-marquee`,
`animate-ken-burns`, `animate-underline`, plus the `.reveal` / `.is-visible` scroll classes.
All motion turns off when the visitor's system is set to `prefers-reduced-motion`.
