# Hero Earth Background - Landing Page Enhancement

## Overview
Added a stunning 3D animated Earth background to the landing page hero section, creating an immersive visual experience where the main title and content appear over a rotating Earth.

## Implementation

### New Files Created

#### `src/3d/hero-earth.js`
A dedicated class for rendering the 3D Earth background with the following features:

**Visual Components:**
- 🌍 **Realistic Earth**:
  - High-resolution NASA textures (2048px)
  - Bump mapping for surface detail
  - Specular mapping for ocean reflections
  - 23.5° axial tilt (like real Earth)

- ☁️ **Cloud Layer**:
  - Separate transparent layer above Earth
  - Rotates slightly faster for realistic wind effect
  - 40% opacity for subtle atmosphere

- ✨ **Starfield**:
  - 2000 procedurally generated stars
  - Color variation (white, blue, yellow)
  - Subtle rotation for depth

- 💡 **Realistic Lighting**:
  - Directional sunlight (from right)
  - Ambient lighting
  - Blue rim light for atmospheric effect

**Animations:**
- Earth rotates slowly on Y-axis (0.05 speed)
- Clouds rotate 20% faster than Earth
- Subtle camera drift for dynamic feel
- Starfield rotates very slowly

**Performance:**
- Alpha transparency for layering over background
- Pixel ratio limited to 2 for performance
- Responsive design with resize handling
- Proper cleanup on navigation

### Modified Files

#### `src/modules/landing.js`
- Imported `HeroEarth` class
- Added `initHeroEarth()` function to initialize 3D scene
- Added `cleanupLanding()` export for proper resource disposal
- Added `.hero-earth-background` container to hero section

#### `src/styles/modules/landing.css`
**New Styles:**
- `.hero-earth-background`: Full-screen positioned container with 60% opacity
- `.landing-hero::before`: Dark radial gradient overlay for text readability
- `.hero-title`: Enhanced with blue glow text-shadow and decorative underline
- `.hero-subtitle`: Added text shadow for better legibility
- `.hero-stars`: Reduced opacity to 40% to let Earth be prominent

**Visual Effects:**
- Text now has subtle blue glow matching ISS theme
- Radial gradient overlay darkens edges
- Decorative line under main title
- All text has shadows for readability over dynamic background

#### `src/router.js`
- Added `cleanupHandlers` storage
- Modified `on()` method to accept optional cleanup function
- Modified `navigate()` to call cleanup before route change
- Prevents memory leaks from lingering 3D scenes

#### `src/main.js`
- Changed from `initRouter()` to direct `router.on()` calls
- Registered `cleanupLanding` cleanup handler for home route
- Ensures Earth animation stops when navigating away

## Visual Result

### Layout Stack (bottom to top):
1. **3D Earth Background** (z-index: 0, opacity: 0.6)
2. **CSS Stars** (z-index: 1, opacity: 0.4)
3. **Dark Gradient Overlay** (pseudo-element, z-index: 1)
4. **Hero Content** (z-index: 2)

### Effect:
- Earth rotates majestically behind text
- Text remains perfectly readable with shadows and overlay
- Blue glow on title matches ISS/space theme
- Clouds drift over Earth surface
- Stars add depth in background
- Camera subtly drifts for dynamic feel

## Technical Details

### Textures Used:
- `earth_atmos_2048.jpg` - Main Earth texture
- `earth_normal_2048.jpg` - Bump map for terrain
- `earth_specular_2048.jpg` - Specular map for oceans
- `earth_clouds_1024.png` - Cloud layer

### Performance Considerations:
- Canvas rendering only when on landing page
- Proper disposal prevents memory leaks
- Pixel ratio capped at 2x
- Alpha blending for seamless integration

### Browser Compatibility:
- Uses Three.js (already in project)
- WebGL-enabled browsers
- Graceful degradation (falls back to CSS stars if WebGL unavailable)

## User Experience

### Before:
- Static background with CSS star particles
- Text over dark background
- Simple and functional

### After:
- Dramatic rotating Earth backdrop
- Immersive space environment
- Professional, NASA-quality presentation
- Text "floats" over Earth view
- Creates immediate emotional impact

## Educational Value

Students can learn:
- How to integrate Three.js into SPA architecture
- Proper resource management in web apps
- Layering 3D content with HTML/CSS
- Creating cinematic UI effects
- Router lifecycle management

## NASA Space Apps Challenge Alignment

This enhancement directly supports the challenge goals:
- ✅ **Inspiration**: Creates awe and wonder about Earth from space
- ✅ **Education**: Shows Earth as astronauts see it
- ✅ **Professional Quality**: NASA-grade visual presentation
- ✅ **Engagement**: Captures attention immediately

The rotating Earth sets the perfect tone for the entire ISS experience, making users feel like they're about to embark on a space journey.
