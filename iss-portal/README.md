# 🛰️ ISS Experience Portal

> NASA Space Apps Challenge 2025 - Interactive web experience showcasing ISS sensory perspectives

## 🎯 About

The ISS Experience Portal is an immersive web application that brings two unique perspectives of life aboard the International Space Station:

1. **👁️ Cupola Vision 360°** - Experience breathtaking Earth views from the ISS cupola window
2. **🎈 NBL Zero-G Simulator** - Feel weightlessness like astronauts training in NASA's Neutral Buoyancy Lab
3. **📊 Earth Benefits Dashboard** - Discover the impact of ISS research on life on Earth

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Visit `http://localhost:5173` to see the app.

## 🛠️ Tech Stack

- **Build Tool**: Vite 7.1.7 (lightning-fast HMR)
- **Language**: Vanilla JavaScript (ES6+ modules)
- **3D Graphics**: Three.js v0.157.0 (Earth visualization, ISS orbit)
- **Animations**: GSAP v3.12.0 (smooth transitions)
- **Styling**: Pure CSS with design system (no frameworks)
- **APIs**: NASA EPIC, ISS Location, EONET Events

## 📁 Project Structure

```
iss-portal/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── navbar.js
│   │   └── button.js
│   ├── modules/         # Page modules
│   │   ├── landing.js
│   │   ├── cupola.js    (coming soon)
│   │   ├── nbl.js       (coming soon)
│   │   └── dashboard.js (coming soon)
│   ├── 3d/              # Three.js scenes
│   │   ├── earth.js     (coming soon)
│   │   └── nbl-sim.js   (coming soon)
│   ├── services/        # API services
│   ├── utils/           # Utilities
│   │   ├── constants.js # App constants
│   │   ├── dom.js       # DOM helpers
│   │   └── state.js     # State management
│   ├── styles/          # CSS design system
│   │   ├── variables.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── animations.css
│   │   └── components/
│   ├── router.js        # SPA routing
│   └── main.js          # App entry point
└── index.html           # HTML entry
```

## 🎨 Design System

Complete design system with:
- **Colors**: ISS Blue (#4A90E2), Cupola Green, NBL Purple
- **Typography**: DM Sans font family, 6 size scales
- **Spacing**: 4px base unit, 12 scales (4px - 120px)
- **Animations**: 10 keyframes (fade, orbit, glow, pulse, etc.)
- **Components**: Buttons, cards, badges, navbar

See `/design/DESIGN-SYSTEM.md` for full specifications.

## 🌟 Features

### Landing Page ✅
- Hero section with animated stars background
- Module cards with hover effects
- Responsive navigation with mobile menu
- Scroll indicator animation

### Cupola Vision 360° (In Progress)
- Interactive 3D Earth with realistic textures
- Real-time ISS orbit tracking
- Points of Interest (Aurora, Sahara, Amazon, Hurricanes)
- Climate data visualization

### NBL Zero-G Simulator (In Progress)
- Physics-based character controller
- 3 training missions:
  - Solar Panel Repair
  - Experiment Installation
  - Emergency Leak Repair
- Microgravity physics simulation

### Earth Benefits Dashboard (In Progress)
- Timeline visualization (2003-2025)
- Impact statistics (3000+ experiments, $75B+ economic impact)
- 3 impact categories: Health, Environment, Technology

## 📊 Data Sources

- **ISS Position**: `http://api.open-notify.org/iss-now.json`
- **NASA EPIC**: Earth Polychromatic Imaging Camera
- **EONET**: Earth Observatory Natural Event Tracker

## 🎮 Controls

### Cupola Module
- **Mouse drag**: Rotate Earth view
- **Scroll**: Zoom in/out
- **Click POI**: Show information overlay

### NBL Module
- **WASD**: Move character
- **Space**: Jump/Float
- **Mouse**: Look around
- **E**: Interact with objects

## 🏆 Hackathon Challenge

**NASA Space Apps Challenge 2025**
**Challenge**: "Leveraging Earth Observations for Informed Agricultural Decision Making"

This project demonstrates how ISS observations and research directly benefit life on Earth through:
1. Real-time Earth monitoring from the Cupola
2. Astronaut training that enables complex space missions
3. Tangible impacts on health, environment, and technology

## 📝 Development Status

- ✅ Project setup (Vite + dependencies)
- ✅ Complete CSS design system
- ✅ Core utilities (router, state, DOM helpers)
- ✅ Component library (navbar, buttons)
- ✅ Landing page module
- 🔄 Cupola Vision module (next)
- 🔄 NBL Simulator module
- 🔄 Dashboard module
- ⏳ API integration
- ⏳ Three.js Earth scene
- ⏳ Physics simulation
- ⏳ Production deployment

## 🤝 Contributing

This is a hackathon project. Feel free to fork and experiment!

## 📄 License

MIT License - Built for NASA Space Apps Challenge 2025

## 👨‍💻 Author

Built with 💙 during NASA Space Apps Challenge 2025

---

**Live Demo**: Coming soon!
**Design Gallery**: See `/design/index.html` for wireframes and mockups
