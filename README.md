# Moolamattom — Idukki, Kerala (PIN 685589)

A modern, mobile-first showcase website for **Moolamattom**, nestled beneath the misty foothills of Nadukani in Kerala's Western Ghats (~22 km from Thodupuzha).

## Features

- **Hero Banner**: Atmospheric full-width overview with quick-jump navigation (`Explore Highlights`, `Getting There`, `Local Info`) and key regional indicators.
- **About Moolamattom**: Geographic & seasonal overview of Arakulam Panchayat, Nadukani foothills, and the Thodupuzha–Idukki corridor.
- **Highlights & Landmarks**: Category-filtered cards featuring the **780 MW Moolamattom Underground Hydro Power Station**, Nadukani Hills & Pavilion, Thodupuzha River & Tailrace banks, and Ilaveezhapoonchira.
- **Getting There & Quick Facts**: PIN code (`685589`), live IST (`Asia/Kolkata`) local clock, road/rail/air connectivity, and a dual-mode **Interactive Valley Map Explorer** (custom topographic waypoint map + live OpenStreetMap embed toggle).
- **Photo Gallery & Community Form**: Filterable photo gallery with keyboard-accessible lightbox (`Esc`, `ArrowLeft`, `ArrowRight`) and a validated visitor/community inquiry form.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Run with Docker

Build and start the production Nginx container on `http://localhost:8080`:

```bash
docker build -t moolamattom-web .
docker run -d --name moolamattom-web -p 8080:80 moolamattom-web
```

Or using Docker Compose:

```bash
docker compose up -d --build
```

## Customizing Content & Theme

The project is intentionally modular so updates take seconds:

- **Copy, Facts, Landmarks & Gallery**: Edit [src/data/moolamattom.js](src/data/moolamattom.js)
- **Color Palette, Fonts & Spacing**: Edit CSS custom properties in [src/styles/tokens.css](src/styles/tokens.css)
- **Local Images**: Replace files in `public/images/` and update paths in [src/data/moolamattom.js](src/data/moolamattom.js)
- **Section Components**: Modular files under `src/components/` (`Hero.jsx`, `About.jsx`, `Highlights.jsx`, `GettingThere.jsx`, `InteractiveMap.jsx`, `Gallery.jsx`, `CommunityContact.jsx`, `Footer.jsx`)

## Image Credits

Regional photography in `public/images/` includes generated editorial visuals alongside verified Creative Commons photographs from Wikimedia Commons:

- `landmark-river.jpg`: Thodupuzha River by Rainer Halama (CC BY-SA 4.0)
- `gallery-malankara.jpg`: Morning view of Malankara Dam reservoir from Kudayathoor by Jeevan Jose (CC BY-SA 4.0)
- `gallery-monsoon.jpg`: Malankara Reservoir, Idukki, Kerala by Timothy A. Gonsalves (CC BY-SA 4.0)
- `gallery-vista.jpg`: Ilaveezha Poonchira overlooking the valley by Vis M (CC BY-SA 4.0)
