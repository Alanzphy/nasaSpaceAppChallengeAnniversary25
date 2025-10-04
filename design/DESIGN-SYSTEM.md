# 🎨 ISS Experience Portal - Design System & Specifications

## 📱 Design Overview

Este documento contiene todas las especificaciones de diseño, sistema de colores, tipografía y componentes para el proyecto ISS Experience Portal.

---

## 🎨 Color Palette

### Primary Colors
```
ISS Blue (Primary):     #4A90E2
ISS Blue Dark:          #357ABD
ISS Blue Light:         #60A5FA
```

### Secondary Colors
```
Cupola Green:           #10b981  (Earth/Environment)
NBL Purple:             #8B5CF6  (Zero-G/Training)
Alert Red:              #ef4444  (Alerts/Warnings)
Warning Orange:         #f59e0b  (Caution)
```

### Neutral Colors
```
Background Dark:        #0a0e27  (Main background)
Background Medium:      #0f1729  (Secondary background)
Surface:                #1a2332  (Cards/Panels)
Border:                 #2d3748  (Borders/Dividers)

Text Primary:           #ffffff  (Headings/Important)
Text Secondary:         #94A3B8  (Body text)
Text Tertiary:          #64748B  (Captions/Labels)
Text Disabled:          #334155  (Disabled states)
```

### Gradients
```css
/* Space Background */
background: linear-gradient(180deg, #0a0e27 0%, #1a1f3a 100%);

/* Primary Button */
background: linear-gradient(90deg, #4A90E2 0%, #357ABD 100%);

/* Earth Glow */
background: radial-gradient(circle, #3b82f6 0%, #1e40af 70%, transparent 100%);
```

---

## 📐 Typography

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
             'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
             sans-serif;
```

### Font Scales

#### Desktop
```
Mega Heading (Hero):    56px / 700 weight / -0.5px letter-spacing
H1:                     48px / 700 weight / -0.5px letter-spacing
H2:                     36px / 700 weight / -0.3px letter-spacing
H3:                     28px / 600 weight / 0px letter-spacing
H4:                     20px / 600 weight / 0px letter-spacing
H5:                     18px / 600 weight / 0px letter-spacing

Body Large:             18px / 400 weight / 0px letter-spacing
Body:                   16px / 400 weight / 0px letter-spacing
Body Small:             14px / 400 weight / 0px letter-spacing
Caption:                12px / 500 weight / 0.5px letter-spacing
Micro:                  10px / 500 weight / 1px letter-spacing (uppercase)
```

#### Mobile
```
Mega Heading:           36px / 700 weight
H1:                     32px / 700 weight
H2:                     24px / 700 weight
H3:                     20px / 600 weight
H4:                     18px / 600 weight

Body Large:             16px / 400 weight
Body:                   14px / 400 weight
Body Small:             12px / 400 weight
Caption:                11px / 500 weight
```

---

## 🧩 Component Library

### Buttons

#### Primary Button
```
Size: 300x60px (Desktop) / 100%x56px (Mobile)
Background: Linear gradient #4A90E2 → #357ABD
Border Radius: 30px
Text: 18px / 600 weight / White
Shadow: 0 4px 8px rgba(0,0,0,0.3)

States:
- Hover: Opacity 0.9 + scale(1.02)
- Active: scale(0.98)
- Disabled: Opacity 0.5
```

#### Secondary Button
```
Size: 300x50px (Desktop)
Background: Transparent
Border: 2px solid #4A90E2
Border Radius: 25px
Text: 16px / 500 weight / #4A90E2

States:
- Hover: Background #4A90E2 20% opacity
- Active: Background #4A90E2 30% opacity
```

#### Icon Button
```
Size: 40x40px
Background: #2d3748
Border Radius: 50%
Icon Size: 20x20px

States:
- Hover: Background #334155
- Active: Background #4A90E2
```

### Cards

#### Module Card
```
Size: 540x600px
Background: #1a2332
Border: 2px solid #2d3748
Border Radius: 16px
Padding: 30px

Shadow: 0 8px 24px rgba(0,0,0,0.2)

States:
- Hover: Transform translateY(-4px) + Shadow increase
- Active: Border color #4A90E2
```

#### Info Card (Overlay)
```
Background: #0a0e27 with 90% opacity
Border Radius: 8px
Padding: 20px
Backdrop Filter: blur(10px)
```

### Badges

#### Status Badge
```
Height: 30px
Padding: 0 16px
Border Radius: 15px
Font: 12px / 700 weight / Uppercase
Letter Spacing: 0.5px

