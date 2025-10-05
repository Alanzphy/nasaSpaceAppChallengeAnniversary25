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

## 🌐 Deployment

### Deploy to Netlify

This project is ready to deploy to Netlify with zero configuration:

```bash
# Option 1: Deploy via Netlify Dashboard
# 1. Push code to GitHub
# 2. Go to https://app.netlify.com/
# 3. Click "Add new site" → "Import from Git"
# 4. Select repository and configure:
#    - Base directory: iss-portal
#    - Build command: npm run build
#    - Publish directory: iss-portal/dist

# Option 2: Deploy via Netlify CLI
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

See [`DEPLOYMENT_GUIDE.md`](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

The project includes:
- ✅ `netlify.toml` - Netlify configuration with SPA routing
- ✅ Optimized build process
- ✅ Automatic HTTPS and CDN
- ✅ Cache headers for assets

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
- ✅ Landing page module with 3D Earth background
- ✅ Cupola Vision module (100%)
  - ✅ Interactive 3D Earth with NASA textures
  - ✅ Real-time ISS orbit with 51.6° inclination
  - ✅ Detailed ISS satellite model
  - ✅ POI markers (Aurora, Amazon, Sahara, etc.)
- ✅ NBL Simulator module (100%)
  - ✅ Zero-G physics simulation
  - ✅ Space environment with starfield
  - ✅ Electromagnetic boots with friction
  - ✅ Interactive training objects
- ⏳ Dashboard module (planned)
- ✅ **Production deployment ready**

## 🌟 Recent Updates

### Version 1.0 (October 2025)
- ✨ Added 3D rotating Earth to landing page hero
- 🛰️ Implemented realistic ISS orbital mechanics (51.6° inclination)
- 🎨 Enhanced ISS model with solar panels and antenna
- 🌌 Transformed NBL to space environment
- � Fixed ISS orbit animation (now completes full trajectory)
- 📱 Optimized for production deployment

---

**Live Demo**: Deploy to see it live!
**Repository**: https://github.com/Alanzphy/nasaSpaceAppChallengeAnniversary25
