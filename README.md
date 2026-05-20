# Velocity Spares — Real Photo Premium E-Commerce Prototype

A no-build, mobile-first automotive spare-parts e-commerce UI prototype.

## How to run

1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Keep your internet connection on to load the real Pexels automotive photos.

No `npm install` is required.

## What is included

- Premium dark cyber-mechanic UI
- Real automotive photography via Pexels CDN
- Scroll-reactive hero with floating/exploding part chips
- Touch/drag 360-style product inspection viewer
- Double-click / Macro Zoom product viewer
- Mobile bottom-sheet My Garage selector
- Verified-fit product listing page
- Search and category filters
- Quick add-to-cart interactions
- Sticky add-to-cart bottom bar
- Browser geolocation demo for nearby fitment centers
- SVG fallback assets if photos cannot load

## File structure

```text
velocity-spares-realdev/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── main.css
    ├── js/
    │   └── app.js
    └── local/
        ├── brake-rotor.svg
        ├── turbo.svg
        ├── suspension.svg
        ├── exhaust.svg
        ├── filter.svg
        ├── engine.svg
        └── car-silhouette.svg
```

## Image notes

The real photos are loaded from Pexels image CDN URLs. If a client's PC is offline, the page will still run and show local SVG fallback visuals, but real photos need internet.

Photo sources used include Pexels automotive/engine images by Javier Captures The World, Denniz Futalan, Introspective Design, Herbert Santos, and Leif Bergerson as surfaced from Pexels pages.
