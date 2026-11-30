# PhantomLayer

> Accessing layer... Scanning identity... Welcome to PhantomLayer.

**Minimal navigation. Maximum immersion.**

PhantomLayer is an interactive, terminal-inspired website dedicated to **ethical hacking and vulnerability research**. It serves as a personal cyber portfolio: a manifesto, an archive of notes, and a set of verified links to my public footprint.

**Live site:** [phantom-layer.vercel.app](https://phantom-layer.vercel.app/)

---

## Overview

The site is built around a single idea: a dark, immersive "layer" you enter rather than a page you scroll. A boot-style intro leads into the main content, with deliberately minimal navigation.

## live demo

- **Website:** [phantom-layer.vercel.app](https://phantom-layer.vercel.app/)


### Sections

| Section | Description |
| --- | --- |
| **Home** | Terminal-style intro and the **Enter the Layer** call to action |
| **Manifesto** | The philosophy and mindset behind the project |
| **Archive** | Cyber notes and written work |
| **Links** | Identity and verified endpoints: GitHub, LinkedIn, website |

## Tech Stack

- **HTML5**: semantic page structure
- **CSS3**: custom styling and visual atmosphere
- **JavaScript (Vanilla JS)**: interactivity, no frameworks or dependencies
- **Vercel**: hosting and deployment

## Project Structure

```
PhantomLayer/
├── index.html    # Landing page: intro, entry point and links
├── blog.html     # Manifesto and Archive sections
├── script.js     # Interactivity and behavior
└── style.css     # Styling
```

## Run Locally

No build step and no dependencies are needed.

```bash
# Clone the repository
git clone https://github.com/ghaithrb/PhantomLayer.git
cd PhantomLayer

# Option 1: open directly in your browser
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows

# Option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

The project is a static site and is deployed on [Vercel](https://vercel.com/). Pushing to the main branch triggers a new production deployment.

## Links

- **GitHub:** [github.com/ghaithrb](https://github.com/ghaithrb)
- **LinkedIn:** [Riabi Ghaith](https://www.linkedin.com/in/riabi-ghaith-2a1b09316)

## Author

**Ghaith Riabi** ([@ghaithrb](https://github.com/ghaithrb)): Computer Engineering student with a background in networking, cybersecurity and telecommunications.

---

*Built for learning, curiosity and responsible security research.*
