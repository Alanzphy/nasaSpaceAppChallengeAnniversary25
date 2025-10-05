# 🧲 Nueva Misión: Electromagnetic Boots Training

## ✅ Implementación Completada

### 🎯 Concepto Educativo

La **Misión 4** ahora permite experimentar con **gravedad artificial electromagnética**, simulando la tecnología de botas magnéticas que los astronautas podrían usar en el futuro para "caminar" en estaciones espaciales.

**Objetivo Educativo**:
Entender cómo el **electromagnetismo puede simular gravedad** en entornos de microgravedad, permitiendo a los astronautas controlar su nivel de "peso" artificialmente.

---

## 🎮 Cómo funciona

### 1. **Nuevo Objeto: Electromagnetic Boots (Botas Azules)**

- **Ubicación**: Cerca del módulo ISS, en la parte posterior izquierda
- **Color**: Azul metálico (#3066BE) con anillos electromagnéticos cyan
- **Propiedades**: Equipables, controlan gravedad artificial

### 2. **Mecánica de la Misión**

#### Paso 1: Seleccionar la Misión
- Panel de misiones → **"Mission 4: Electromagnetic Boots Training"**
- Objetivos:
  1. Locate the Electromagnetic Boots (Blue)
  2. Press E to equip the boots
  3. Use the slider (Q/R keys) to adjust magnetism
  4. Experience different gravity levels (0-100%)

#### Paso 2: Encontrar las Botas
- Busca las **botas azules brillantes** con anillos electromagnéticos
- Ubicadas en posición: `(-2, 0.5, -8)` (atrás a la izquierda)
- Tienen un **marker púrpura** pulsante encima

#### Paso 3: Equipar las Botas
- Acércate y apunta a las botas
- Crosshair se vuelve **verde**
- Prompt: **"Press E to equip 🧲 Electromagnetic Boots"**
- Presiona **E** para equiparlas

#### Paso 4: Aparece el Panel de Control
Cuando equipas las botas, aparece un **panel de control** en la esquina inferior derecha con:
- **Icono de imán 🧲** (pulsante con glow azul)
- **Título**: "Electromagnetic Boots"
- **Slider**: Control de nivel de magnetismo (0-100%)
- **Valor actual**: Porcentaje con color dinámico
- **Indicadores**: Marcadores en 0%, 50%, 100%
- **Controles de teclado**: Q (Decrease) / R (Increase)

#### Paso 5: Controlar el Electromagnetismo

**Métodos de Control**:

1. **Con el Slider del Mouse**:
   - Arrastra el slider hacia la izquierda (menos magnetismo)
   - Arrastra hacia la derecha (más magnetismo)
   - Ajuste fino: cada clic = 5%

2. **Con el Teclado**:
   - **Q**: Disminuir magnetismo en 5%
   - **R**: Aumentar magnetismo en 5%
   - Muy útil durante el juego sin soltar los controles WASD

#### Paso 6: Experimentar con la Gravedad

**Niveles de Magnetismo y Efectos**:

| Nivel | Color | Efecto Físico | Experiencia |
|-------|-------|---------------|-------------|
| **0%** | Gris 🔘 | Sin gravedad | Flotas completamente, igual que sin botas |
| **1-49%** | Azul 🔵 | Gravedad leve | Te jala suavemente hacia el suelo, puedes volar con facilidad |
| **50-79%** | Verde 🟢 | Gravedad media | Sientes peso, pero aún puedes saltar alto |
| **80-100%** | Rosa 🔴 | Gravedad fuerte | Similar a la Tierra, caes rápido, saltos bajos |

**Física Aplicada**:
```javascript
// Fuerza electromagnética = (Nivel / 100) × 15 m/s²
// Ejemplo: 50% = 7.5 m/s² (76% de la gravedad terrestre)
// Ejemplo: 100% = 15 m/s² (153% de la gravedad terrestre)
```

---

## 🔧 Implementación Técnica

### Archivos Modificados

#### 1. **constants.js** - Nueva Misión
```javascript
{
  id: 4,
  title: 'Electromagnetic Boots Training',
  description: 'Learn to use electromagnetic boots to control artificial gravity',
  objectives: [
    'Locate the Electromagnetic Boots (Blue)',
    'Press E to equip the boots',
    'Use the slider (Q/R keys) to adjust magnetism',
    'Experience different gravity levels (0-100%)'
  ],
  requiredObjects: ['mag-boots'],
  difficulty: 'Advanced',
  isMagBootsDemo: true
}
```

#### 2. **nbl-sim.js** - Sistema Electromagnético

**Nuevas Variables** (constructor):
```javascript
this.magBoots = null;
this.bootsEquipped = false;
this.electromagneticLevel = 0;
this.maxGravityForce = 15; // m/s²
```

**Objeto 3D** (createTrainingObjects):
- Par de botas (left + right)
- 4 anillos electromagnéticos (cyan glowing)
- Material metálico azul con emissive
- Posición: (-2, 0.5, -8)

**Métodos Nuevos**:

1. **equipBoots(bootsObject)**:
   - Equipa/desequipa las botas
   - Oculta el modelo 3D cuando están equipadas
   - Inicia magnetismo al 50%
   - Activa/desactiva el panel UI

2. **adjustElectromagnetism(delta)**:
   - Incrementa/decrementa el nivel (±5%)
   - Clampea entre 0-100%
   - Actualiza intensidad de glow de los anillos
   - Emite evento al UI

3. **Física en animate()**:
   ```javascript
   if (bootsEquipped && electromagneticLevel > 0) {
     const gravityForce = (electromagneticLevel / 100) * maxGravityForce;
     velocity.y -= gravityForce * delta;

     // Prevent sinking through floor
     if (camera.position.y < 0.5) {
       camera.position.y = 0.5;
       velocity.y = Math.max(0, velocity.y);
     }
   }
   ```

**Controles de Teclado**:
```javascript
case 'KeyQ': // Decrease magnetism
  if (bootsEquipped) adjustElectromagnetism(-5);
  break;
case 'KeyR': // Increase magnetism
  if (bootsEquipped) adjustElectromagnetism(5);
  break;
```

#### 3. **nbl.js** - UI del Panel

**Nuevo Elemento UI** (createUIOverlay):
```html
<div id="mag-boots-control" class="mag-boots-control hidden">
  <div class="mag-boots-header">
    🧲 Electromagnetic Boots
  </div>
  <div class="mag-boots-slider-container">
    <div class="mag-boots-label">
      <span>Magnetism Level</span>
      <span id="mag-boots-value">50%</span>
    </div>
    <input type="range" id="mag-boots-slider"
           min="0" max="100" value="50" step="5">
    <div class="mag-boots-markers">
      <span>0%</span><span>50%</span><span>100%</span>
    </div>
  </div>
  <div class="mag-boots-info">
    <kbd>Q</kbd> Decrease | <kbd>R</kbd> Increase
  </div>
</div>
```

**Funciones Nuevas**:

1. **handleBootsEquip(equipped, level)**:
   - Muestra/oculta el panel cuando equipas/desequipas
   - Inicializa valores del slider

2. **updateBootsUI(level)**:
   - Actualiza slider y valor visual
   - Cambia color según nivel:
     - 0% → Gris (#888)
     - <50% → Azul (#3066BE)
     - 50-79% → Verde (#10b981)
     - ≥80% → Rosa (#F29295)

**Event Listener**:
```javascript
slider.addEventListener('input', (e) => {
  const level = parseInt(e.target.value);
  nblScene.electromagneticLevel = level;
  updateBootsUI(level);
});
```

**Crosshair Prompt**:
```javascript
if (objectType === 'mag-boots') {
  prompt.innerHTML = `Press <kbd>E</kbd> to equip 🧲 <strong>Electromagnetic Boots</strong>`;
}
```

#### 4. **nbl.css** - Estilos del Panel

**Panel Principal**:
```css
.mag-boots-control {
  position: fixed;
  bottom: var(--space-xl);
  right: var(--space-xl);
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  border: 2px solid #3066BE;
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  min-width: 280px;
  box-shadow: 0 8px 32px rgba(48, 102, 190, 0.3);
}
```

**Animación del Icono**:
```css
@keyframes mag-pulse {
  0%, 100% {
    transform: scale(1);
    filter: drop-shadow(0 0 5px #3066BE);
  }
  50% {
    transform: scale(1.1);
    filter: drop-shadow(0 0 15px #3066BE);
  }
}
```

**Slider con Gradiente**:
```css
.mag-boots-slider {
  background: linear-gradient(
    to right,
    #888 0%,      /* Gray at 0% */
    #3066BE 50%,  /* Blue at 50% */
    #10b981 80%,  /* Green at 80% */
    #F29295 100%  /* Pink at 100% */
  );
}
```

**Thumb del Slider**:
```css
.mag-boots-slider::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 10px rgba(48, 102, 190, 0.8);
  border: 2px solid #3066BE;
}

.mag-boots-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 0 20px rgba(48, 102, 190, 1);
}
```

---

## 🎓 Valor Educativo

### Conceptos Físicos Demostrados

1. **Electromagnetismo y Gravedad Artificial**
   - Las botas crean un **campo electromagnético** que atrae al personaje hacia superficies metálicas
   - Simula el efecto de **gravedad sin masa gravitacional**
   - Concepto usado en propuestas de tecnología espacial futura

2. **Control de Aceleración**
   - Ajustar el nivel cambia la **fuerza de atracción**
   - Fórmula: `F = (nivel/100) × 15 m/s²`
   - Permite experimentar con diferentes "pesos"

3. **Comparación Tierra vs Espacio**
   - 100% ≈ Gravedad terrestre (15 m/s² en la simulación)
   - 0% = Microgravedad (flotas libremente)
   - Niveles intermedios = Gravedad lunar/marciana

4. **Aplicaciones Reales**
   - **ISS Actual**: Astronautas usan **foot restraints** (sin magnetismo)
   - **Propuestas Futuras**: Botas electromagnéticas para estaciones con estructura metálica
   - **Investigación**: NASA estudia **gravedad artificial rotacional**

---

## 🎮 Instrucciones Completas para Jugar

### Preparación:
1. Navega a **NBL** (http://localhost:5176/#/nbl)
2. **Haz clic** para bloquear cursor (FPS controls)
3. Abre panel de misiones (botón **"📋 Missions"** abajo a la derecha)

### Paso a Paso:

1. **Selecciona Mission 4**: "Electromagnetic Boots Training"

2. **Busca las Botas**:
   - Usa **WASD** para moverte
   - Mira alrededor con el **mouse**
   - Las botas están **atrás a la izquierda** (botas azules con anillos cyan)

3. **Equipar**:
   - Acércate hasta que el crosshair se vuelva **verde**
   - Verás: "Press E to equip 🧲 Electromagnetic Boots"
   - Presiona **E**

4. **Panel Aparece**:
   - Esquina inferior derecha
   - Muestra **Magnetism Level: 50%**
   - Slider listo para ajustar

5. **Experimenta con Gravedad**:

   **Prueba A - Sin Gravedad (0%)**:
   - Presiona **Q** repetidamente hasta llegar a 0%
   - Presiona **SPACE** para subir → flotas eternamente
   - Presiona **SHIFT** para bajar → desciendes suavemente
   - **No caes al suelo**

   **Prueba B - Gravedad Media (50%)**:
   - Presiona **R** hasta llegar a 50% (o arrastra slider)
   - Presiona **SPACE** para saltar → subes pero caes lentamente
   - **Sientes peso moderado**

   **Prueba C - Gravedad Fuerte (100%)**:
   - Presiona **R** hasta llegar a 100%
   - Presiona **SPACE** para saltar → apenas subes
   - **Caes rápido como en la Tierra**

6. **Juega con el Slider**:
   - Arrastra hacia izquierda/derecha
   - Observa cómo cambia el color del valor:
     - Gris (0%) → Azul (bajo) → Verde (medio) → Rosa (alto)
   - Siente la diferencia en tiempo real

---

## 🔬 Mensajes Educativos en Consola

### Al Equipar:
```
👢 Electromagnetic boots equipped!
🧲 Electromagnetism at 50% - Use Q/R to adjust
🎓 PHYSICS: Boots create artificial gravity by magnetic force!
```

### Al Ajustar Nivel:
```
🧲 Electromagnetism: 75% (↑)
⬇️ Artificial Gravity: 75% of Earth gravity
```

### Al Desequipar:
```
👢 Electromagnetic boots unequipped
🎓 PHYSICS: Back to zero-G! No artificial gravity.
```

---

## 🎨 Feedback Visual

### Estados de las Botas:

1. **Libre (no equipadas)**:
   - Visibles en la escena
   - Anillos cyan brillando
   - Marker púrpura pulsante arriba

2. **Equipadas**:
   - Invisibles (el jugador las lleva puestas)
   - Panel de control visible
   - Intensidad de glow de anillos refleja nivel (aunque no se ven)

### Estados del Panel:

- **Hidden**: Cuando no tienes botas equipadas
- **Visible**: Al equipar, con animación fade-in
- **Valor color-coded**: Gris → Azul → Verde → Rosa

### Slider:
- **Gradiente de fondo**: Gris → Azul → Verde → Rosa
- **Thumb blanco**: Con glow azul
- **Hover effect**: Escala 1.2× con más glow

---

## 🚀 Próximas Mejoras Sugeridas

1. **Visual Feedback Mejorado**:
   - Partículas electromagnéticas alrededor de los pies del jugador
   - Campo de fuerza visual cuando el magnetismo está activo
   - Distorsión de pantalla al ajustar nivel

2. **Física Avanzada**:
   - Superficie metálicas vs no-metálicas (solo funciona en metal)
   - Dirección del magnetismo (hacia techo, paredes, etc.)
   - Consumo de energía (batería limitada)

3. **Challenges**:
   - Carrera de obstáculos con diferentes niveles de gravedad
   - Alcanzar objetivos con gravedad óptima
   - Puzzle: encontrar el nivel exacto para pasar una prueba

4. **Educación Extendida**:
   - Tutorial interactivo sobre electromagnetismo
   - Comparación con gravedad de otros planetas
   - Historia de tecnologías de gravedad artificial

5. **Multiplayer**:
   - Competir ajustando gravedad
   - Co-op: uno controla, otro navega

---

## ✅ Estado Actual

**Completado al 100%**:
- ✅ Objeto 3D de botas electromagnéticas (con anillos glowing)
- ✅ Mecánica de equipar/desequipar (E key)
- ✅ Sistema electromagnético (0-100%)
- ✅ Controles de teclado (Q/R para ajustar)
- ✅ Panel UI con slider interactivo
- ✅ Física de gravedad artificial aplicada
- ✅ Floor detection (no atraviesas el suelo)
- ✅ Visual feedback (color-coding, glow, animaciones)
- ✅ Integración con sistema de misiones
- ✅ Crosshair prompts actualizados
- ✅ Mensajes educativos en consola

**Funcional y listo para probar en**: http://localhost:5176/#/nbl

---

## 🎉 ¡Resumen!

Esta misión permite a los usuarios **experimentar con gravedad artificial electromagnética**, entendiendo:
- Cómo el **electromagnetismo puede simular peso** en gravedad cero
- La relación entre **fuerza magnética y aceleración gravitacional**
- Diferencias entre **flotar libremente** vs **caminar con gravedad artificial**

**Ideal para**: Educación STEM, demostraciones de física, entrenamiento espacial virtual

**Diversión + Educación = Experiencia Única** 🚀🧲
