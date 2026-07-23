# Lightcube Design Website

A self-hosted recreation of the [Lightcube Design Wix site](https://lightcubedesign.wixstudio.com/lightcubedesign), built with clean HTML, CSS, and JavaScript — no Wix dependency.

## Features

- **Faithful recreation** of the original Wix site layout, content, and branding
- **Enhanced UX** with scroll animations, auto-playing campaign carousel, and smooth interactions
- **Fully responsive** — works on desktop, tablet, and mobile
- **Fast & lightweight** — no frameworks, no build step required
- **Accessible** — semantic HTML, ARIA labels, keyboard navigation

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, campaigns, journey, values, solutions, collaborations, contact |
| Works | `works.html` | Portfolio showcase |
| About | `about.html` | Company story and values |
| Insights | `insights.html` | Blog-style thought leadership |
| Contact | `contact.html` | Contact form and details |

## Quick Start

Open `index.html` in a browser, or run a local server:

```bash
# Python
python3 -m http.server 8080

# Node.js (if npx is available)
npx serve .
```

Then visit `http://localhost:8080`

## Project Structure

```
LightCube/
├── index.html          # Home page
├── works.html          # Portfolio
├── about.html          # About us
├── insights.html       # Blog/insights
├── contact.html        # Contact page
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # Interactions & animations
└── assets/
    └── images/         # Logo, hero, campaigns, client logos
```

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#171717` | Primary dark background |
| Accent | `#F93543` | CTAs, highlights, links |
| Text | `#FFFFFF` | Primary text |
| Muted | `#A2A2A2` | Secondary text |

## Customization

- **Colors**: Edit CSS variables in `:root` at the top of `css/styles.css`
- **Content**: Update text directly in the HTML files
- **Images**: Replace files in `assets/images/`
- **Form**: Connect `js/main.js` form handler to your backend or email service

## Deployment

Deploy to any static hosting:

- **Netlify** — drag & drop the folder
- **Vercel** — `vercel deploy`
- **GitHub Pages** — live at [lightcube-design.github.io/LightCubeDesign](https://lightcube-design.github.io/LightCubeDesign/)
- **Any web server** — upload files via FTP/SFTP

## License

© 2026 Lightcube Design. All rights reserved.
