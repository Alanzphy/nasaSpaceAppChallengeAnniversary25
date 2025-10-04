# 📱 ISS Experience Portal - Wireframes & Mockups Summary

## 📋 Archivos de Diseño Creados

Este documento es un índice de todos los diseños creados para el proyecto.

---

## 🖼️ Wireframes (Estructura)

### 1️⃣ Landing Page - Hero Section
**Archivo:** `01-landing-wireframe.svg`

**Componentes:**
- Navegación principal con logo
- Hero section con Tierra 3D animada
- ISS en órbita
- Headline principal y subheadline
- CTAs (Start Experience + Learn More)
- Scroll indicator

**Dimensiones:** 1440x900px (Desktop)

---

### 2️⃣ Landing Page - Módulos Section
**Archivo:** `02-landing-modules-section.svg`

**Componentes:**
- Título de sección "Choose Your Experience"
- 2 Cards de módulos:
  - **Cupola Vision 360°** (Color azul #4A90E2)
    - Badge: "SIGHT"
    - Features: 360° observation, Real-time tracking, Climate insights
  - **NBL Zero-G Simulator** (Color morado #8B5CF6)
    - Badge: "WEIGHTLESSNESS"
    - Features: Physics simulation, Training missions, Experiments

**Layout:** Grid 2 columnas (540px cada card)

---

### 3️⃣ Cupola Vision Module
**Archivo:** `03-cupola-module-wireframe.svg`

**Componentes:**
- Navigation bar con botón "Back"
- Visor 360° principal (1200x650px)
  - Tierra renderizada en 3D
  - Crosshair de enfoque
  - Overlays informativos con datos científicos
- Panel lateral de "Points of Interest" (POI)
  - Aurora Borealis
  - Sahara Desert
  - Amazon River
  - Hurricane System
- Panel de controles inferior:
  - Controles direccionales (←→↑↓)
  - Toggle Day/Night
  - Slider de velocidad orbital
  - Botón "View Points of Interest"

**Datos mostrados:**
- Coordenadas actuales
- Insights científicos del área visible
- Aplicaciones terrestres

---

### 4️⃣ NBL Zero-G Simulator Module
**Archivo:** `04-nbl-module-wireframe.svg`

**Componentes:**
- Área de simulación (900x700px)
  - Ambiente underwater/space con gradiente
  - Grid de profundidad
  - Módulo ISS de entrenamiento
  - Avatar de astronauta controlable
  - Efectos de burbujas
- Panel de Misión (lateral derecho, 340x700px):
  - Título de misión actual
  - Objetivos (checklist)
  - Barra de progreso
  - Stats (tiempo, precisión)
  - Controles de teclado
  - Botón "Complete Mission"
- Indicador de modo físico (NBL Mode)

**Mecánicas:**
- Movimiento WASD
- Ascender/Descender (Space/Shift)
- Interacción (E)
- Look around (Mouse)

---

### 5️⃣ Earth Benefits Dashboard
**Archivo:** `05-earth-benefits-dashboard.svg`

**Componentes:**
- Hero Stats (4 cards):
  - 3,000+ Scientific Experiments
  - 270+ Earth Applications
  - $75B+ Economic Impact
  - 109 Countries Involved
- Timeline interactivo de descubrimientos:
  - 2003: Water Purification
  - 2008: Cancer Treatment
  - 2015: Climate Monitoring
  - 2020: Vaccine Research
  - 2024: AI Health Diagnostics
- Categorías de impacto (3 cards):
  - 🏥 Health & Medicine (45 aplicaciones)
  - 🌍 Environment & Climate (62 aplicaciones)
  - 🔬 Technology & Materials (38 aplicaciones)
- CTA final: "Explore How Your Field Benefits"

---

## 🎨 Mockups de Alta Fidelidad

### 6️⃣ Landing Page - High Fidelity
**Archivo:** `06-landing-high-fidelity-mockup.svg`

**Mejoras visuales:**
- Gradientes avanzados para el espacio
- Efectos de glow y blur (glassmorphism)
- Estrellas animadas
- Tierra con detalles (continentes, nubes)
- ISS modelo detallado con paneles solares
- Navegación con backdrop-filter blur
- Botones con gradientes y sombras
- Animaciones de scroll indicator
- Feature badges con mejor jerarquía visual

**Elementos interactivos animados:**
- Estrellas parpadeantes
- Órbita ISS animada (stroke-dashoffset)
- Hover states en botones
- Pulse en el primary CTA

---

## 📱 Versión Mobile

### 7️⃣ Mobile Landing Page
**Archivo:** `07-mobile-landing.svg`

**Dimensiones:** 375x812px (iPhone X/11/12/13 standard)

**Adaptaciones:**
- Navegación colapsada (hamburger menu)
- Headline en 3 líneas (32px)
- Tierra reducida a 100px de radio
- CTAs full-width con altura 56px
- Feature pills horizontales
- Cards preview con swipe indicator
- Tipografía ajustada para legibilidad móvil

---

## 📐 Sistema de Diseño

### 8️⃣ Design System Documentation
**Archivo:** `DESIGN-SYSTEM.md`

**Contenido completo:**
- ✅ Paleta de colores (Primary, Secondary, Neutral)
- ✅ Gradientes definidos
- ✅ Tipografía (Desktop y Mobile)
- ✅ Componentes (Buttons, Cards, Badges, Forms)
- ✅ Sistema de espaciado (4px a 96px)
- ✅ Layout grid (12/8/4 columnas)
- ✅ Animaciones y transiciones
- ✅ Estados interactivos
- ✅ Breakpoints responsive
- ✅ Guías de accesibilidad
- ✅ Performance considerations
- ✅ Principios de diseño

---

## 🎯 Flujo de Usuario

```
┌─────────────────┐
│  Landing Page   │
│  (Hero + CTA)   │
└────────┬────────┘
         │
         ├──────────────┬──────────────┬──────────────┐
         │              │              │              │
         ▼              ▼              ▼              ▼
┌────────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│   Cupola   │  │   NBL    │  │ Benefits │  │  About   │
│  Vision    │  │ Simulator│  │Dashboard │  │   Page   │
└────────────┘  └──────────┘  └──────────┘  └──────────┘
     │               │              │
     ▼               ▼              ▼
┌────────────┐  ┌──────────┐  ┌──────────┐
│ 360° View  │  │ Training │  │ Timeline │
│  + POIs    │  │ Missions │  │ Explorer │
└────────────┘  └──────────┘  └──────────┘
```

---

## 🎨 Paleta de Colores Rápida

| Color | Hex | Uso |
|-------|-----|-----|
| ISS Blue | `#4A90E2` | Primary actions, links |
| ISS Blue Dark | `#357ABD` | Button gradients |
| Cupola Green | `#10b981` | Earth/Environment theme |
| NBL Purple | `#8B5CF6` | Zero-G/Training theme |
| Background Dark | `#0a0e27` | Main background |
| Surface | `#1a2332` | Cards, panels |
| Text Primary | `#ffffff` | Headings |
| Text Secondary | `#94A3B8` | Body text |

---

## 📏 Medidas Clave

### Desktop
- **Navigation height:** 80px
- **Hero min-height:** 100vh
- **Module cards:** 540x600px
- **Content max-width:** 1200px
- **Gutter:** 24px

### Mobile
- **Navigation height:** 60px
- **Touch targets:** 44x44px minimum
- **Margins:** 20px
- **Gutter:** 16px

---

## ✨ Características Destacadas del Diseño

### 1. **Tema Espacial Inmersivo**
- Fondo degradado oscuro (#0a0e27 → #1a1f3a)
- Estrellas animadas
- Efectos de glow y blur
- Paleta de colores inspirada en el espacio

### 2. **Glassmorphism**
- Navegación con backdrop-filter: blur(10px)
- Cards con opacidad 90%
- Overlays informativos semi-transparentes

### 3. **Animaciones Sutiles**
- Órbita ISS (90 segundos, realista)
- Estrellas parpadeantes (2-4 segundos)
- Scroll indicator animado
- Hover states suaves (250ms)

### 4. **Jerarquía Visual Clara**
- Headlines grandes (56px desktop, 32px mobile)
- Contraste alto para accesibilidad
- Espaciado generoso
- Alineación centrada en hero

### 5. **Responsive Design**
- Mobile-first approach
- 3 breakpoints principales (375px, 768px, 1440px)
- Touch-friendly en mobile (44px+ targets)
- Tipografía escalada apropiadamente

### 6. **Accesibilidad**
- WCAG AAA compliance
- Contraste 7:1 en textos
- Focus indicators visibles
- Keyboard navigation support
- Screen reader labels (aria-labels)

---

## 🚀 Próximos Pasos

### Para Implementación:
1. ✅ Diseños completados
2. ⏭️ Setup del proyecto (Next.js + Three.js)
3. ⏭️ Implementar sistema de diseño (Tailwind CSS)
4. ⏭️ Desarrollar componentes base
5. ⏭️ Integrar APIs de NASA
6. ⏭️ Implementar 3D (Earth + ISS models)
7. ⏭️ Testing y optimización

### Assets Necesarios:
- [ ] ISS 3D Model (.gltf)
- [ ] Earth Texture Maps (4K)
- [ ] Iconos customizados
- [ ] Fotos de Cupola
- [ ] Videos de NBL (opcional)

---

## 📝 Notas de Diseño

### Decisiones Clave:
1. **Por qué oscuro:** Simular el ambiente espacial + reducir fatiga visual
2. **Por qué 2 módulos principales:** Focus en las experiencias más únicas
3. **Por qué dashboard separado:** No sobrecargar la experiencia inmersiva
4. **Por qué mobile-first:** Mayoría de usuarios en dispositivos móviles

### Inspiraciones:
- NASA.gov official website
- SpaceX mission control interface
- Apple spatial design
- Flight simulator UIs
- Astronomy apps (SkySafari, Stellarium)

---

## 🎯 Métricas de Éxito del Diseño

- **Tiempo para primera interacción:** < 3 segundos
- **Engagement rate:** > 60% (usuarios que exploran al menos 1 módulo)
- **Mobile usability:** 100% touch targets accesibles
- **Accessibility score:** AAA
- **Performance:** 60fps en animaciones

---

*Diseños creados para NASA Space Apps Hackathon 2025*
*Versión 1.0 - 30 de Septiembre, 2025*