Variants:
- Success: Background #10b981
- Info: Background #4A90E2
- Warning: Background #f59e0b
- Danger: Background #ef4444
```

### Form Elements

#### Input Field
```
Height: 48px
Background: #1a2332
Border: 1px solid #2d3748
Border Radius: 8px
Padding: 0 16px
Font: 16px / #ffffff

States:
- Focus: Border #4A90E2 + Shadow
- Error: Border #ef4444
- Disabled: Opacity 0.5
```

#### Toggle/Switch
```
Width: 200px
Height: 30px
Background: #2d3748
Border Radius: 15px
Knob Size: 26px / Border Radius 13px
Active Color: #4A90E2
```

#### Slider
```
Track Height: 4px
Track Background: #2d3748
Fill Color: #4A90E2
Thumb Size: 16x16px
Thumb Color: #4A90E2
```

---

## 📏 Spacing System

```
Micro:     4px
XS:        8px
SM:        12px
MD:        16px
LG:        24px
XL:        32px
2XL:       48px
3XL:       64px
4XL:       96px
```

---

## 🖼️ Layout Grid

### Desktop (1440px)
```
Columns: 12
Gutter: 24px
Margin: 120px (left/right)
Content Max Width: 1200px
```

### Tablet (768px)
```
Columns: 8
Gutter: 20px
Margin: 40px (left/right)
```

### Mobile (375px)
```
Columns: 4
Gutter: 16px
Margin: 20px (left/right)
```

---

## 🎭 Animations & Transitions

### Timing Functions
```css
/* Smooth easing */
transition-timing-function: cubic-bezier(0.4, 0.0, 0.2, 1);

/* Bounce */
transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);

/* Ease out */
transition-timing-function: cubic-bezier(0.0, 0.0, 0.2, 1);
```

### Durations
```
Micro:     150ms  (Small UI changes)
Short:     250ms  (Hover states)
Medium:    400ms  (Page transitions)
Long:      600ms  (Complex animations)
```

### Standard Transitions
```css
/* Button hover */
transition: all 250ms cubic-bezier(0.4, 0.0, 0.2, 1);

/* Card hover */
transition: transform 400ms cubic-bezier(0.4, 0.0, 0.2, 1),
            box-shadow 400ms cubic-bezier(0.4, 0.0, 0.2, 1);

/* Modal/Overlay */
transition: opacity 300ms ease-in-out;
```

### Keyframe Animations

#### Fade In Up
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

#### Pulse (for attention)
```css
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
```

#### Orbit (ISS animation)
```css
@keyframes orbit {
  from {
    transform: rotate(0deg) translateX(320px) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translateX(320px) rotate(-360deg);
  }
}
/* Duration: 90s (real ISS orbit) */
```

---

## 🎯 Interactive States

### Focus States
```
Outline: 2px solid #4A90E2
Outline Offset: 2px
Box Shadow: 0 0 0 4px rgba(74, 144, 226, 0.2)
```

### Loading States
```
Spinner: 40x40px
Color: #4A90E2
Animation: rotate 1s linear infinite
```

### Skeleton Screens
```
Background: #1a2332
Shimmer: Linear gradient with #2d3748
Animation: shimmer 1.5s infinite
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
--mobile: 0px;
--tablet: 768px;
--desktop: 1024px;
--desktop-lg: 1440px;
--desktop-xl: 1920px;
```

### Media Queries
```css
/* Tablet and up */
@media (min-width: 768px) { }

/* Desktop and up */
@media (min-width: 1024px) { }

