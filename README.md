# jyu-wang.github.io

Personal academic and engineering homepage for **Jingyu Wang (王景钰)** — focused on Computer Vision, Edge Intelligence, and Hardware-Software Co-Design.

Live site (once GitHub Pages is enabled): **https://jyu-wang.github.io**

## Structure

```text
.
├── index.html                    # Semantic page layout (zero-build static HTML)
└── assets/
    ├── style.css                 # Light/dark editorial + Bento Grid design system
    ├── data.js                   # All bilingual (EN/ZH) portfolio data in one place
    ├── app.js                    # Theme, language toggle, BibTeX copy, Lightbox
    └── diagrams/                 # Vector architecture diagrams (replace anytime)
        ├── pub-adas-mtl.svg
        ├── pub-wsvad.svg
        └── sys-huishu.svg
```

## Quick Customization

1. **Add your portrait**: Place your photo at `assets/avatar.jpg` (square ratio, 400×400px or larger). Until then, the page renders a clean `JW` monogram badge automatically.
2. **Add your Academic CV**: Place your PDF at `assets/cv.pdf` and enable the CV button in `assets/app.js`.
3. **Update papers / projects / honors**: Edit `assets/data.js` directly — both English and Chinese fields are organized side by side.
4. **Replace diagrams with real figures**: Drop your paper figures or hardware photos into `assets/diagrams/` and update the image paths in `assets/data.js`.
