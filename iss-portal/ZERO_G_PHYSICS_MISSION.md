# 🎈 Nueva Misión: Zero-G Physics Experiment

## ✅ Implementación Completada

### 🎯 Concepto Educativo

La **Misión 3** ahora es una demostración interactiva de la **Primera Ley de Newton** (Ley de Inercia) en condiciones de microgravedad.

**Objetivo Educativo**:
Que los estudiantes experimenten cómo un objeto lanzado en gravedad cero **continúa moviéndose indefinidamente** sin detenerse, demostrando que:
- **Un objeto en movimiento permanece en movimiento** a menos que actúe una fuerza sobre él
- **No hay gravedad que lo detenga** como en la Tierra
- **Solo la resistencia del aire** (mínima) eventualmente lo frena

---

## 🎮 Cómo funciona

### 1. **Nuevo Objeto: Physics Ball (Bola Púrpura)**

- **Ubicación**: Centro de la escena, flotando
- **Color**: Púrpura brillante (#9333EA) con glow
- **Propiedades**: Lanzable, simula física de gravedad cero

### 2. **Mecánica de la Misión**

#### Paso 1: Seleccionar la Misión
- Panel de misiones → "Zero-G Physics Experiment"
- Objetivos:
  1. Navigate to the Purple Physics Ball
  2. Press E to pick up the ball
  3. Press SPACE to throw it
  4. Observe how it floats in zero gravity

#### Paso 2: Recoger la Bola
- Acércate a la bola púrpura
- Crosshair se vuelve verde cuando la apuntas
- Prompt: "Press E to pick up 🟣 Physics Ball"
- Presiona **E** para recogerla

#### Paso 3: Sostener la Bola
- La bola aparece frente a ti (como si la sostuvieras)
- Crosshair se vuelve **púrpura** y pulsa
- Prompt cambia a: "Press SPACE to throw the Physics Ball 🚀"
- Se mueve contigo mientras caminas

#### Paso 4: Lanzar la Bola
- Apunta en la dirección deseada
- Presiona **SPACE** para lanzarla
- La bola sale volando en esa dirección

#### Paso 5: Observar la Física
- **La bola continúa moviéndose** en línea recta
- **No cae** (no hay gravedad)
- **Solo frena muy lentamente** (resistencia del aire mínima)
- **Rebota** en las paredes con pérdida de energía (70% conservado)
- **Rota** mientras vuela (efecto visual realista)

---

## 🔧 Implementación Técnica

### Código Agregado

#### 1. **Nueva Constante de Misión** (`constants.js`)
```javascript
{
  id: 3,
  title: 'Zero-G Physics Experiment',
  description: 'Pick up an object and throw it to observe Newton\'s First Law in microgravity',
  objectives: [
    'Navigate to the Purple Physics Ball',
    'Press E to pick up the ball',
    'Press SPACE to throw it',
    'Observe how it floats in zero gravity'
  ],
  requiredObjects: ['physics-ball'],
  requireOrder: false,
  difficulty: 'Educational',
  isPhysicsDemo: true
}
```

#### 2. **Objeto 3D** (`nbl-sim.js` - `createTrainingObjects()`)
```javascript
const physicsBall = new THREE.Mesh(ballGeometry, ballMaterial);
physicsBall.position.set(0, 1.5, -3);
physicsBall.userData = {
  type: 'physics-ball',
  isThrowable: true,
  velocity: new THREE.Vector3(0, 0, 0),
  isHeld: false
};
```

#### 3. **Mecánica de Recoger** (`nbl-sim.js` - `pickUpObject()`)
- Detecta cuando presionas **E** sobre la bola
- La marca como sostenida
- La posiciona frente a la cámara
- Actualiza el prompt del UI

#### 4. **Mecánica de Lanzar** (`nbl-sim.js` - `throwObject()`)
- Detecta **SPACE** cuando sostienes algo
- Calcula dirección de la cámara
- Aplica velocidad de 5 m/s en esa dirección
- Agrega rotación aleatoria
- Libera el objeto

#### 5. **Física de Gravedad Cero** (`nbl-sim.js` - `animate()`)
```javascript
// Newton's First Law: Object in motion stays in motion
ball.position.add(ball.userData.velocity.clone().multiplyScalar(delta));

// Very slight air resistance (98% velocity retained per second)
ball.userData.velocity.multiplyScalar(Math.pow(0.98, delta));

// Boundary collisions with energy loss
if (collision) {
  ball.userData.velocity.x *= -0.7; // 70% energy conserved
}
```

#### 6. **UI Dinámico** (`nbl.js` - `startCrosshairUpdate()`)
- Detecta si sostienes un objeto
- Cambia color del crosshair a púrpura
- Muestra "Press SPACE to throw"
- Actualiza cada 50ms

#### 7. **Estilos CSS** (`nbl.css`)
```css
.nbl-crosshair.holding {
  animation: crosshair-hold 1s ease-in-out infinite;
}
.nbl-crosshair.holding::before,
.nbl-crosshair.holding::after {
  background: #9333EA;
  box-shadow: 0 0 20px #9333EA;
}
```

---

## 🎓 Valor Educativo

### Conceptos Físicos Demostrados

1. **Primera Ley de Newton (Inercia)**
   - "Un objeto en movimiento permanece en movimiento con la misma velocidad y dirección a menos que actúe sobre él una fuerza externa"
   - En gravedad cero, la bola NO cae
   - Continúa indefinidamente (solo frena por resistencia del aire)

2. **Conservación del Momento**
   - La bola mantiene su velocidad inicial
   - No hay fuerzas que la detengan (excepto mínima resistencia)

3. **Colisiones Elásticas**
   - Rebota en las paredes
   - Pierde 30% de energía en cada rebote (simulación realista)

4. **Diferencia con la Tierra**
   - En la Tierra: gravedad + fricción detienen objetos rápido
   - En el espacio: objetos flotan eternamente

---

## 🎮 Instrucciones para Jugar

### Paso a Paso:

1. **Navega a NBL** (http://localhost:5175/#/nbl)

2. **Haz clic** para bloquear el cursor (FPS controls)

3. **Abre el panel de misiones** (botón "📋 Missions" abajo a la derecha)

4. **Selecciona "Mission 3: Zero-G Physics Experiment"**

5. **Busca la bola púrpura** (está en el centro, flotando)
   - Usa **WASD** para moverte
   - **Mouse** para mirar
   - **Space** para subir, **Shift** para bajar

6. **Apunta a la bola** hasta que el crosshair se vuelva verde

7. **Presiona E** para recogerla
   - Verás que la tienes frente a ti
   - Crosshair se vuelve púrpura

8. **Apunta donde quieras lanzarla**

9. **Presiona SPACE** para lanzarla
   - Observa cómo vuela en línea recta
   - No cae
   - Rebota en las paredes
   - Continúa moviéndose

10. **Experimenta**:
    - Lánzala hacia arriba → sigue subiendo
    - Lánzala horizontal → sigue horizontalmente
    - Observa los rebotes
    - Nota cómo NUNCA cae al suelo

---

## 🔬 Mensajes Educativos en Consola

Cuando lanzas la bola, aparece en la consola:

```
🚀 Throwing: Physics Ball
✅ Object released! Velocity: 5.00 m/s
🎓 PHYSICS: In zero-G, the ball will continue moving forever (Newton's First Law)!
```

---

## 🎨 Feedback Visual

### Estados del Crosshair:
- **Blanco**: Normal
- **Verde pulsante**: Apuntando a objeto interactuable
- **Púrpura pulsante**: Sosteniendo la bola

### Estados de la Bola:
- **Flotando libre**: Brillo púrpura normal
- **Siendo apuntada**: Marker más brillante
- **Siendo sostenida**: Frente a la cámara
- **Lanzada**: Volando con rotación

---

## 🚀 Próximas Mejoras Sugeridas

1. **Trail Effect**: Línea de partículas que sigue a la bola
2. **Velocity Indicator**: UI mostrando velocidad actual
3. **Multiple Throws**: Poder lanzar varias veces seguidas
4. **Comparison Mode**: Botón para alternar gravedad ON/OFF
5. **Score System**: Puntos por alcanzar objetivos con la bola
6. **Educational Popup**: Explicación de Newton cuando lanzas

---

## ✅ Estado Actual

- ✅ Objeto lanzable creado (Physics Ball)
- ✅ Mecánica de recoger (E key)
- ✅ Mecánica de lanzar (SPACE key)
- ✅ Física de gravedad cero simulada
- ✅ Rebotes en paredes con pérdida de energía
- ✅ UI dinámico (prompt cambia según contexto)
- ✅ Feedback visual (crosshair púrpura)
- ✅ Rotación realista al volar
- ✅ Sistema de misiones integrado

**¡Todo funcionando! Pruébalo ahora en http://localhost:5175/#/nbl** 🎉