/* Large desktop */
@media (min-width: 1440px) { }
```

---

## 🌐 Accessibility

### Color Contrast
```
All text meets WCAG AAA standards:
- Normal text: 7:1 minimum
- Large text (18px+): 4.5:1 minimum
- UI components: 3:1 minimum
```

### Focus Indicators
```
Always visible
High contrast (#4A90E2 on dark)
2px minimum width
```

### Touch Targets
```
Minimum: 44x44px (Mobile)
Recommended: 48x48px
Spacing: 8px minimum between targets
```

### Screen Reader Labels
```
All interactive elements have aria-labels
Images have alt text
Form inputs have labels
Status changes are announced
```

---

## 🎬 Page Transitions

### Route Changes
```
Exit: Fade out 200ms + Scale down to 0.95
Enter: Fade in 300ms + Scale up from 0.95
Delay: 100ms between exit and enter
```

### Module Loading
```
Background: Fade in 300ms
Content: Stagger in with 50ms delay between elements
Total duration: ~800ms
```

---

## 🔊 Sound Design (Optional)

### UI Sounds
```
Button Click: Soft click (50ms)
Success: Positive chime (150ms)
Error: Alert tone (200ms)
Navigation: Whoosh (300ms)
Achievement: Celebration (500ms)

Volume: 20% default (user adjustable)
Format: MP3/OGG for web
```

---

## 📐 Component Measurements

### Navigation Bar
```
Height: 80px (Desktop) / 60px (Mobile)
Background: #0a0e27 85% opacity + blur(10px)
Border Bottom: 1px solid #2d3748 50% opacity
Z-index: 1000
```

### Hero Section
```
Min Height: 100vh
Content Width: 1200px max
Vertical Padding: 120px (Desktop) / 60px (Mobile)
```

### Module Cards
```
Desktop: 540x600px
Tablet: 100% width x 500px
Mobile: 100% width x 450px
Gap: 40px (Desktop) / 24px (Mobile)
```

### Dashboard Stats
```
Card Size: 280x120px (Desktop)
Mobile: 100% width x 100px
Grid: 4 columns (Desktop) / 2 columns (Mobile)
```

---

## 🎨 Icon System

### Icon Library
Using: Heroicons / Lucide Icons / Custom SVG

### Sizes
```
Micro: 16x16px
Small: 20x20px
Medium: 24x24px
Large: 32x32px
XL: 48x48px
```

### Colors
```
Default: #94A3B8
Active: #4A90E2
Success: #10b981
Warning: #f59e0b
Error: #ef4444
```

---

## 📊 Data Visualization

### Charts/Graphs
```
Primary Color: #4A90E2
Secondary: #8B5CF6
Tertiary: #10b981
Grid Lines: #2d3748
Labels: #64748B
```

### Timeline
```
Line Width: 3px
Node Size: 8px (default) / 12px (active)
Colors: Category-based (Health: #10b981, Tech: #8B5CF6, etc.)
```

---

## 🚀 Performance Considerations

### Image Optimization
```
Format: WebP with PNG fallback
Lazy Loading: Below fold content
Responsive Images: 3 sizes (mobile, tablet, desktop)
```

### Animation Performance
```
Use transform and opacity for animations
Will-change property for frequently animated elements
GPU acceleration: transform: translateZ(0)
```

### Loading Strategy
```
Critical CSS: Inline
Web Fonts: Preload
JavaScript: Defer non-critical
Assets: CDN delivery
```

---

## 📝 Notes for Developers

1. **Dark Mode First**: Todas las especificaciones están en modo oscuro (tema espacial)
2. **Glassmorphism**: Usar backdrop-filter: blur() para efectos de vidrio
3. **Smooth Scrolling**: Implementar scroll suave entre secciones
4. **Parallax**: Efecto parallax sutil en el hero section
5. **WebGL/Three.js**: Para renderizado 3D de la Tierra y la ISS
6. **Touch Gestures**: Implementar gestos táctiles en mobile (swipe, pinch-to-zoom)
7. **Keyboard Navigation**: Soporte completo de teclado para accesibilidad

---

## 🎯 Design Principles

1. **Inmersivo**: Los usuarios deben sentirse en el espacio
2. **Educativo**: La información debe ser clara y accesible
3. **Intuitivo**: La navegación debe ser obvia sin instrucciones
4. **Responsivo**: Funcionar perfectamente en todos los dispositivos
5. **Performante**: Animaciones suaves a 60fps
6. **Accesible**: WCAG AAA compliance

---

## 📦 Assets Needed

### Images
- ISS 3D Model (GLTF/GLB format)
- Earth Texture (4K)
- Cupola Interior Photos
- NBL Training Facility Photos
- Astronaut Illustrations

### Icons
- Navigation icons (30+ icons)
- Module-specific icons
- Feature badges icons

### Videos (Optional)
- ISS orbit timelapse
- Cupola view recording
- NBL training footage

---

*Versión 1.0 - Diseñado para NASA Space Apps Hackathon 2025*
