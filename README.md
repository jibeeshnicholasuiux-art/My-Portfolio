# Tanuja — Product Designer Portfolio Website

A bespoke, handcrafted portfolio website recreating the whimsical, clean, and modern design.

## Features Built
- **Header & Navigation Bar**:
  - Left-aligned navigation pills (`Work` [active], `About`)
  - Midnight navy CTA button: `Let's talk ↗` with diagonal arrow micro-interaction
- **Hero Section**:
  - Handwritten intro: *"Hi, I am Jibeesh Nicholas Product Designer @ [Codewave]"* in a single line with custom marker highlight
  - Bold, punchy typography: *"Solving real problems with AI. Crafting stories that connect."* in **Bricolage Grotesque**
  - Two narrative paragraphs with clean vertical spacing
  - Primary CTA pill: `Explore my work` (smoothly scrolls to the Work section)
  - Illustrated profile portrait with floating motion and interactive `Feed me code` easter egg
- **Work Section**:
  - Section heading: `Work` in bold Bricolage Grotesque
  - 3-Column responsive card grid with vibrant custom backgrounds (Yellow, Pink, Coral Orange)
  - Project Cards:
    - **01: FOX Icons: Built to scale**
    - **02: Making Icons searchable**
    - **03: Template Validator**
  - Interactive circular `↗` arrow button on each card with smooth hover transitions
  - Modular project thumbnail containers ready for custom images
- **About Section**:
  - Left visual: Golden-yellow organic flower badge backdrop with smooth rotating text ring (*"Craft • Eat • Create • Explore • Cook • Craft • Decorate • Chill • Sleep • Repeat •"*) surrounding your illustrated profile portrait
  - Right narrative:
    - Uppercase category tag: `ABOUT`
    - Large expressive headline: *"A little about me."* in Bricolage Grotesque
    - Philosophical lead: *"I have a soft spot for complicated problems, and making them feel simple.."*
    - Comprehensive bio highlighting your product design journey
    - Golden yellow CTA pill: `Resume` (opens `JIBEESH_NICHOLAS_LATEST.pdf` in a new tab)
  - Fully integrated with the top navigation (`About` pill smoothly scrolls directly to this section)
- **Footer Section**:
  - Expressive headline: *"Let's make something matter."* in Bricolage Grotesque
  - Vibrant social/contact pill buttons:
    - ✉️ **Email** (`jibeeshnicholas.uiux@gmail.com`)
    - 💼 **LinkedIn** (`https://www.linkedin.com/in/jibeesh-nicholas-b17803217/`)
  - Bottom bar with credit *"Vibe coded. Designer approved. Made with <3"* and interactive **Back to top ↑** button
  - Seamless smooth scrolling from the header's *"Let's talk ↗"* button straight to the footer
- **Paper Aesthetic**:
  - Warm cream canvas background with subtle dotted grid notebook pattern
  - Fully responsive on desktop, tablet, and mobile devices

## How to Run
Simply open `index.html` in your favorite web browser, or run a local server:
```bash
npm start
```
Then visit [http://localhost:3000](http://localhost:3000).

## Project Structure
```
New Portfolio/
├── index.html            # Main semantic HTML structure
├── css/
│   └── style.css         # Custom typography, dotted grid, layout & animations
├── js/
│   └── main.js           # Navigation, interactivity, and easter eggs
├── assets/
│   └── images/
│       ├── avatar.png           # Scalloped floral girl logo
│       ├── profile-image.png    # Illustrated profile portrait
│       └── codewave-logo-black.png # Clean black Codewave logo
├── package.json          # Zero-dependency local server script
└── README.md
```

